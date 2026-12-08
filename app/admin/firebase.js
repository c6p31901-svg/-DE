
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getDataConnect,
  connectDataConnectEmulator
} from "firebase/data-connect";
import {
  connectorConfig
} from "../../src/dataconnect-generated/esm/index.esm.js";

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

// Authentication
export const auth = getAuth(firebaseApp);


 // Data Connect
export const dataConnect = getDataConnect(
  firebaseApp,
  connectorConfig
);

// Viteのローカル開発環境だけエミュレーターに接続
if (import.meta.env.DEV) {
  connectDataConnectEmulator(
    dataConnect,
    "127.0.0.1",
    9399
  );

  console.log("Data Connect: ローカルエミュレーターに接続");
}

import { getFunctions } from "firebase/functions";

export const functions = getFunctions(
  firebaseApp,
  "asia-northeast1"
);