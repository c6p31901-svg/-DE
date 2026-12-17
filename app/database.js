import { initializeApp, getApps, getApp } from "firebase/app";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import { getDataConnect } from "firebase/data-connect";
import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "firebase/storage";

import {
    connectorConfig,
    listGarbagePosts,
    listNotifications,
    markGarbagePostCollectedByUser,
    getUserByFirebaseUid,
    createUser,
    createGarbagePlace
} from "../src/dataconnect-generated/esm/index.esm.js";

const firebaseConfig = {
    apiKey: "AIzaSyCYDC_cEmV1ElV6gFqph5ieGS9akQ8v9tg",
    authDomain: "beach-cleanup-14fd4.firebaseapp.com",
    projectId: "beach-cleanup-14fd4",
    storageBucket: "beach-cleanup-14fd4.firebasestorage.app",
    messagingSenderId: "415491442995",
    appId: "1:415491442995:web:f354f5aceb67c4c5a75646"
};

const firebaseApp = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);

const auth = getAuth(firebaseApp);

console.log("[MAP AUTH DEBUG]", {
    appName: firebaseApp.name,
    projectId: firebaseApp.options.projectId,
    authAppName: auth.app.name,
    authProjectId: auth.app.options.projectId
});

const dataConnect = getDataConnect(
    firebaseApp,
    connectorConfig
);

// ユーザー登録処理の重複実行を防止
let registeredUid = null;
let registrationPromise = null;


// ==========================================
// DBユーザー取得・未登録なら新規登録
// ==========================================

async function ensureMapUser(user) {

    if (!user) {
        throw new Error("LINEログインが必要です。");
    }

    if (
        registeredUid === user.uid &&
        registrationPromise
    ) {
        return registrationPromise;
    }

    registeredUid = user.uid;

    registrationPromise = (async () => {

        const tokenResult = await user.getIdTokenResult();

        const lineUserId = tokenResult.claims.lineUserId;
        const displayName =
            tokenResult.claims.lineDisplayName || "ユーザー";

        if (!lineUserId) {
            throw new Error("LINEユーザーIDを取得できません。");
        }

        // Firebase UIDで既存ユーザーを検索
        const searchResult = await getUserByFirebaseUid(
            dataConnect,
            {
                firebaseUid: user.uid
            }
        );

        const existingUsers = searchResult.data?.users || [];

        if (existingUsers.length > 0) {
            console.log(
                "既存ユーザーを取得しました:",
                existingUsers[0].userId
            );

            return {
                userId: existingUsers[0].userId,
                displayName
            };
        }

        // 未登録ユーザーを登録
        const createResult = await createUser(
            dataConnect,
            {
                lineUserId,
                displayName,
                firebaseUid: user.uid
            }
        );

        const userId =
            createResult.data?.user_insert?.userId;

        if (!userId) {
            throw new Error("DBユーザー登録に失敗しました。");
        }

        console.log("新規ユーザーを登録しました:", userId);

        return {
            userId,
            displayName
        };

    })();

    try {
        return await registrationPromise;
    } catch (error) {
        registeredUid = null;
        registrationPromise = null;
        throw error;
    }
}


// ==========================================
// LINEログイン後のFirebase認証
// ==========================================

export async function debugMapAuth() {
    console.log("[AUTH DEBUG] Firebaseアプリ:", auth.app.name);
    console.log("[AUTH DEBUG] projectId:", auth.app.options.projectId);

    console.log("[AUTH DEBUG] authStateReady前:", auth.currentUser?.uid ?? null);

    await auth.authStateReady();

    console.log("[AUTH DEBUG] authStateReady後:", auth.currentUser?.uid ?? null);

    const databases = await indexedDB.databases();
    console.log("[AUTH DEBUG] IndexedDB:", databases.map(db => db.name));

    return {
        appName: auth.app.name,
        projectId: auth.app.options.projectId,
        currentUid: auth.currentUser?.uid ?? null
    };
}
export async function initializeMapAuth() {

    // Firebaseの保存済みログイン状態を復元
    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user) {
        return null;
    }

    return await ensureMapUser(user);
}


// ==========================================
// ログイン状態の監視
// ==========================================

export function subscribeMapAuth(callback) {

    return onAuthStateChanged(auth, async (user) => {

        if (!user) {
            registeredUid = null;
            registrationPromise = null;

            callback(null, null, null);
            return;
        }

        try {

            const userInfo = await ensureMapUser(user);

            callback(
                user,
                userInfo.displayName,
                null
            );

        } catch (error) {

            console.error("地図画面ユーザー登録エラー:", error);

            callback(
                user,
                null,
                error
            );
        }
    });
}


// ==========================================
// ログアウト
// ==========================================

export async function logoutMapUser() {

    await signOut(auth);

    registeredUid = null;
    registrationPromise = null;
}


// ==========================================
// ごみ投稿取得
// ==========================================

export async function fetchGarbagePosts() {

    const result = await listGarbagePosts(dataConnect);

    return result.data?.garbagePosts ?? [];
}



// ==========================================
// 自分宛ての通知一覧取得
// ==========================================

export async function fetchMyNotifications() {
    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user) {
        throw new Error("通知を確認するにはLINEログインが必要です。");
    }

    // DBユーザー登録状態を確認
    await ensureMapUser(user);

    const result = await listNotifications(dataConnect);

    return result.data?.notifications ?? [];
}
// ==========================================
// ごみ回収済み登録
// ==========================================

export async function markPostCollected(postId) {

    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user) {
        throw new Error(
            "回収済みにするにはLINEログインが必要です。"
        );
    }

    if (!postId) {
        throw new Error("投稿IDが取得できません。");
    }

    // DBユーザーが存在することを確認
    await ensureMapUser(user);

    await markGarbagePostCollectedByUser(
        dataConnect,
        {
            postId
        }
    );

    return true;
}

// ==========================================
// ごみ袋設置報告：写真アップロードとDB保存
// ==========================================

export async function submitGarbagePlaceReport({
    file,
    latitude,
    longitude,
    placeName,
    designatedLatitude,
    designatedLongitude,
    note
}) {
    await auth.authStateReady();

    const user = auth.currentUser;

    if (!user) {
        throw new Error("LINEログインが必要です。");
    }

    await ensureMapUser(user);

    if (!(file instanceof File)) {
        throw new Error("写真を選択してください。");
    }

    if (!file.type.startsWith("image/")) {
        throw new Error("画像ファイルを選択してください。");
    }

    if (file.size > 10 * 1024 * 1024) {
        throw new Error("写真は10MB以下にしてください。");
    }

    const values = [
        latitude,
        longitude,
        designatedLatitude,
        designatedLongitude
    ];

    if (!values.every(Number.isFinite)) {
        throw new Error("位置情報が正しく取得できていません。");
    }

    if (!placeName) {
        throw new Error("設置場所が特定できていません。");
    }

    const extensionByType = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp"
    };

    const extension = extensionByType[file.type];

    if (!extension) {
        throw new Error("JPEG、PNG、WebP形式の写真を使用してください。");
    }

    const storage = getStorage(firebaseApp);

    const storagePath =
        `garbage-places/${user.uid}/` +
        `${Date.now()}_${crypto.randomUUID()}.${extension}`;

    const imageRef = ref(storage, storagePath);

    // 先にFirebase Storageへ写真を保存
    const uploadResult = await uploadBytes(
        imageRef,
        file,
        {
            contentType: file.type
        }
    );

    const photoUrl = await getDownloadURL(uploadResult.ref);

    try {
        // 写真URLと設置場所情報をData Connectへ保存
        const result = await createGarbagePlace(
            dataConnect,
            {
                photoUrl,
                latitude,
                longitude,
                placeName,
                designatedLatitude,
                designatedLongitude,
                note: note || null
            }
        );

        const reportId =
            result.data?.garbagePlace_insert?.garbagePlaceId;

        if (!reportId) {
            throw new Error("報告データの保存結果を確認できませんでした。");
        }

        return {
            reportId,
            photoUrl
        };

    } catch (error) {
        // DB保存に失敗した場合、アップロード済み写真を削除
        try {
            await deleteObject(imageRef);
        } catch (deleteError) {
            console.error("アップロード写真の削除に失敗:", deleteError);
        }

        throw error;
    }
}
