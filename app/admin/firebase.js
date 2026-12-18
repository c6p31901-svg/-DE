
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

// Firebase郢ｧ雋槭・隴帶ｺｷ蝟ｧ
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

// 縺顔衍繧峨○蟆ら畑Data Connect
export const announcementsDataConnect = getDataConnect(
  firebaseApp,
  announcementsConnectorConfig
);

// 郢ｧ・ｨ郢晄ｺ佩礼ｹ晢ｽｬ郢晢ｽｼ郢ｧ・ｿ郢晢ｽｼ郢ｧ蜻医・驕会ｽｺ騾ｧ繝ｻ竊楢ｬ悶・・ｮ螢ｹ・邵ｺ貅ｷ・ｰ・ｴ陷ｷ蛹ｻ笆｡邵ｺ隨ｬ逎・け繝ｻ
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

  console.log("Data Connect: emulator connected");
} else {
  console.log("Data Connect: Firebase connected");
}

import { getFunctions } from "firebase/functions";

export const functions = getFunctions(
  firebaseApp,
  "asia-northeast1"
);

// App Check邵ｺ・ｮ陷咲ｩゑｽｽ諛・ｽ｢・ｺ髫ｱ繝ｻ
getToken(appCheck, true)
  .then(() => {
    console.log("App Check 髫ｱ蟠趣ｽｨ・ｼ隰御ｻ咏ｲ･");
  })
  .catch((error) => {
    console.error("App Check 髫ｱ蟠趣ｽｨ・ｼ陞滂ｽｱ隰ｨ繝ｻ", error.code, error.message);
  });
