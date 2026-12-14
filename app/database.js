
import { initializeApp, getApps, getApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";

import {
    connectorConfig,
    listGarbagePosts
} from "../src/dataconnect-generated/esm/index.esm.js";

const firebaseConfig = {
    apiKey: "AIzaSyCYDC_cEmV1ElV6GqFqph5ieGS9akQ8v9tg",
    authDomain: "beach-cleanup-14fd4.firebaseapp.com",
    projectId: "beach-cleanup-14fd4",
    storageBucket: "beach-cleanup-14fd4.firebasestorage.app",
    messagingSenderId: "415491442995",
    appId: "1:415491442995:web:f354f5aceb67c4c5a75646"
};

const firebaseApp = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);

const dataConnect = getDataConnect(
    firebaseApp,
    connectorConfig
);

export async function fetchGarbagePosts() {
    const result = await listGarbagePosts(dataConnect);

    return result.data?.garbagePosts ?? [];
}
