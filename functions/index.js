
const { onRequest } = require("firebase-functions/v2/https");
const { defineString, defineSecret } = require("firebase-functions/params");

const admin = require("firebase-admin");
const express = require("express");
const crypto = require("crypto");

admin.initializeApp();

const app = express();

const LINE_CHANNEL_ID = defineString("LINE_CHANNEL_ID");
const LINE_CHANNEL_SECRET = defineSecret("LINE_CHANNEL_SECRET");
const APP_URL = defineString("APP_URL");

const REGION = "asia-northeast1";

// ======================================
// 共通関数
// ======================================

function randomString() {
  return crypto.randomBytes(32).toString("hex");
}

function hashString(value) {
  return crypto
    .createHash("sha256")
    .update(value)
    .digest("hex");
}

// Firebase Hostingから転送されるCookie
// __sessionにstateとnonceをまとめて保存する
function createSessionValue(state, nonce, returnTo) {
  const session = {
    state,
    nonce,
    returnTo
  };

  return Buffer
    .from(JSON.stringify(session))
    .toString("base64url");
}

// __sessionを取得する
function getSession(req) {
  const cookieHeader = req.headers.cookie || "";

  const cookieNames = cookieHeader
    .split(";")
    .map(cookie => cookie.split("=")[0].trim())
    .filter(Boolean);

  console.log("Cookie診断:", {
    hasCookieHeader: Boolean(cookieHeader),
    cookieNames: cookieNames,
    sessionCount: cookieNames.filter(
      name => name === "__session"
    ).length
  });

  const cookies = cookieHeader.split(";");

  for (const cookie of cookies) {
    const index = cookie.indexOf("=");

    if (index < 0) continue;

    const key = cookie.slice(0, index).trim();
    const value = cookie.slice(index + 1).trim();

    if (key !== "__session") continue;

    try {
      const decoded = decodeURIComponent(value);
      const json = Buffer
        .from(decoded, "base64url")
        .toString("utf8");

      const session = JSON.parse(json);

      if (
        typeof session.state !== "string" ||
        typeof session.nonce !== "string"
      ) {
        return null;
      }

      return session;

    } catch (error) {
      console.error("セッションCookieの解析に失敗しました。");
      return null;
    }
  }

  return null;
}

function sessionCookieOptions() {
  return [
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    "Max-Age=600"
  ].join("; ");
}

function clearLoginCookies(res) {
  res.append(
    "Set-Cookie",
    "__session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0"
  );
}

// ======================================
// LINEログイン開始
// ======================================

app.get("/auth/line", (req, res) => {

  const state = randomString();
  const nonce = randomString();

  const returnTo = req.query.returnTo === "map"
    ? "map"
    : "camera";

  const sessionValue = createSessionValue(
    state,
    nonce,
    returnTo
  );

  res.set("Cache-Control", "no-store");

  res.append(
    "Set-Cookie",
    `__session=${sessionValue}; ${sessionCookieOptions()}`
  );

  const redirectUri =
    `${APP_URL.value()}/auth/line/callback`;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: LINE_CHANNEL_ID.value(),
    redirect_uri: redirectUri,
    state: state,
    scope: "openid profile",
    nonce: nonce
  });

  const loginUrl =
    `https://access.line.me/oauth2/v2.1/authorize?${params}`;

  res.redirect(302, loginUrl);

});

// ======================================
// LINEログインのコールバック
// ======================================

app.get("/auth/line/callback", async (req, res) => {

  try {

    const code = req.query.code;
    const receivedState = req.query.state;

    // __sessionからstateとnonceを取得
    const session = getSession(req);

    const savedState = session?.state;
    const savedNonce = session?.nonce;

    if (
      typeof code !== "string" ||
      typeof receivedState !== "string" ||
      !savedState ||
      !savedNonce
    ) {
      console.error("LINE認証情報チェック:", {
        hasCode: typeof code === "string",
        hasReceivedState: typeof receivedState === "string",
        hasSession: Boolean(session),
        hasSavedState: Boolean(savedState),
        hasSavedNonce: Boolean(savedNonce)
      });

      throw new Error("認証情報が不足しています。");
    }

    // stateの検証

    if (
      receivedState.length !== savedState.length ||
      !crypto.timingSafeEqual(
        Buffer.from(receivedState),
        Buffer.from(savedState)
      )
    ) {
      throw new Error("stateの検証に失敗しました。");
    }

    // LINEの認可コードをトークンに交換

    const redirectUri =
      `${APP_URL.value()}/auth/line/callback`;

    const tokenResponse = await fetch(
      "https://api.line.me/oauth2/v2.1/token",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body: new URLSearchParams({
          grant_type: "authorization_code",
          code: code,
          redirect_uri: redirectUri,
          client_id: LINE_CHANNEL_ID.value(),
          client_secret: LINE_CHANNEL_SECRET.value()
        })
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.id_token) {
  console.error("LINEトークン取得エラー:", {
    status: tokenResponse.status,
    error: tokenData.error || null,
    errorDescription: tokenData.error_description || null,
    hasIdToken: Boolean(tokenData.id_token)
  });

  throw new Error("LINEトークンの取得に失敗しました。");
}

    // IDトークンをLINEに検証してもらう

    const verifyResponse = await fetch(
      "https://api.line.me/oauth2/v2.1/verify",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body: new URLSearchParams({
          id_token: tokenData.id_token,
          client_id: LINE_CHANNEL_ID.value(),
          nonce: savedNonce
        })
      }
    );

    const profile = await verifyResponse.json();

    if (!verifyResponse.ok || !profile.sub) {
      console.error("LINEユーザー情報検証エラー:", {
        status: verifyResponse.status
      });

      throw new Error("LINEユーザー情報の検証に失敗しました。");
    }

    // Firebase AuthenticationのUIDを作成

    const firebaseUid =
      "line_" + hashString(profile.sub);

    // Firebaseのカスタムトークンを発行

    const customToken = await admin.auth().createCustomToken(
      firebaseUid,
      {
        lineUserId: profile.sub,
        lineDisplayName: profile.name || ""
      }
    );

    // 認証用Cookieを削除

    clearLoginCookies(res);

    // キャッシュを禁止

    res.set("Cache-Control", "no-store");

    // Firebase認証はカメラ画面で完了させる
    // mapから来た場合はreturnTo=mapを引き継ぐ

    const returnTo = session.returnTo === "map"
      ? "?returnTo=map"
      : "";

    const destination =
      `${APP_URL.value()}/camera/camera.html${returnTo}#firebaseCustomToken=${encodeURIComponent(customToken)}`;

    res.redirect(302, destination);

  } catch (error) {

    console.error("LINEログインエラー:", error);

    clearLoginCookies(res);

    res.set("Cache-Control", "no-store");

    res.status(401).send(
      "LINEログインに失敗しました。もう一度ログインしてください。"
    );

  }

});

// ======================================
// Firebase Hostingから呼び出す
// ======================================

exports.lineLogin = onRequest(
  {
    region: REGION,
    secrets: [LINE_CHANNEL_SECRET]
  },
  app
);


// ======================================
// AI画像認識・判定結果管理
// ======================================

const garbageAI = require("./garbage-ai");

exports.detectGarbage = garbageAI.detectGarbage;
exports.getGarbageImage = garbageAI.getGarbageImage;
