import { initializeApp, getApps, getApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";

import {
  getAuth,
  signInWithCustomToken,
  onAuthStateChanged
} from "firebase/auth";

import {
  connectorConfig,
  createUser,
  createGarbagePost
} from "../src/dataconnect-generated/esm/index.esm.js";


// ======================================
// Firebase設定
// ======================================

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
// ======================================
// Firebase Authentication設定
// ======================================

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

// LINEログインボタン
const lineLoginButton = document.getElementById("lineLoginButton");


// ======================================
// 変数
// ======================================

let compressedDataUrl = null;
let cameraStream = null;
let dataConnectUserId = null;


// ======================================
// 投稿用ユーザーを作成する
// ======================================

async function initializeUser() {

  if (dataConnectUserId) {
    return dataConnectUserId;
  }

  status.textContent = "ユーザー情報を登録しています…";

  const userResult = await createUser(dataConnect, {

    lineUserId: `photo-test-${Date.now()}`,

    displayName: "写真投稿ユーザー",

    userType: "volunteer"

  });

  dataConnectUserId =
    userResult.data.user_insert.userId;

  if (!dataConnectUserId) {
    throw new Error(
      "ユーザーIDを取得できませんでした。"
    );
  }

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

    // 既存のカメラを停止
    stopCamera();

    // カメラを起動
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

    // カメラ画面を表示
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
            new Error(
              "位置情報の利用を許可してください。"
            )
          );

        } else if (error.code === error.TIMEOUT) {

          reject(
            new Error(
              "位置情報の取得がタイムアウトしました。"
            )
          );

        } else {

          reject(
            new Error(
              "位置情報を取得できませんでした。"
            )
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

      throw new Error(
        "先に写真を撮影してください。"
      );

    }


    // 対象物の大きさを取得

    const sizeInput = document.querySelector(
      'input[name="objectSize"]:checked'
    );

    if (!sizeInput) {

      throw new Error(
        "対象物の大きさを選択してください。"
      );

    }

    const selectedSize = sizeInput.value;


    // ユーザー情報を作成・取得

    const userId = await initializeUser();


    // 現在地を取得

    status.textContent =
      "位置情報を取得しています…";

    const coords = await getCurrentPosition();


    // データベースに写真を保存

    status.textContent =
      "写真を保存しています…";


    const postResult = await createGarbagePost(
      dataConnect,
      {

        userId: userId,

        photoUrl: compressedDataUrl,

        latitude: coords.latitude,

        longitude: coords.longitude,

        comment: `対象物の大きさ：${selectedSize}`,

        collectionStatus: "未回収"

      }
    );


    // 投稿IDを取得

    const postId =
      postResult.data.garbagePost_insert.postId;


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


    // カメラを停止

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

startCameraButton.addEventListener(
  "click",
  startCamera
);

captureButton.addEventListener(
  "click",
  capturePhoto
);

retakeButton.addEventListener(
  "click",
  retakePhoto
);

sendButton.addEventListener(
  "click",
  sendPhoto
);



// ======================================
// LINEログイン処理
// ======================================

// LINEログインを開始する
lineLoginButton.addEventListener("click", () => {
  window.location.href = "/auth/line";
});


// ======================================
// ログイン状態の確認
// ======================================

async function initializeLineLogin() {

  // Cloud Functionsから戻ってきた認証トークンを取得
  const hashParams = new URLSearchParams(
    window.location.hash.substring(1)
  );

  const customToken = hashParams.get("firebaseCustomToken");

  if (customToken) {

    try {

      status.textContent = "LINEログインを確認しています…";

      // Firebase Authenticationにログイン
      await signInWithCustomToken(auth, customToken);

      // URLから認証トークンを削除
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );

    } catch (error) {

      console.error("LINEログインエラー:", error);

      status.textContent =
        "LINEログインに失敗しました。もう一度お試しください。";

      return;

    }

  }

  // ログイン状態の変化を監視
  onAuthStateChanged(auth, async (user) => {

    if (user) {

      // ログイン済みの場合
      lineLoginButton.style.display = "none";

      cameraApp.style.display = "block";

      status.textContent =
        "ログインしました。カメラを起動して撮影してください。";

      // LINEユーザー情報を取得
      const tokenResult = await user.getIdTokenResult();

      const lineUserId = tokenResult.claims.lineUserId;

      const lineDisplayName = tokenResult.claims.lineDisplayName;

      console.log("LINEユーザーID:", lineUserId);

      console.log("LINE表示名:", lineDisplayName);

    } else {

      // 未ログインの場合
      lineLoginButton.style.display = "block";

      cameraApp.style.display = "none";

      status.textContent =
        "LINEでログインしてください。";

    }

  });

}


// ======================================
// ページ読み込み時の処理
// ======================================

initializeLineLogin();
