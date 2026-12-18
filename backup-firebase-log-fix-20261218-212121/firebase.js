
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
  connectorConfig as announcementsConnectorConfig
} from "../../src/dataconnect-announcements/esm/index.esm.js";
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

// Firebase繧貞・譛溷喧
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

// お知らせ専用Data Connect
export const announcementsDataConnect = getDataConnect(
  firebaseApp,
  announcementsConnectorConfig
);

// 繧ｨ繝溘Η繝ｬ繝ｼ繧ｿ繝ｼ繧呈・遉ｺ逧・↓謖・ｮ壹＠縺溷ｴ蜷医□縺第磁邯・
if (import.meta.env.VITE_USE_DATACONNECT_EMULATOR === "true") {
  connectDataConnectEmulator(
    dataConnect,
    "127.0.0.1",
    9399
  );

  connectDataConnectEmulator(
    announcementsDataConnect,
    "127.0.0.1",
    9399
  );

  console.log("Data Connect: 繝ｭ繝ｼ繧ｫ繝ｫ繧ｨ繝溘Η繝ｬ繝ｼ繧ｿ繝ｼ縺ｫ謗･邯・);
} else {
  console.log("Data Connect: Firebase譛ｬ逡ｪ迺ｰ蠅・↓謗･邯・);
}

import { getFunctions } from "firebase/functions";

export const functions = getFunctions(
  firebaseApp,
  "asia-northeast1"
);

// App Check縺ｮ蜍穂ｽ懃｢ｺ隱・
getToken(appCheck, true)
  .then(() => {
    console.log("App Check 隱崎ｨｼ謌仙粥");
  })
  .catch((error) => {
    console.error("App Check 隱崎ｨｼ螟ｱ謨・", error.code, error.message);
  });
