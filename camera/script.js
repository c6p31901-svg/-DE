
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  signInWithCustomToken,
  onAuthStateChanged
} from "firebase/auth";
import { getDataConnect } from "firebase/data-connect";

import {
  connectorConfig,
  getUserByFirebaseUid,
  createUser,
  createGarbagePost
} from "../src/dataconnect-generated/esm/index.esm.js";


// ======================================
// Firebase設定
// ======================================

const firebaseConfig = {
  apiKey: "AIzaSyCYDC_cEmV1ElV6gFqph5ieGS9akQ8v9tg",
  authDomain: "beach-cleanup-14fd4.firebaseapp.com",
  projectId: "beach-cleanup-14fd4",
  storageBucket: "beach-cleanup-14fd4.firebasestorage.app",
  messagingSenderId: "415491442995",
  appId: "1:415491442995:web:f354f5aceb67c4c5a75646"
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

const dataConnect = getDataConnect(app, connectorConfig);
const auth = getAuth(app);


// ======================================
// HTML要素
// ======================================

const preview = document.getElementById("preview");
const sendButton = document.getElementById("sendButton");
const status = document.getElementById("status");

const startCameraButton = document.getElementById("startCamera");
const captureButton = document.getElementById("captureButton");
const retakeButton = document.getElementById("retakeButton");

const cameraVideo = document.getElementById("cameraVideo");
const cameraContainer = document.getElementById("cameraContainer");
const captureCanvas = document.getElementById("captureCanvas");
const cameraApp = document.getElementById("cameraApp");
const loginButton = document.getElementById("lineLoginButton");


// ======================================
// 変数
// ======================================

let compressedDataUrl = null;
let cameraStream = null;
let dataConnectUserId = null;


// ======================================
// LINEログインユーザーをDBから取得・登録
// ======================================

async function initializeUser() {

  // すでに取得済みなら再利用
  if (dataConnectUserId) {
    return dataConnectUserId;
  }

  const user = auth.currentUser;

  if (!user) {
    throw new Error("LINEログインが必要です。");
  }

  status.textContent = "ユーザー情報を確認しています…";

  // Firebaseの認証情報からLINE情報を取得
  const tokenResult = await user.getIdTokenResult();

  const lineUserId = tokenResult.claims.lineUserId;
  const displayName = tokenResult.claims.lineDisplayName || "ユーザー";
  const firebaseUid = user.uid;

  if (!lineUserId) {
    throw new Error("LINEユーザーIDを取得できませんでした。");
  }

  // Firebase UIDで既存ユーザーを検索
  const searchResult = await getUserByFirebaseUid(
    dataConnect,
    {
      firebaseUid: firebaseUid
    }
  );

  const existingUsers = searchResult.data?.users || [];

  // 既存ユーザーが存在する場合
  if (existingUsers.length > 0) {

    dataConnectUserId = existingUsers[0].userId;

    console.log("既存ユーザーを取得しました:", dataConnectUserId);

    return dataConnectUserId;
  }

  // 未登録の場合のみ新規登録
  status.textContent = "ユーザーを新規登録しています…";

  const createResult = await createUser(
    dataConnect,
    {
      lineUserId: lineUserId,
      displayName: displayName,
      firebaseUid: firebaseUid
    }
  );

  dataConnectUserId =
    createResult.data?.user_insert?.userId;

  if (!dataConnectUserId) {
    throw new Error("ユーザー登録に失敗しました。");
  }

  console.log("新規ユーザーを登録しました:", dataConnectUserId);

  return dataConnectUserId;
}


// ======================================
// カメラを起動する
// ======================================

async function startCamera() {

  try {

    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error(
        "このブラウザではカメラを利用できません。HTTPSで開いてください。"
      );
    }

    stopCamera();

    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    });

    cameraVideo.srcObject = cameraStream;

    await cameraVideo.play();

    cameraContainer.style.display = "block";
    captureButton.style.display = "block";
    startCameraButton.style.display = "none";
    retakeButton.style.display = "none";

    status.textContent =
      "撮影する対象物を画面に映してください。";

  } catch (error) {

    console.error("カメラ起動エラー:", error);

    status.textContent =
      error.message || "カメラを起動できませんでした。";
  }
}


// ======================================
// カメラを停止する
// ======================================

function stopCamera() {

  if (cameraStream) {

    cameraStream.getTracks().forEach(track => {
      track.stop();
    });

    cameraStream = null;
  }

  cameraVideo.srcObject = null;
}


// ======================================
// 写真を撮影する
// ======================================

function capturePhoto() {

  if (!cameraVideo.videoWidth || !cameraVideo.videoHeight) {

    status.textContent =
      "カメラ映像を取得できません。";

    return;
  }

  const width = cameraVideo.videoWidth;
  const height = cameraVideo.videoHeight;

  // 映像の中央を正方形に切り取る
  const cropSize = Math.min(width, height);

  const sx = (width - cropSize) / 2;
  const sy = (height - cropSize) / 2;

  const outputSize = 800;

  captureCanvas.width = outputSize;
  captureCanvas.height = outputSize;

  const context = captureCanvas.getContext("2d");

  context.drawImage(
    cameraVideo,
    sx,
    sy,
    cropSize,
    cropSize,
    0,
    0,
    outputSize,
    outputSize
  );

  // JPEG形式に変換
  compressedDataUrl = captureCanvas.toDataURL(
    "image/jpeg",
    0.8
  );

  // プレビュー表示
  preview.src = compressedDataUrl;
  preview.style.display = "block";

  // 撮影後はカメラを停止
  stopCamera();

  cameraContainer.style.display = "none";
  captureButton.style.display = "none";
  startCameraButton.style.display = "none";
  retakeButton.style.display = "block";

  status.textContent =
    "写真を準備しました。";
}


// ======================================
// 撮り直し
// ======================================

function retakePhoto() {

  compressedDataUrl = null;

  preview.removeAttribute("src");
  preview.style.display = "none";

  startCamera();
}


// ======================================
// 現在地を取得する
// ======================================

function getCurrentPosition() {

  return new Promise((resolve, reject) => {

    if (!navigator.geolocation) {

      reject(
        new Error(
          "このブラウザでは位置情報を利用できません。"
        )
      );

      return;
    }

    navigator.geolocation.getCurrentPosition(

      position => {
        resolve(position.coords);
      },

      error => {

        if (error.code === error.PERMISSION_DENIED) {

          reject(
            new Error("位置情報の利用を許可してください。")
          );

        } else if (error.code === error.TIMEOUT) {

          reject(
            new Error("位置情報の取得がタイムアウトしました。")
          );

        } else {

          reject(
            new Error("位置情報を取得できませんでした。")
          );
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 15000
      }
    );
  });
}


// ======================================
// 写真・大きさ・位置情報を保存する
// ======================================

async function sendPhoto() {

  if (sendButton.disabled) {
    return;
  }

  sendButton.disabled = true;

  try {

    // 写真が撮影されているか確認
    if (!compressedDataUrl) {
      throw new Error("先に写真を撮影してください。");
    }

    // 対象物の大きさを取得
    const sizeInput = document.querySelector(
      'input[name="objectSize"]:checked'
    );

    if (!sizeInput) {
      throw new Error("対象物の大きさを選択してください。");
    }

    const selectedSize = sizeInput.value;

    // DBユーザーIDを取得
    const userId = await initializeUser();

    // 現在地を取得
    status.textContent = "位置情報を取得しています…";

    const coords = await getCurrentPosition();

    // データベースに写真を保存
    status.textContent = "写真を保存しています…";

    const postResult = await createGarbagePost(
      dataConnect,
      {
        userId: userId,
        photoUrl: compressedDataUrl,
        latitude: coords.latitude,
        longitude: coords.longitude,
        garbageSize: selectedSize
      }
    );

    // 投稿IDを取得
    const postId =
      postResult.data?.garbagePost_insert?.postId;

    if (!postId) {
      throw new Error("投稿IDを取得できませんでした。");
    }

    status.textContent =
      "投稿を保存できました。投稿ID：" + postId;

    // ======================================
    // 入力内容をリセット
    // ======================================

    compressedDataUrl = null;

    preview.removeAttribute("src");
    preview.style.display = "none";

    cameraContainer.style.display = "none";
    captureButton.style.display = "none";
    retakeButton.style.display = "none";
    startCameraButton.style.display = "block";

    stopCamera();

    // 大きさの選択を解除
    document.querySelectorAll(
      'input[name="objectSize"]'
    ).forEach(input => {
      input.checked = false;
    });

  } catch (error) {

    console.error("投稿保存エラー:", error);

    status.textContent =
      "保存に失敗しました：" +
      (error.message || "原因不明のエラー");

  } finally {

    sendButton.disabled = false;
  }
}


// ======================================
// イベント登録
// ======================================

startCameraButton.addEventListener("click", startCamera);
captureButton.addEventListener("click", capturePhoto);
retakeButton.addEventListener("click", retakePhoto);
sendButton.addEventListener("click", sendPhoto);

// LINEログインボタン
if (loginButton) {
  loginButton.addEventListener("click", () => {
    location.href = "/auth/line";
  });
}


// ======================================
// LINEログイン後の認証
// ======================================

async function initializeLogin() {

  try {

    // URLからFirebaseカスタムトークンを取得
    const params = new URLSearchParams(
      location.hash.substring(1)
    );

    const customToken =
      params.get("firebaseCustomToken");

    // トークンがある場合はFirebaseにログイン
    if (customToken) {

      await signInWithCustomToken(
        auth,
        customToken
      );

      // URLからトークンを消去
      history.replaceState(
        null,
        "",
        location.pathname + location.search
      );
    }

    // Firebaseログイン状態を確認
    onAuthStateChanged(auth, async (user) => {

      if (user) {

        if (loginButton) {
          loginButton.style.display = "none";
        }

        cameraApp.style.display = "block";

        try {

          const tokenResult =
            await user.getIdTokenResult();

          const displayName =
            tokenResult.claims.lineDisplayName || "ユーザー";

          console.log("Firebase UID:", user.uid);
          console.log("LINE表示名:", displayName);

          status.textContent =
  `${displayName} さん、ログインしました。ユーザー情報を確認しています…`;

try {
  await initializeUser();

  status.textContent =
    `${displayName} さん、ログインしました。撮影できます。`;

} catch (error) {
  console.error("DBユーザー取得・登録エラー:", error);

  status.textContent =
    `${displayName} さん、ログインしましたが、DB登録に失敗しました。`;
}

        } catch (error) {

          console.error("ユーザー情報取得エラー:", error);

          status.textContent =
            "ユーザー情報を取得できませんでした。";
        }

      } else {

        cameraApp.style.display = "none";

        if (loginButton) {
          loginButton.style.display = "block";
        }

        status.textContent =
          "LINEログインを行ってください。";
      }
    });

  } catch (error) {

    console.error("ログインエラー:", error);

    status.textContent =
      "LINEログインに失敗しました。もう一度お試しください。";

    cameraApp.style.display = "none";

    if (loginButton) {
      loginButton.style.display = "block";
    }
  }
}


// ======================================
// ページ読み込み時
// ======================================

// ログイン前はカメラ画面を表示しない
cameraApp.style.display = "none";

if (loginButton) {
  loginButton.style.display = "block";
}

status.textContent = "LINEログインを行ってください。";

initializeLogin();
