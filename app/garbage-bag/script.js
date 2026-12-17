import {
    initializeMapAuth,
    submitGarbagePlaceReport
} from "../database.js";

const photoInput = document.getElementById("photo-input");
const preview = document.getElementById("preview");
const photoStatus = document.getElementById("photo-status");
const gpsButton = document.getElementById("gps-button");
const gpsStatus = document.getElementById("gps-status");
const placeStatus = document.getElementById("place-status");
const instructions = document.getElementById("place-instructions");
const submitButton = document.getElementById("submit-button");
const resultStatus = document.getElementById("result-status");
const noteInput = document.getElementById("note");

const MAX_DISTANCE_METERS = 100;
const MAX_GPS_ACCURACY_METERS = 50;

let selectedFile = null;
let currentPosition = null;
let nearestPlace = null;
let geoJsonFeatures = [];
let isSubmitting = false;
let isSubmitted = false;


// ==========================================
// 認証状態の確認
// ==========================================

async function initializePage() {
    try {
        const userInfo = await initializeMapAuth();

        if (!userInfo) {
            window.location.href = "/camera/camera.html?returnTo=map";
            return;
        }

        await loadDesignatedPlaces();

    } catch (error) {
        console.error(error);
        resultStatus.textContent =
            "ログイン状態または初期化を確認できませんでした。\n" +
            (error.message || "");
    }
}


// ==========================================
// GeoJSON読み込み
// ==========================================

async function loadDesignatedPlaces() {
    const response = await fetch("/app/Untitled.firebase-storage.geojson");

    if (!response.ok) {
        throw new Error("指定設置場所のデータを読み込めませんでした。");
    }

    const geoJson = await response.json();

    geoJsonFeatures = (geoJson.features || []).filter(feature =>
        feature.geometry?.type === "Point" &&
        Array.isArray(feature.geometry.coordinates) &&
        feature.properties?.name
    );

    if (geoJsonFeatures.length === 0) {
        throw new Error("指定設置場所が登録されていません。");
    }

    placeStatus.textContent =
        `${geoJsonFeatures.length}か所の指定設置場所を読み込みました。\n` +
        "現在地を取得してください。";
}


// ==========================================
// 距離計算（Haversine）
// ==========================================

function calculateDistance(lat1, lon1, lat2, lon2) {
    const earthRadius = 6371000;
    const toRadians = degrees => degrees * Math.PI / 180;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return earthRadius * 2 *
        Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}


// ==========================================
// 最寄りの指定設置場所を検索
// ==========================================

function findNearestPlace(latitude, longitude) {
    let nearest = null;

    for (const feature of geoJsonFeatures) {
        const [designatedLongitude, designatedLatitude] =
            feature.geometry.coordinates;

        const distance = calculateDistance(
            latitude,
            longitude,
            designatedLatitude,
            designatedLongitude
        );

        if (!nearest || distance < nearest.distance) {
            nearest = {
                name: feature.properties.name,
                description: feature.properties.description?.value || "",
                latitude: designatedLatitude,
                longitude: designatedLongitude,
                distance
            };
        }
    }

    return nearest;
}


// ==========================================
// 設置場所の説明表示
// ==========================================

function showInstructions(html) {
    instructions.replaceChildren();

    if (!html) {
        instructions.textContent = "設置場所の詳しい説明はありません。";
        instructions.style.display = "block";
        return;
    }

    const parser = new DOMParser();
    const parsed = parser.parseFromString(html, "text/html");
    const text = parsed.body.textContent.trim();

    if (text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        instructions.appendChild(paragraph);
    }

    const originalImages = parsed.querySelectorAll("img[src]");
    let displayedImageCount = 0;

    for (const originalImage of originalImages) {
        try {
            const imageUrl = new URL(
                originalImage.getAttribute("src"),
                location.href
            );

            if (imageUrl.protocol !== "https:") {
                continue;
            }

            const image = document.createElement("img");
            image.src = imageUrl.href;
            image.alt = "設置場所の案内画像";
            image.loading = "lazy";

            image.addEventListener("error", () => {
                const message = document.createElement("p");
                message.textContent =
                    "この設置場所の案内画像を表示できませんでした。";
                image.replaceWith(message);
            }, { once: true });

            instructions.appendChild(image);
            displayedImageCount++;

        } catch {
            // 不正な画像URLは表示しない
        }
    }

    if (displayedImageCount === 0) {
        const message = document.createElement("p");
        message.textContent =
            originalImages.length > 0
                ? "設置場所の案内画像を読み込めるURLがありません。"
                : "この設置場所には案内画像が登録されていません。";

        instructions.appendChild(message);
    }

    instructions.style.display = "block";
}

function updateSubmitState() {
    const canSubmit =
        selectedFile !== null &&
        currentPosition !== null &&
        nearestPlace !== null &&
        nearestPlace.distance <= MAX_DISTANCE_METERS &&
        currentPosition.accuracy <= MAX_GPS_ACCURACY_METERS &&
        !isSubmitting &&
        !isSubmitted;

    submitButton.disabled = !canSubmit;
}


// ==========================================
// 写真選択
// ==========================================

photoInput.addEventListener("change", () => {
    const file = photoInput.files?.[0];

    selectedFile = null;

    if (!file) {
        photoStatus.textContent = "写真は選択されていません。";
        preview.style.display = "none";
        updateSubmitState();
        return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        photoStatus.textContent = "JPEG、PNG、WebP形式の写真を選択してください。";
        photoInput.value = "";
        preview.style.display = "none";
        updateSubmitState();
        return;
    }

    if (file.size >= 10 * 1024 * 1024) {
        photoStatus.textContent = "\u5199\u771f\u306f10MB\u672a\u6e80\u306b\u3057\u3066\u304f\u3060\u3055\u3044\u3002";
        photoInput.value = "";
        preview.style.display = "none";
        updateSubmitState();
        return;
    }

    selectedFile = file;

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";

    photoStatus.textContent =
        `${file.name}\n${(file.size / 1024 / 1024).toFixed(2)}MB`;

    updateSubmitState();
});


// ==========================================
// GPS取得
// ==========================================

gpsButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
        gpsStatus.textContent = "この端末では位置情報を利用できません。";
        return;
    }

    gpsButton.disabled = true;
    gpsStatus.textContent = "現在地を取得しています...";

    navigator.geolocation.getCurrentPosition(
        position => {
            currentPosition = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy
            };

            nearestPlace = findNearestPlace(
                currentPosition.latitude,
                currentPosition.longitude
            );

            gpsStatus.textContent =
                `緯度：${currentPosition.latitude.toFixed(6)}\n` +
                `経度：${currentPosition.longitude.toFixed(6)}\n` +
                `GPS精度：約${Math.round(currentPosition.accuracy)}m`;

            if (!nearestPlace) {
                placeStatus.textContent = "最寄りの設置場所を特定できませんでした。";
                gpsButton.disabled = false;
                updateSubmitState();
                return;
            }

            const distance = Math.round(nearestPlace.distance);

            placeStatus.textContent =
                `設置場所：${nearestPlace.name}\n` +
                `指定地点からの距離：約${distance}m\n` +
                `投稿可能距離：${MAX_DISTANCE_METERS}m以内`;

            showInstructions(nearestPlace.description);

            if (nearestPlace.distance > MAX_DISTANCE_METERS) {
                placeStatus.textContent +=
                    "\n\n指定地点から100mを超えているため投稿できません。";
                placeStatus.classList.add("warning");
            } else {
                placeStatus.classList.remove("warning");
            }

            if (currentPosition.accuracy > MAX_GPS_ACCURACY_METERS) {
                gpsStatus.textContent +=
                    "\nGPS精度が低いため、精度50m以内で再取得してください。";
                gpsStatus.classList.add("warning");
            } else {
                gpsStatus.classList.remove("warning");
            }

            gpsButton.disabled = false;
            updateSubmitState();
        },
        error => {
            currentPosition = null;
            nearestPlace = null;

            const messages = {
                1: "位置情報の利用が許可されていません。",
                2: "現在地を取得できませんでした。",
                3: "位置情報の取得がタイムアウトしました。"
            };

            gpsStatus.textContent =
                messages[error.code] || "位置情報の取得に失敗しました。";

            gpsButton.disabled = false;
            updateSubmitState();
        },
        {
            enableHighAccuracy: true,
            timeout: 20000,
            maximumAge: 0
        }
    );
});


// ==========================================
// 報告送信
// ==========================================

submitButton.addEventListener("click", async () => {
    if (isSubmitting) return;

    updateSubmitState();

    if (submitButton.disabled) {
        return;
    }

    if (
        nearestPlace.distance > MAX_DISTANCE_METERS ||
        currentPosition.accuracy > MAX_GPS_ACCURACY_METERS
    ) {
        resultStatus.textContent =
            "投稿条件を満たしていません。位置情報を確認してください。";
        return;
    }

    isSubmitting = true;
    updateSubmitState();

    resultStatus.textContent =
        "写真をアップロードし、報告を保存しています...";

    try {
        const result = await submitGarbagePlaceReport({
            file: selectedFile,
            latitude: currentPosition.latitude,
            longitude: currentPosition.longitude,
            placeName: nearestPlace.name,
            designatedLatitude: nearestPlace.latitude,
            designatedLongitude: nearestPlace.longitude,
            note: noteInput.value.trim()
        });

        resultStatus.textContent =
            "設置報告を保存しました。\n" +
            `設置場所：${nearestPlace.name}\n` +
            `報告ID：${result.reportId}`;

        isSubmitted = true;
        submitButton.textContent = "報告済み";
    } catch (error) {
        console.error("設置報告エラー:", error);

        resultStatus.textContent =
            "報告の保存に失敗しました。\n" +
            (error.message || "時間をおいて再度お試しください。");
    } finally {
        isSubmitting = false;
        updateSubmitState();
    }
});


// ==========================================
// 地図に戻る
// ==========================================

document.getElementById("back-button").addEventListener("click", () => {
    window.location.href = "/app/index.html";
});


// ==========================================
// 起動
// ==========================================

initializePage();



