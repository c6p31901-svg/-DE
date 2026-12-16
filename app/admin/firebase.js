
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getDataConnect,
  connectDataConnectEmulator
} from "firebase/data-connect";
import {
  connectorConfig
} from "../../src/dataconnect-generated/esm/index.esm.js";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
  getToken
} from "firebase/app-check";

const firebaseConfig = {
  apiKey: "AIzaSyCYDC_cEmV1ElV6gFqph5ieGS9akQ8v9tg",
  authDomain: "beach-cleanup-14fd4.firebaseapp.com",
  projectId: "beach-cleanup-14fd4",
  storageBucket: "beach-cleanup-14fd4.firebasestorage.app",
  messagingSenderId: "415491442995",
  appId: "1:415491442995:web:f354f5aceb67c4c5a75646"
};

// Firebaseを初期化
export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

if (
  import.meta.env.DEV &&
  location.hostname === "localhost" &&
  import.meta.env.VITE_APPCHECK_DEBUG_TOKEN
) {
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = import.meta.env.VITE_APPCHECK_DEBUG_TOKEN;
}

export const appCheck = initializeAppCheck(firebaseApp, {
  provider: new ReCaptchaEnterpriseProvider(
    "6LcNNDAuAAAAAEy2OnTs21CAOY2cAm9hqGUhufen"
  ),
  isTokenAutoRefreshEnabled: true
});


// Authentication
export const auth = getAuth(firebaseApp);


 // Data Connect
export const dataConnect = getDataConnect(
  firebaseApp,
  connectorConfig
);

// エミュレーターを明示的に指定した場合だけ接続
if (import.meta.env.VITE_USE_DATACONNECT_EMULATOR === "true") {
  connectDataConnectEmulator(
    dataConnect,
    "127.0.0.1",
    9399
  );

  console.log("Data Connect: ローカルエミュレーターに接続");
} else {
  console.log("Data Connect: Firebase本番環境に接続");
}

import { getFunctions } from "firebase/functions";

export const functions = getFunctions(
  firebaseApp,
  "asia-northeast1"
);

// App Checkの動作確認
getToken(appCheck, true)
  .then(() => {
    console.log("App Check 認証成功");
  })
  .catch((error) => {
    console.error("App Check 認証失敗:", error.code, error.message);
  });
