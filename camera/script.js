
import { initializeApp, getApps, getApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";
import {
  connectorConfig,
  createUser,
  createGarbagePost
} from "../src/dataconnect-generated/esm/index.esm.js";

const firebaseConfig = {
  apiKey: "AIzaSyDCU_cEmV1ElV6GqFqph5ieGS9akQ8v9tg",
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

// HTML要素
const preview = document.getElementById("preview");
const sendButton = document.getElementById("sendButton");
const status = document.getElementById("status");


const startCameraButton = document.getElementById("startCamera");
const captureButton = document.getElementById("captureButton");
const retakeButton = document.getElementById("retakeButton");

let compressedDataUrl = null;
let cameraStream = null;
import { initializeApp, getApps, getApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";
import {
  connectorConfig,
  createGarbagePost
} from "../src/dataconnect-generated/esm/index.esm.js";

const firebaseConfig = {
  apiKey: "AIzaSyDCU_cEmV1ElV6GqFqph5ieGS9akQ8v9tg",
  authDomain: "beach-cleanup-14fd4.firebaseapp.com",
  projectId: "beach-cleanup-14fd4",
  storageBucket: "beach-cleanup-14fd4.firebasestorage.app",
  messagingSenderId: "415491442995",
  appId: "1:415491442995:web:f354f5aceb67c4c5a75646"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const dataConnect = getDataConnect(app, connectorConfig);

// HTML要素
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

let compressedDataUrl = null;
let cameraStream = null;
let currentUser = null;
let dataConnectUserId = null;

// サーバー側でLINE IDトークンを検証し、ログイン済みセッションを確認する。
// 未ログインなら /auth/line に移動し、LINE認証を開始する。
async function initializeLogin() {
  try {
    status.textContent = "LINEログインを確認しています…";

    const response = await fetch("/api/me", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store"
    });

    if (response.status === 401) {
      status.textContent = "LINEログインへ移動しています…";
      location.replace("/auth/line");
      return;
    }

    if (!response.ok) {
      throw new Error("ログイン状態を確認できませんでした。");
    }

    const result = await response.json();

    if (!result.authenticated || !result.user?.lineUserId) {
      location.replace("/auth/line");
      return;
    }

    // dataConnectUserIdは、サーバー側でLINEユーザーIDと照合して
    // 取得したData Connect上のユーザー行IDであること。
    if (!result.dataConnectUserId) {
      throw new Error(
        "データベースのユーザー情報が取得できません。サーバー側のユーザー照合処理を確認してください。"
      );
    }

    currentUser = result.user;
    dataConnectUserId = result.dataConnectUserId;

    cameraApp.style.display = "block";
    status.textContent = `${currentUser.displayName || "ユーザー"} さん、ログインしました。撮影できます。`;

  } catch (error) {
    console.error("LINEログイン確認エラー:", error);
    status.textContent = `ログイン処理に失敗しました：${error.message}`;

    if (loginButton) {
      loginButton.style.display = "block";
    }
  }
}

// LINEログインを手動で再試行する（自動ログインできない環境向け）
if (loginButton) {
  loginButton.addEventListener("click", () => {
    location.href = "/auth/line?mode=fallback";
  });
}

// カメラを起動する
async function startCamera() {
  try {
    if (!currentUser || !dataConnectUserId) {
      throw new Error("ログイン状態を確認できません。ページを再読み込みしてください。");
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("このブラウザではカメラを利用できません。HTTPSで開いてください。");
    }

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

    status.textContent = "撮影する対象物を枠内に収めてください。";

  } catch (error) {
    console.error("カメラ起動エラー:", error);
    status.textContent = error.message || "カメラを起動できませんでした。";
  }
}

// カメラを停止する
function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }

  cameraVideo.srcObject = null;
}

// 撮影する
function capturePhoto() {
  if (!cameraVideo.videoWidth || !cameraVideo.videoHeight) {
    status.textContent = "カメラ映像を取得できません。";
    return;
  }

  const width = cameraVideo.videoWidth;
  const height = cameraVideo.videoHeight;

  // 映像の中央を正方形に切り出す
  const cropSize = Math.min(width, height);
  const sx = (width - cropSize) / 2;
  const sy = (height - cropSize) / 2;
  const outputSize = 800;

  captureCanvas.width = outputSize;
  captureCanvas.height = outputSize;

  const context = captureCanvas.getContext("2d");

  context.drawImage(
    cameraVideo,
    sx, sy, cropSize, cropSize,
    0, 0, outputSize, outputSize
  );

  // JPEG形式に変換
  compressedDataUrl = captureCanvas.toDataURL("image/jpeg", 0.8);

  // プレビュー表示
  preview.src = compressedDataUrl;
  preview.style.display = "block";

  // 撮影後はカメラを停止
  stopCamera();

  cameraContainer.style.display = "none";
  captureButton.style.display = "none";
  startCameraButton.style.display = "none";
  retakeButton.style.display = "block";

  status.textContent = "写真を準備しました。";
}

// イベント登録
startCameraButton.addEventListener("click", startCamera);
captureButton.addEventListener("click", capturePhoto);

// 撮り直し
retakeButton.addEventListener("click", () => {
  compressedDataUrl = null;
  preview.removeAttribute("src");
  preview.style.display = "none";
  startCamera();
});

// 現在地を取得する
function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("このブラウザでは位置情報を利用できません。"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => resolve(position.coords),
      error => {
        if (error.code === error.PERMISSION_DENIED) {
          reject(new Error("位置情報の利用を許可してください。"));
        } else if (error.code === error.TIMEOUT) {
          reject(new Error("位置情報の取得がタイムアウトしました。"));
        } else {
          reject(new Error("位置情報を取得できませんでした。"));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000
      }
    );
  });
}

// 写真・大きさ・位置情報を保存する
sendButton.addEventListener("click", async () => {
  if (sendButton.disabled) return;

  sendButton.disabled = true;

  try {
    if (!currentUser || !dataConnectUserId) {
      throw new Error("ログイン情報がありません。ページを再読み込みしてください。");
    }

    // 写真が選択されているか確認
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

    // 現在地を取得
    status.textContent = "位置情報を取得しています…";

    const coords = await getCurrentPosition();

    // LINEログイン済みユーザーに紐付けて投稿する
    status.textContent = "写真を保存しています…";

    const postResult = await createGarbagePost(dataConnect, {
      userId: dataConnectUserId,
      photoUrl: compressedDataUrl,
      latitude: coords.latitude,
      longitude: coords.longitude,
      comment: `対象物の大きさ：${selectedSize}`,
      collectionStatus: "未回収"
    });

    // 投稿IDを取得
    const postId = postResult.data.garbagePost_insert.postId;

    // 投稿保存成功
    status.textContent = "投稿を保存できました。投稿ID：" + postId;

    // AI判定（今後実装する部分）

    // 入力内容をリセット
    compressedDataUrl = null;

    preview.removeAttribute("src");
    preview.style.display = "none";

    cameraContainer.style.display = "none";
    captureButton.style.display = "none";
    retakeButton.style.display = "none";
    startCameraButton.style.display = "block";

    stopCamera();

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
});

// ページ読み込み時にログイン状態を確認する
cameraApp.style.display = "none";
initializeLogin();
