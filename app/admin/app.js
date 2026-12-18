import { auth, dataConnect, functions } from "./firebase.js";
import { httpsCallable } from "firebase/functions";

import {
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import {
  listGarbagePosts,
  deleteGarbagePost,
  markGarbagePostCollected,
  markGarbagePostUncollected,
  listUsers,
  listGarbagePlacesForAdmin,
  markGarbagePlaceCollected,
  markGarbagePlaceUncollected
} from "../../src/dataconnect-generated/esm/index.esm.js";

// 管理者UID
const ADMIN_UIDS = [
  "hRlJwg9MjVcKsGm4ugvb37oxRlt2",
  "uRg1XoqhezLs4zu70SynLuBfUpD2"
];

// 管理者認証
const currentUser = await new Promise((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    unsubscribe();
    resolve(user);
  });
});

if (!currentUser || !ADMIN_UIDS.includes(currentUser.uid)) {
  alert("管理者権限がありません。");
  await signOut(auth);
  location.replace("./login.html");
  throw new Error("管理者権限がありません。");
}

// DB管理者ユーザーID
let adminDbUserId = null;

// Firebase UIDとDBユーザーIDを照合
async function getAdminDbUserId() {

  if (adminDbUserId) return adminDbUserId;

  console.log("管理者UID:", currentUser.uid);

  const result = await listUsers(dataConnect);

  console.log("ListUsers取得結果:", result);
  console.log("ListUsersのdata:", result.data);
  console.log("ListUsersのusers:", result.data?.users);

  const users = result.data?.users ?? [];

  console.log("========== 管理者照合デバッグ ==========");
  console.log("Firebase UID:", currentUser.uid);
  console.log("取得ユーザー数:", users.length);

  users.forEach((user, index) => {
    console.log(`ユーザー ${index + 1}:`, {
      userId: user.userId,
      displayName: user.displayName,
      userType: user.userType,
      firebaseUid: user.firebaseUid
    });
  });

  const admin = users.find(
    user =>
      user.firebaseUid === currentUser.uid &&
      user.userType === "admin"
  );

  console.log("照合対象ユーザー:", admin);

  if (!admin?.userId) {
    throw new Error(
      "Firebase UIDに対応するDBユーザーが見つかりません。"
    );
  }

  adminDbUserId = admin.userId;

  console.log("DB管理者ユーザーを確認:", adminDbUserId);

  return adminDbUserId;
}

// ログアウト
document
  .getElementById("logout-button")
  ?.addEventListener("click", async () => {
    if (!confirm("ログアウトしますか？")) return;

    try {
      await signOut(auth);
      location.replace("./login.html");
    } catch (error) {
      console.error("ログアウトエラー:", error);
      alert("ログアウトに失敗しました。");
    }
  });

let postMap = null;
let postMapGeoJsonLayer = null;
let coastalZoneLayer = null;

let loadedCoastalZones = null;
let heatmapZoneLayerGroup = null;
let hazardLayerGroup = null;

let postMarkerLayerGroup = null;

// ???? ??????????????????
const bunkyoRectZone = {
  id: "bunkyo",
  name: "???? ???????",
  bounds: [
    [35.3679, 139.4108],
    [35.3717, 139.4161]
  ]
};

const HAZARD_KEYWORDS = [
  "危険",
  "注射器",
  "針",
  "ガラス",
  "割れ",
  "薬品",
  "刃物",
  "バッテリー",
  "医療"
];

// 危険物投稿の判定
function isHazardousAdminPost(post) {
  if (post.danger === true) return true;

  const text = `${post.comment || ""} ${post.type || ""}`;

  return HAZARD_KEYWORDS.some(keyword => text.includes(keyword));
}

// 座標がリング内にあるか判定
function isPointInRing(lng, lat, ring) {
  let inside = false;

  for (
    let i = 0, j = ring.length - 1;
    i < ring.length;
    j = i++
  ) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];

    const intersect =
      ((yi > lat) !== (yj > lat)) &&
      (
        lng <
        ((xj - xi) * (lat - yi)) /
        ((yj - yi) || 1e-12) + xi
      );

    if (intersect) inside = !inside;
  }

  return inside;
}

// Polygon内判定（穴の部分も考慮）
function isPointInPolygonCoords(lng, lat, coords) {
  if (
    !coords ||
    !coords.length ||
    !isPointInRing(lng, lat, coords[0])
  ) {
    return false;
  }

  for (let i = 1; i < coords.length; i++) {
    if (isPointInRing(lng, lat, coords[i])) {
      return false;
    }
  }

  return true;
}

// 海岸区域内か判定
function isPointInCoastalZones(lat, lng) {
  // Include the Bunkyo campus rectangle before GeoJSON checks.
  const latitude = Number(lat);
  const longitude = Number(lng);
  const [[south, west], [north, east]] = bunkyoRectZone.bounds;

  if (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= south &&
    latitude <= north &&
    longitude >= west &&
    longitude <= east
  ) {
    return true;
  }
  if (
    !loadedCoastalZones ||
    !Array.isArray(loadedCoastalZones.features)
  ) {
    return false;
  }

  for (const feature of loadedCoastalZones.features) {
    const geometry = feature?.geometry;

    if (!geometry) continue;

    if (
      geometry.type === "Polygon" &&
      isPointInPolygonCoords(lng, lat, geometry.coordinates)
    ) {
      return true;
    }

    if (geometry.type === "MultiPolygon") {
      for (const polygon of geometry.coordinates) {
        if (isPointInPolygonCoords(lng, lat, polygon)) {
          return true;
        }
      }
    }
  }

  return false;
}

// 日時表示
function formatAdminMapDate(value) {
  if (!value) return "日時不明";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "日時不明";
  }

  return date.toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo"
  });
}

// 投稿からの経過時間
function formatAdminMapElapsed(value) {
  if (!value) return "日時不明";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "日時不明";
  }

  const minutes = Math.floor(
    Math.max(0, Date.now() - date.getTime()) / 60000
  );

  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days}日${hours % 24}時間`;
  }

  if (hours > 0) {
    return `${hours}時間${minutes % 60}分`;
  }

  return `${minutes}分`;
}

// 投稿マーカーのポップアップ
function createAdminPostPopup(post, isHazard) {
  const container = document.createElement("div");

  container.style.minWidth = "190px";
  container.style.maxWidth = "250px";
  container.style.color = "#0f172a";

  const postedAt = post.postedAt || post.date;

  const title = isHazard
    ? "⚠️ 危険物投稿"
    : "ごみ投稿";

  const dateText = post.postedAt
    ? formatAdminMapDate(post.postedAt)
    : (post.date || "日時不明");

  const elapsedText = post.postedAt
    ? formatAdminMapElapsed(post.postedAt)
    : "日時不明";

  container.innerHTML = `
    <strong style="color:${isHazard ? "#9333ea" : "#ea580c"};">
      ${title}
    </strong>

    <p style="margin:5px 0;font-size:12px;">
      投稿日時：${escapeHtml(dateText)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      経過時間：${escapeHtml(elapsedText)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      投稿者：${escapeHtml(post.age || "投稿者不明")}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      内容：${escapeHtml(post.comment || post.type || "詳細なし")}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      回収状況：${escapeHtml(post.collectionStatus || post.status || "未設定")}
    </p>

    ${
      post.photoUrl
        ? `<img
            src="${escapeHtml(post.photoUrl)}"
            alt="投稿写真"
            style="display:block;max-width:210px;max-height:140px;margin-top:8px;border-radius:6px;object-fit:cover;"
          >`
        : ""
    }
  `;

  return container;
}

// 投稿データから地図を描画
function renderAdminPostMap() {
  if (
    !postMap ||
    !heatmapZoneLayerGroup ||
    !hazardLayerGroup ||
    !postMarkerLayerGroup
  ) {
    return;
  }

  heatmapZoneLayerGroup.clearLayers();
  hazardLayerGroup.clearLayers();
  postMarkerLayerGroup.clearLayers();

  // 海岸区域データの読み込み前は投稿の描画を待つ
  if (!loadedCoastalZones) return;

  const validPosts = reports.filter(post => {
    const lat = Number(post.latitude);
    const lng = Number(post.longitude);

    return (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    );
  });

  // 未回収かつ海岸区域内の投稿
  const activePosts = validPosts.filter(post => {
    const status = post.collectionStatus || post.status;

    return (
      status !== "回収済み" &&
      isPointInCoastalZones(
        Number(post.latitude),
        Number(post.longitude)
      )
    );
  });

  // 約200m単位で投稿を集計
  const clusters = new Map();

  const CELL_LAT = 0.0018;
  const CELL_LNG = 0.0022;

  activePosts.forEach(post => {
    const lat = Number(post.latitude);
    const lng = Number(post.longitude);

    const gx = Math.floor(lng / CELL_LNG);
    const gy = Math.floor(lat / CELL_LAT);
    const key = `${gx}_${gy}`;

    if (!clusters.has(key)) {
      clusters.set(key, {
        count: 0,
        sumLat: 0,
        sumLng: 0
      });
    }

    const cluster = clusters.get(key);

    cluster.count++;
    cluster.sumLat += lat;
    cluster.sumLng += lng;
  });

  // 清掃推奨エリア
  let areaIndex = 1;

  clusters.forEach(cluster => {
    const count = cluster.count;

    const centerLat = cluster.sumLat / count;
    const centerLng = cluster.sumLng / count;

    const isHigh = count >= 3;

    const fillColor = isHigh ? "#ef4444" : "#facc15";
    const strokeColor = isHigh ? "#dc2626" : "#eab308";

    const statusLabel = isHigh
      ? "優先清掃エリア（ごみ多め）"
      : "清掃推奨エリア（ごみ少なめ）";

    L.circle([centerLat, centerLng], {
      radius: 160,
      color: strokeColor,
      fillColor,
      fillOpacity: isHigh ? 0.60 : 0.55,
      weight: 2
    })
      .bindPopup(`
        <strong>推奨清掃ゾーン #${areaIndex++}</strong><br>
        未回収ごみ：${count}件<br>
        ${statusLabel}
      `)
      .addTo(heatmapZoneLayerGroup);
  });

  // 危険物投稿
  activePosts
    .filter(isHazardousAdminPost)
    .forEach(post => {
      const lat = Number(post.latitude);
      const lng = Number(post.longitude);

      L.circle([lat, lng], {
        radius: 85,
        color: "#9333ea",
        fillColor: "#a855f7",
        fillOpacity: 0.65,
        weight: 2
      })
        .bindPopup(`
          <strong style="color:#9333ea;">
            ⚠️ 危険物要注意区域
          </strong><br>
          ${escapeHtml(post.comment || "危険物報告あり")}
        `)
        .addTo(hazardLayerGroup);

      const dangerIcon = L.divIcon({
        className: "",
        html: `
          <div style="
            width:36px;
            height:36px;
            background:#ef4444;
            color:white;
            border:2px solid white;
            border-radius:50%;
            display:flex;
            align-items:center;
            justify-content:center;
            box-shadow:0 2px 6px rgba(0,0,0,.3);
            font-size:18px;
          ">⚠️</div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      L.marker([lat, lng], {
        icon: dangerIcon,
        zIndexOffset: 1000
      })
        .bindPopup(createAdminPostPopup(post, true))
        .addTo(postMarkerLayerGroup);
    });

  // 通常のごみ投稿マーカー
  const normalGarbageIcon = L.divIcon({
    className: "",
    html: `
      <div style="
        width:34px;
        height:34px;
        background:#ffffff;
        border:3px solid #f97316;
        border-radius:50%;
        display:flex;
        align-items:center;
        justify-content:center;
        box-shadow:0 2px 6px rgba(0,0,0,.25);
        font-size:18px;
      ">🗑️</div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -17]
  });

  activePosts.forEach(post => {
    // 未回収の危険物は警告マーカーで表示済み
    if (isHazardousAdminPost(post)) {
      return;
    }

    L.marker(
      [Number(post.latitude), Number(post.longitude)],
      { icon: normalGarbageIcon }
    )
      .bindPopup(createAdminPostPopup(post, false))
      .addTo(postMarkerLayerGroup);
  });

  const statusElement = document.getElementById("post-map-status");

  if (statusElement) {
    statusElement.textContent =
      `地図表示中：海岸区域・未回収投稿 ${activePosts.length}件・` +
      `清掃推奨エリア ${clusters.size}か所`;
  }
}

// 管理者地図の初期化
function initPostMap() {
  const mapElement = document.getElementById("post-map");
  const statusElement = document.getElementById("post-map-status");

  if (!mapElement || !window.L) {
    if (statusElement) {
      statusElement.textContent =
        "地図ライブラリを読み込めませんでした。";
    }
    return;
  }

  if (postMap) {
    postMap.invalidateSize();
    renderAdminPostMap();
    return;
  }

  postMap = L.map("post-map", {
    zoomControl: false
  }).setView([35.3168, 139.3985], 14);

  L.control.zoom({
    position: "bottomright"
  }).addTo(postMap);

  L.tileLayer(
    "https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg",
    {
      minZoom: 10,
      maxZoom: 20,
      maxNativeZoom: 18,
      attribution: "地理院タイル"
    }
  ).addTo(postMap);

  // 描画レイヤー
  heatmapZoneLayerGroup = L.layerGroup().addTo(postMap);
  hazardLayerGroup = L.layerGroup().addTo(postMap);
  
postMarkerLayerGroup = L.layerGroup().addTo(postMap);

// ????????????????????
L.rectangle(bunkyoRectZone.bounds, {
  color: "#06b6d4",
  fillColor: "#0891b2",
  fillOpacity: 0.25,
  weight: 2
}).bindPopup(
  '<strong>???? ???????</strong><br>??????????'
).addTo(postMap);

  // 最新の海岸区域GeoJSON
  fetch("./coastal_zones.geojson?v=2")
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.json();
    })
    .then(data => {
      if (
        data.type !== "FeatureCollection" ||
        !Array.isArray(data.features)
      ) {
        throw new Error("海岸区域GeoJSONの形式が不正です。");
      }

      loadedCoastalZones = data;

      coastalZoneLayer = L.geoJSON(data, {
        style: () => ({
          color: "#0891b2",
          weight: 1,
          fillColor: "#06b6d4",
          fillOpacity: 0.25
        })
      }).addTo(postMap);

      console.log(
        "[管理者地図] 海岸区域読み込み完了:",
        data.features.length
      );

      renderAdminPostMap();
      if (cleaningMap) renderCleaningMap();
    })
    .catch(error => {
      console.error(
        "[管理者地図] 海岸区域GeoJSON読み込みエラー:",
        error
      );

      if (statusElement) {
        statusElement.textContent =
          "海岸区域データを読み込めませんでした。";
      }
    });

  // ごみ置き場GeoJSON
  fetch("../Untitled.geojson")
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.json();
    })
    .then(data => {
      if (
        !data ||
        data.type !== "FeatureCollection" ||
        !Array.isArray(data.features)
      ) {
        throw new Error("ごみ置き場GeoJSONの形式が不正です。");
      }

      const trashIcon = L.divIcon({
        className: "",
        html: `
          <div style="
            width:32px;
            height:32px;
            background:#059669;
            color:white;
            border:2px solid white;
            border-radius:50%;
            display:flex;
            align-items:center;
            justify-content:center;
            box-shadow:0 2px 5px rgba(0,0,0,.3);
            font-size:16px;
          ">🗑️</div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      postMapGeoJsonLayer = L.geoJSON(data, {
        pointToLayer: (feature, latlng) => {
          return L.marker(latlng, {
            icon: trashIcon
          });
        },

        onEachFeature: (feature, layer) => {
          const props = feature.properties || {};

          const name = escapeHtml(
            props.name ||
            props.名称 ||
            props.title ||
            "ごみ置き場"
          );

          const rawDescription = props.description;

          const description =
            rawDescription && typeof rawDescription === "object"
              ? rawDescription.value || ""
              : rawDescription || "詳細情報は登録されていません。";

          layer.bindPopup(`
            <strong>${name}</strong><br>
            ${escapeHtml(description)}
          `);
        }
      }).addTo(postMap);

      console.log(
        "[管理者地図] ごみ置き場読み込み完了:",
        data.features.length
      );
    })
    .catch(error => {
      console.warn(
        "[管理者地図] ごみ置き場GeoJSON読み込みエラー:",
        error
      );
    });

  setTimeout(() => {
    if (postMap) {
      postMap.invalidateSize();
      renderAdminPostMap();
    }
  }, 300);
}

// デモ投稿
const reports = [
  {
    id: 1,
    date: "2026/10/12 09:42",
    place: "藤沢市・海岸西側",
    type: "注射器のような物",
    comment: "砂浜に落ちている。直接触れていない。",
    priority: "高",
    status: "未対応",
    danger: true,
    age: "12分前",
    icon: "⚠"
  },
  {
    id: 2,
    date: "2026/10/12 09:18",
    place: "茅ヶ崎市・中央付近",
    type: "漂着プラスチック",
    comment: "ペットボトルや包装材がまとまっている。",
    priority: "中",
    status: "未対応",
    danger: false,
    age: "36分前",
    icon: "♻"
  },
  {
    id: 3,
    date: "2026/10/12 08:55",
    place: "平塚市・東側",
    type: "ごみ袋の集積",
    comment: "指定置き場に袋が4つあります。",
    priority: "中",
    status: "対応中",
    danger: false,
    age: "59分前",
    icon: "▤"
  },
  {
    id: 4,
    date: "2026/10/12 08:31",
    place: "鎌倉市・海岸付近",
    type: "毒性生物の疑い",
    comment: "青い生物が複数打ち上がっている。",
    priority: "高",
    status: "未対応",
    danger: true,
    age: "1時間23分前",
    icon: "⚠"
  },
  {
    id: 5,
    date: "2026/10/11 16:20",
    place: "逗子市・海岸中央",
    type: "流木・大型ごみ",
    comment: "人力での回収が難しそうです。",
    priority: "中",
    status: "未対応",
    danger: false,
    age: "昨日",
    icon: "🪵"
  },
  {
    id: 6,
    date: "2026/10/11 14:05",
    place: "大磯町・西側",
    type: "空き缶・包装材",
    comment: "少量の散乱ごみです。",
    priority: "低",
    status: "回収済み",
    danger: false,
    age: "昨日",
    icon: "♻"
  }
];

let bags = [];
let bagsLoadState = "loading";
let selectedBagGroupKey = null;
let bagsBulkCollecting = false;

let notices = [
  {
    title: "危険な漂着生物に注意",
    category: "安全情報",
    body: "海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。",
    date: "2026/10/12"
  },
  {
    title: "週末のビーチクリーン参加者募集",
    category: "ボランティア募集",
    body: "週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。",
    date: "2026/10/10"
  }
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const statusClass = s =>
  s === "回収済み"
    ? "done"
    : s === "対応中"
      ? "progress"
      : "unresolved";

const priorityClass = p =>
  p === "高" ? "high" : p === "中" ? "medium" : "low";

function statusPill(s) {
  return `<span class="status-pill ${statusClass(s)}">${escapeHtml(s)}</span>`;
}

function priorityPill(p) {
  return `<span class="priority-pill ${priorityClass(p)}">優先度 ${escapeHtml(p)}</span>`;
}

function showToast(message) {
  const t = $("#toast");
  if (!t) return;

  t.textContent = message;
  t.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    t.classList.remove("show");
  }, 2400);
}

function updateStats() {
  $("#stat-open").textContent =
    reports.filter(r => r.status !== "回収済み").length;

  $("#stat-danger").textContent =
    reports.filter(r => r.danger && r.status !== "回収済み").length;

  $("#stat-bags").textContent =
    bags.filter(b => b.status === "未回収").length;

  $("#stat-today").textContent =
    reports.filter(r => Boolean(r.dbPostId) && getExportDateKey(r.postedAt) === getExportDateKey(new Date())).length;

  $("#nav-report-count").textContent =
    reports.filter(r => r.status === "未対応").length;
}

// 投稿一覧

// ==========================================
// 投稿一括削除の選択状態
// ==========================================
const selectedPostIds = new Set();
let bulkDeletingPosts = false;

function updatePostSelectionUI() {
  const count = document.querySelector("#selected-post-count");
  const deleteButton = document.querySelector("#bulk-delete-posts");

  if (!count || !deleteButton) return;

  const validIds = new Set(
    reports.filter(r => r.dbPostId).map(r => String(r.dbPostId))
  );

  for (const id of selectedPostIds) {
    if (!validIds.has(id)) selectedPostIds.delete(id);
  }

  count.textContent = `${selectedPostIds.size}件選択中`;
  deleteButton.disabled =
    bulkDeletingPosts || selectedPostIds.size === 0;
}
function reportRow(r, compact = false) {
  let collectionButton = "";

  if (r.dbPostId) {
    collectionButton = r.collectionStatus === "回収済み"
      ? `<button class="mini-btn" data-uncollect-post="${r.id}">未回収に戻す</button>`
      : `<button class="mini-btn" data-collect-post="${r.id}">回収済みにする</button>`;
  }

  return `
    <tr>
      <td>
        ${!compact && r.dbPostId ? `<input type="checkbox" data-select-post="${escapeHtml(r.dbPostId)}" ${selectedPostIds.has(String(r.dbPostId)) ? "checked" : ""} aria-label="投稿を選択">` : ""}
        ${escapeHtml(r.date)}
      </td>
      <td>
        <span class="table-place">${escapeHtml(r.place)}</span>
        <span class="table-sub">${r.dbPostId ? "実際の投稿" : "デモ位置情報"}</span>
      </td>
      <td>
        <span class="table-tag">${escapeHtml(r.icon)} ${escapeHtml(r.type)}</span>
      </td>
      <td>${priorityPill(r.priority)}</td>
      <td>${statusPill(r.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${r.id}">詳細・対応</button>
        ${collectionButton}
        ${r.dbPostId ? `<button class="mini-btn" data-delete-post="${r.id}">削除</button>` : ""}
      </td>
    </tr>
  `;
}

function renderRecent() {
  $("#recent-table").innerHTML =
    reports.slice(0, 4).map(r => reportRow(r, true)).join("");
}

function renderReports() {
  const q = $("#report-search").value.toLowerCase();
  const st = $("#status-filter").value;
  const pr = $("#priority-filter").value;

  const rows = reports.filter(r =>
    (`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(q)) &&
    (st === "all" || r.status === st) &&
    (pr === "all" || r.priority === pr)
  );

  $("#reports-table").innerHTML = rows.length
    ? rows.map(r => reportRow(r)).join("")
    : `<tr><td colspan="6">該当する投稿はありません。</td></tr>`;
}

function renderPriority() {
  const items = reports
    .filter(r => r.status !== "回収済み")
    .sort((a, b) =>
      ({ 高: 0, 中: 1, 低: 2 }[a.priority] -
       { 高: 0, 中: 1, 低: 2 }[b.priority])
    )
    .slice(0, 3);

  $("#priority-list").innerHTML = items.map(r => `
    <div class="priority-item">
      <div class="priority-symbol ${r.danger ? "danger" : "warn"}">
        ${r.danger ? "!" : "●"}
      </div>
      <div class="priority-text">
        <strong>${escapeHtml(r.type)}</strong>
        <small>${escapeHtml(r.place)} ・ ${escapeHtml(r.age)}</small>
      </div>
      ${priorityPill(r.priority)}
    </div>
  `).join("");
}

function renderDanger() {
  const items = reports.filter(
    r => r.danger && r.status !== "回収済み"
  );

  $("#danger-cards").innerHTML = items.length
    ? items.map(r => `
      <article class="danger-card">
        <div class="danger-card-top">
          ${priorityPill(r.priority)}
          <span class="table-sub">${escapeHtml(r.date)}</span>
        </div>
        <h3>⚠ ${escapeHtml(r.type)}</h3>
        <p>${escapeHtml(r.comment)}</p>
        <div class="danger-meta">
          場所：${escapeHtml(r.place)} / AI判定：危険物の疑い
        </div>
        <div class="danger-actions">
          <button class="primary" data-detail="${r.id}">
            投稿詳細を確認
          </button>
        </div>
      </article>
    `).join("")
    : `<div class="panel">現在、未対応の危険物投稿はありません。</div>`;
}

function renderBags() {
  const groupsEl = $("#bags-groups");
  const detailEl = $("#bags-detail");
  const tbody = $("#bags-table");

  if (!bags.length) {
    const message = bagsLoadState === "loading"
      ? "ごみ袋報告を読み込んでいます。"
      : bagsLoadState === "error"
        ? "ごみ袋報告を読み込めませんでした。"
        : "ごみ袋の設置報告はありません。";

    groupsEl.innerHTML = `<div class="panel">${message}</div>`;
    detailEl.classList.add("hidden");
    groupsEl.classList.remove("hidden");
    selectedBagGroupKey = null;
    return;
  }

  // 指定置き場の座標が同じ投稿をまとめる
  const grouped = new Map();

  bags.forEach(b => {
    if (!grouped.has(b.groupKey)) {
      grouped.set(b.groupKey, []);
    }
    grouped.get(b.groupKey).push(b);
  });

  const selectedGroup = selectedBagGroupKey
    ? grouped.get(selectedBagGroupKey)
    : null;

  // 置き場一覧
  if (!selectedGroup) {
    selectedBagGroupKey = null;
    detailEl.classList.add("hidden");
    groupsEl.classList.remove("hidden");

    groupsEl.innerHTML = Array.from(grouped.entries()).map(([key, items]) => {
      const latest = items[0];
      const uncollected = items.filter(b => b.status !== "回収済み").length;
      const collected = items.length - uncollected;

      return `
        <article class="bag-place-card">
          <div class="bag-place-card-main">
            <div class="bag-place-card-title">${escapeHtml(latest.place)}</div>
            <div class="bag-place-card-date">最新の報告：${escapeHtml(latest.date)}</div>
          </div>
          <div class="bag-place-card-info">
            <span class="bag-place-count">${items.length}件</span>
            <span class="bag-place-uncollected">未回収 ${uncollected}件</span>
            <span class="bag-place-collected">回収済み ${collected}件</span>
          </div>
          <div class="bag-place-card-actions">
            <button type="button"
              class="bag-place-card-open"
              data-bag-group="${escapeHtml(key)}">
              詳細を見る →
            </button>
            <button type="button"
              class="bag-place-card-collect"
              data-bag-group-collect="${escapeHtml(key)}"
              ${uncollected === 0 ? "disabled" : ""}>
              ${uncollected === 0 ? "すべて回収済み" : `未回収 ${uncollected}件をまとめて回収`}
            </button>
          </div>
        </article>
      `;
    }).join("");

    return;
  }

  // 選択した置き場の投稿詳細
  groupsEl.classList.add("hidden");
  detailEl.classList.remove("hidden");

  $("#bags-detail-title").textContent = selectedGroup[0].place;
  $("#bags-detail-count").textContent =
    `${selectedGroup.length}件の設置報告`;

  tbody.innerHTML = selectedGroup.map(b => `
    <tr>
      <td>${escapeHtml(b.date)}</td>
      <td><span class="table-place">${escapeHtml(b.place)}</span></td>
      <td>
        <a href="${escapeHtml(b.photoUrl)}" target="_blank" rel="noopener noreferrer">
          <img
            src="${escapeHtml(b.photoUrl)}"
            alt="ごみ袋設置報告の写真"
            loading="lazy"
            style="width:88px;height:66px;object-fit:cover;border-radius:6px;"
          >
        </a>
        ${b.note ? `<div class="table-sub">${escapeHtml(b.note)}</div>` : ""}
      </td>
      <td>${escapeHtml(b.reporter)}</td>
      <td>${statusPill(b.status === "回収済み" ? "回収済み" : "未回収")}</td>
      <td>
        <button
          class="mini-btn"
          data-bag="${escapeHtml(b.garbagePlaceId)}"
          data-next="${b.status === "回収済み" ? "未回収" : "回収済み"}"
        >${b.status === "回収済み" ? "未回収に戻す" : "回収済みにする"}</button>
      </td>
    </tr>
  `).join("");
}
// Data Connectからごみ袋設置報告を取得
async function loadRealGarbagePlaces(showMessage = false) {
  bagsLoadState = "loading";
  renderBags();

  try {
    const result = await listGarbagePlacesForAdmin(dataConnect);
    const places = result.data?.garbagePlaces;

    if (!Array.isArray(places)) {
      throw new Error("Invalid garbage place data");
    }

    bags = places.map(p => ({
      garbagePlaceId: p.garbagePlaceId,
      groupKey: `${Number(p.designatedLatitude).toFixed(6)},${Number(p.designatedLongitude).toFixed(6)}`,
      date: formatDate(p.placeAt),
      place:
        p.placeName ||
        p.address ||
        `指定置き場 (${Number(p.designatedLatitude).toFixed(5)}, ${Number(p.designatedLongitude).toFixed(5)})`,
      photoUrl: p.photoUrl,
      note: p.note || "",
      reporter: p.placer?.displayName || "投稿者不明",
      status: p.collectionStatus,
      placeAtRaw: p.placeAt
    })).sort((a, b) =>
      new Date(b.placeAtRaw).getTime() - new Date(a.placeAtRaw).getTime()
    );

    bagsLoadState = "ready";
    renderBags();
    updateStats();

    console.log("[Data Connect] ごみ袋報告取得件数:", bags.length);

    if (showMessage) {
      showToast(`ごみ袋報告を ${bags.length} 件読み込みました。`);
    }
  } catch (error) {
    bagsLoadState = "error";
    bags = [];
    renderBags();
    updateStats();

    console.error("[Data Connect] ごみ袋報告取得エラー:", error);

    if (showMessage) {
      showToast("ごみ袋報告を読み込めませんでした。");
    }
  }
}

// ごみ袋報告の回収状態をDBに保存
async function changeGarbagePlaceStatus(garbagePlaceId, nextStatus) {
  if (!currentUser || !ADMIN_UIDS.includes(currentUser.uid)) {
    showToast("管理者権限がありません。");
    return;
  }

  const collected = nextStatus === "回収済み";

  if (!collected && nextStatus !== "未回収") return;

  if (!confirm(
    collected
      ? "このごみ袋報告を回収済みにしますか？"
      : "このごみ袋報告を未回収に戻しますか？"
  )) return;

  try {
    if (collected) {
      await markGarbagePlaceCollected(dataConnect, { garbagePlaceId });
    } else {
      await markGarbagePlaceUncollected(dataConnect, { garbagePlaceId });
    }

    await loadRealGarbagePlaces(false);

    showToast(
      collected
        ? "ごみ袋報告を回収済みに更新しました。"
        : "ごみ袋報告を未回収に戻しました。"
    );
  } catch (error) {
    console.error("[Data Connect] ごみ袋回収状態更新エラー:", error);
    showToast("ごみ袋の回収状態を更新できませんでした。");
  }
}
async function collectGarbagePlaceGroup(groupKey) {
  if (!currentUser || !ADMIN_UIDS.includes(currentUser.uid)) {
    showToast("管理者権限がありません。");
    return;
  }

  if (bagsBulkCollecting) return;

  const targets = bags.filter(
    b => b.groupKey === groupKey && b.status !== "回収済み"
  );

  if (targets.length === 0) {
    showToast("この置き場に未回収のごみ袋報告はありません。");
    return;
  }

  if (!confirm(`この置き場の未回収 ${targets.length}件をまとめて回収済みにしますか？`)) {
    return;
  }

  bagsBulkCollecting = true;
  renderBags();

  let successCount = 0;
  let failureCount = 0;

  try {
    for (const item of targets) {
      try {
        await markGarbagePlaceCollected(dataConnect, {
          garbagePlaceId: item.garbagePlaceId
        });
        successCount++;
      } catch (error) {
        console.error("[Data Connect] ごみ袋一括回収エラー:", item.garbagePlaceId, error);
        failureCount++;
      }
    }

    await loadRealGarbagePlaces(false);

    if (failureCount === 0) {
      showToast(`${successCount}件のごみ袋報告を回収済みにしました。`);
    } else {
      showToast(`${successCount}件を回収済みにしました。${failureCount}件は更新できませんでした。`);
    }
  } catch (error) {
    console.error("[Data Connect] ごみ袋一括回収処理エラー:", error);
    showToast("ごみ袋の回収状態を更新できませんでした。");
  } finally {
    bagsBulkCollecting = false;
    renderBags();
  }
}
function renderNotices() {
  $("#notice-list").innerHTML = notices.map(n => `
    <article class="notice-item">
      <small>${escapeHtml(n.date)}</small>
      <div>
        <span class="category-label">${escapeHtml(n.category)}</span>
      </div>
      <strong>${escapeHtml(n.title)}</strong>
      <p>${escapeHtml(n.body)}</p>
    </article>
  `).join("");
}

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// 投稿日時
function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo"
  });
}

// 投稿詳細
async function loadAIResultImage(postId) {
  const status = $("#ai-image-status");
  const image = $("#ai-result-image");

  if (!status || !image) return;

  try {
    const getGarbageImage = httpsCallable(
      functions,
      "getGarbageImage"
    );

    const response = await getGarbageImage({
      postId: String(postId).replace(/-/g, ""),
      imageType: "result"
    });

    console.log("AI判定画像の取得結果:", {
      fields: Object.keys(response.data || {})
    });

    if (!status.isConnected || !image.isConnected) return;

    const imageUrl = response.data?.imageUrl;

    if (!imageUrl) {
      status.textContent = "AI判定画像がありません";
      return;
    }

    image.onload = () => {
      image.style.display = "block";
      status.textContent = "AI判定結果";
    };

    image.onerror = () => {
      image.style.display = "none";
      status.textContent = "AI判定画像を表示できませんでした";
    };

    image.src = imageUrl;

  } catch (error) {
    console.error("AI判定画像取得エラー:", error);

    if (status.isConnected) {
      status.textContent =
        error.code === "functions/not-found"
          ? "AI判定画像が保存されていません"
          : "AI判定画像を取得できませんでした";
    }
  }
}

function openDetail(id) {
  const r = reports.find(x => x.id === Number(id));
  if (!r) return;

  let collectionInformation = "";

  if (r.dbPostId) {
    collectionInformation = `
      <dt>回収者</dt>
      <dd>${escapeHtml(r.collectorName || "未回収")}</dd>
      <dt>回収日時</dt>
      <dd>${escapeHtml(r.collectedAt || "未回収")}</dd>
    `;
  }

  let actions = "";

  if (r.dbPostId) {
    actions = r.collectionStatus === "回収済み"
      ? `<button class="outline" data-uncollect-post="${r.id}">未回収に戻す</button>`
      : `<button class="primary" data-collect-post="${r.id}">回収済みにする</button>`;
  } else {
    actions = `
      <button class="outline" data-status="${r.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${r.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${r.id}" data-next="回収済み">回収済みにする</button>
    `;
  }

  $("#detail-content").innerHTML = `
    <h2>投稿詳細 #${r.id}</h2>
    <div class="detail-photo">
  ${r.photoUrl
    ? `<img
        src="${escapeHtml(r.photoUrl)}"
        alt="投稿されたごみの写真"
        class="w-36 h-28 object-cover rounded border"
        loading="lazy"
      >`
    : `<div class="w-36 h-28 bg-slate-200 flex items-center justify-center rounded border text-slate-500 text-sm">
        画像なし
      </div>`
  }
</div>
        ${r.dbPostId ? `
      <div class="ai-result-section"
           style="margin:16px 0; padding:12px; border:1px solid #ddd; border-radius:8px;">

        <h3>AI判定結果画像</h3>

        <p id="ai-image-status">
          AI判定画像を読み込んでいます...
        </p>

        <img
          id="ai-result-image"
          alt="AIによるごみの検出結果"
          style="display:none; width:100%; max-width:480px; border-radius:8px;"
        >
      </div>
    ` : ""}
    <dl class="detail-fields">
      <dt>投稿日時</dt>
      <dd>${escapeHtml(r.date)}</dd>

      <dt>場所</dt>
      <dd>${escapeHtml(r.place)}</dd>

      <dt>ごみ情報</dt>
      <dd>${escapeHtml(r.type)}</dd>

      <dt>優先度</dt>
      <dd>${priorityPill(r.priority)}</dd>

      <dt>状態</dt>
      <dd>${statusPill(r.status)}</dd>

      ${collectionInformation}

      <dt>コメント</dt>
      <dd>${escapeHtml(r.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${r.danger ? "危険物の疑い（要目視確認）" : "危険物判定なし"}</dd>
    </dl>

    <div class="dialog-actions">
      ${actions}
    </div>
  `;

  $("#detail-dialog").showModal();

  if (r.dbPostId) {
    loadAIResultImage(r.dbPostId);
  }
}

function navigate(view) {
  $$(".view").forEach(el => el.classList.add("hidden"));

  const target = $(`#${view}-view`);
  if (target) target.classList.remove("hidden");

  $$(".nav-item").forEach(b =>
    b.classList.toggle("active", b.dataset.view === view)
  );

  const names = {
    dashboard: "ダッシュボード",
    reports: "ごみ投稿管理",
    danger: "危険物確認",
    bags: "ごみ袋回収管理",
    notices: "お知らせ管理",
    cleaning: "清掃計画"
  };

  $("#page-title").textContent = names[view] || "管理画面";

  if (view === "reports") renderReports();

  if (view === "dashboard" && postMap) {
    setTimeout(() => postMap.invalidateSize(), 80);
  }

  if (view === "cleaning") {
    setTimeout(() => initCleaningMap(), 80);
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// DB回収処理
async function changeCollectionStatus(report, collected) {
  if (!report?.dbPostId) {
    showToast("実際の投稿が見つかりません。");
    return;
  }

  if (!currentUser || !ADMIN_UIDS.includes(currentUser.uid)) {
    showToast("管理者権限がありません。");
    return;
  }

  const message = collected
    ? "この投稿を回収済みにしますか？"
    : "この投稿を未回収に戻しますか？";

  if (!confirm(message)) return;

  try {
    if (collected) {
      const adminUserId = await getAdminDbUserId();

      await markGarbagePostCollected(dataConnect, {
        postId: report.dbPostId,
        collectorId: adminUserId
      });

    } else {
      await markGarbagePostUncollected(dataConnect, {
        postId: report.dbPostId
      });
    }

    $("#detail-dialog").close();

    await loadRealReports(false);

    showToast(
      collected
        ? "投稿を回収済みに更新しました。"
        : "投稿を未回収に戻しました。"
    );

  } catch (error) {
    console.error("回収状態更新エラー:", error);

    showToast(
      collected
        ? "回収済みへの更新に失敗しました。"
        : "未回収への更新に失敗しました。"
    );
  }
}

// クリックイベント
document.addEventListener("click", async e => {
  const nav = e.target.closest("[data-view]");
  if (nav) navigate(nav.dataset.view);

  const go = e.target.closest("[data-goto]");
  if (go) navigate(go.dataset.goto);

  const det = e.target.closest("[data-detail]");
  if (det) openDetail(det.dataset.detail);

  // 回収済みにする
  const collectButton = e.target.closest("[data-collect-post]");

  if (collectButton) {
    const report = reports.find(
      r => r.id === Number(collectButton.dataset.collectPost)
    );

    await changeCollectionStatus(report, true);
    return;
  }

  // 未回収に戻す
  const uncollectButton = e.target.closest("[data-uncollect-post]");

  if (uncollectButton) {
    const report = reports.find(
      r => r.id === Number(uncollectButton.dataset.uncollectPost)
    );

    await changeCollectionStatus(report, false);
    return;
  }

  // 投稿削除
  const deleteButton = e.target.closest("[data-delete-post]");

  if (deleteButton) {
    const report = reports.find(
      r => r.id === Number(deleteButton.dataset.deletePost)
    );

    if (!report || !report.dbPostId) {
      showToast("削除対象の投稿が見つかりません。");
      return;
    }

    if (!confirm("この投稿を削除しますか？関連する通知も削除されます。")) {
      return;
    }

    try {
      await deleteGarbagePost(dataConnect, {
        postId: report.dbPostId
      });

      await loadRealReports(false);

      showToast("投稿を削除しました。");

    } catch (error) {
      console.error("投稿削除エラー:", error);
      showToast("投稿の削除に失敗しました。");
    }

    return;
  }

  // デモ投稿の状態変更
  const status = e.target.closest("[data-status]");

  if (status) {
    const r = reports.find(
      x => x.id === Number(status.dataset.status)
    );

    if (r && !r.dbPostId) {
      r.status = status.dataset.next;

      $("#detail-dialog").close();
      refresh();

      showToast(`投稿 #${r.id} を「${r.status}」に更新しました`);
    }

    return;
  }

  // ごみ袋置き場の一括回収
  const bagGroupCollect = e.target.closest("[data-bag-group-collect]");
  if (bagGroupCollect) {
    await collectGarbagePlaceGroup(
      bagGroupCollect.dataset.bagGroupCollect
    );
    return;
  }

  // ごみ袋置き場カードを開く
  const bagGroup = e.target.closest("[data-bag-group]");
  if (bagGroup) {
    selectedBagGroupKey = bagGroup.dataset.bagGroup;
    renderBags();
    return;
  }

  // ごみ袋詳細から置き場一覧へ戻る
  const bagsBack = e.target.closest("[data-bags-back]");
  if (bagsBack) {
    selectedBagGroupKey = null;
    renderBags();
    return;
  }

  // ごみ袋報告の回収状況変更
  const bag = e.target.closest("[data-bag]");

  if (bag) {
    await changeGarbagePlaceStatus(
      bag.dataset.bag,
      bag.dataset.next
    );
    return;
  }
});


// ==========================================
// 投稿一括選択・一括削除
// ==========================================

document.addEventListener("change", e => {
  const checkbox = e.target.closest("[data-select-post]");
  if (!checkbox) return;

  const postId = String(checkbox.dataset.selectPost);

  if (checkbox.checked) {
    selectedPostIds.add(postId);
  } else {
    selectedPostIds.delete(postId);
  }

  updatePostSelectionUI();
});

// 選択解除
document.querySelector("#clear-post-selection")
  ?.addEventListener("click", () => {
    selectedPostIds.clear();
    renderReports();
    updatePostSelectionUI();
  });

// 一括削除
document.querySelector("#bulk-delete-posts")
  ?.addEventListener("click", async () => {
    if (bulkDeletingPosts) return;

    const targets = reports.filter(
      r => r.dbPostId &&
      selectedPostIds.has(String(r.dbPostId))
    );

    if (targets.length === 0) {
      showToast("削除対象の投稿がありません。");
      return;
    }

    if (!confirm(
      `選択した${targets.length}件の投稿を削除しますか？\nこの操作は取り消せません。`
    )) return;

    bulkDeletingPosts = true;
    updatePostSelectionUI();

    let success = 0;
    let failure = 0;

    try {
      for (const report of targets) {
        try {
          await deleteGarbagePost(dataConnect, {
            postId: report.dbPostId
          });

          selectedPostIds.delete(String(report.dbPostId));
          success++;

        } catch (error) {
          console.error("一括削除エラー:", report.dbPostId, error);
          failure++;
        }
      }

      await loadRealReports(false);

      alert(
        `一括削除が終了しました。\n成功：${success}件\n失敗：${failure}件`
      );

    } catch (error) {
      console.error("一覧の再読み込みエラー:", error);

      alert(
        `一覧の更新に失敗しました。\n成功：${success}件\n失敗：${failure}件`
      );

    } finally {
      bulkDeletingPosts = false;
      updatePostSelectionUI();
    }
  });
// 検索・フィルター
$("#report-search").addEventListener("input", renderReports);
$("#status-filter").addEventListener("change", renderReports);
$("#priority-filter").addEventListener("change", renderReports);

function refresh() {
  updateStats();
  renderRecent();
  renderReports();
  renderPriority();
  renderDanger();
  renderBags();
  updateExportSummary();
}

// お知らせ
$("#notice-form").addEventListener("submit", e => {
  e.preventDefault();

  notices.unshift({
    title: $("#notice-title").value.trim(),
    category: $("#notice-category").value,
    body: $("#notice-body").value.trim(),
    date: new Date().toLocaleDateString("ja-JP")
  });

  renderNotices();
  e.target.reset();

  showToast("お知らせをデモ画面に追加しました");
});

// CSV・報告書共通処理
// 投稿データの取得状態
let reportDataState = "loading";
let reportLoadVersion = 0;

function getExportDateKey(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);

  const get = type =>
    parts.find(p => p.type === type)?.value || "";

  return `${get("year")}-${get("month")}-${get("day")}`;
}

// 出力条件の取得
function getExportConditions() {
  return {
    start: $("#export-start-date").value,
    end: $("#export-end-date").value,
    status: $("#export-status").value,
    danger: $("#export-danger").value
  };
}

// 出力対象の絞り込み
function getExportReports() {
  if (reportDataState !== "ready") return null;
  const conditions = getExportConditions();

  if (
    conditions.start &&
    conditions.end &&
    conditions.start > conditions.end
  ) {
    return null;
  }

  return reports.filter(r => {
    // デモ投稿を除外
    if (!r.dbPostId) return false;

    const date = getExportDateKey(r.postedAt);

    if ((conditions.start || conditions.end) && !date) {
      return false;
    }

    if (conditions.start && date < conditions.start) {
      return false;
    }

    if (conditions.end && date > conditions.end) {
      return false;
    }

    if (
      conditions.status === "uncollected" &&
      r.status === "回収済み"
    ) {
      return false;
    }

    if (
      conditions.status === "回収済み" &&
      r.status !== "回収済み"
    ) {
      return false;
    }

    if (conditions.danger === "danger" && !r.danger) {
      return false;
    }

    return true;
  });
}

// 出力対象件数の表示
function updateExportSummary() {
  const summary = $("#export-summary");
  const button = $("#export-btn");
  const reportButton = $("#create-report-btn");

  if (!summary || !button) return;

  if (reportDataState !== "ready") {
    summary.textContent =
      reportDataState === "loading"
        ? "投稿データを読み込んでいます..."
        : "投稿データの取得に失敗しました。画面を再読み込みしてください。";

    button.disabled = true;
    if (reportButton) reportButton.disabled = true;
    return;
  }

  const rows = getExportReports();

  if (rows === null) {
    summary.textContent =
      "開始日は終了日以前の日付を指定してください。";

    button.disabled = true;
    if (reportButton) reportButton.disabled = true;
    return;
  }

  const collected = rows.filter(
    r => r.status === "回収済み"
  ).length;

  const danger = rows.filter(r => r.danger).length;

  summary.textContent =
    `出力対象：${rows.length}件` +
    ` ／ 回収済み：${collected}件` +
    ` ／ 未回収：${rows.length - collected}件` +
    ` ／ 危険物の疑い：${danger}件`;

  button.disabled = rows.length === 0;
  if (reportButton) reportButton.disabled = rows.length === 0;
}

// CSVの数式インジェクション対策
// 報告書用の自動集計
function buildReportStatistics(rows) {
  const total = rows.length;

  const collected = rows.filter(
    r => r.status === "回収済み"
  ).length;

  const uncollected = total - collected;

  const collectionRate =
    total > 0 ? (collected / total * 100).toFixed(1) : null;

  // 危険物の対応状況
  const dangerRows = rows.filter(r => r.danger);

  const dangerCollected = dangerRows.filter(
    r => r.status === "回収済み"
  ).length;

  // ごみの種類別集計
  const typeCounts = new Map();

  // 日別集計
  const dailyCounts = new Map();

  // 回収担当者別集計
  const collectorCounts = new Map();

  rows.forEach(r => {
    const types = [
      ...new Set(
        String(r.type || "ごみ投稿")
          .split(/[、,，]/)
          .map(type => type.trim())
          .filter(Boolean)
      )
    ];

    types.forEach(type => {
      typeCounts.set(
        type,
        (typeCounts.get(type) || 0) + 1
      );
    });

    const date =
      getExportDateKey(r.postedAt) || "日時不明";

    if (!dailyCounts.has(date)) {
      dailyCounts.set(date, {
        date,
        total: 0,
        collected: 0,
        uncollected: 0
      });
    }

    const daily = dailyCounts.get(date);

    daily.total++;

    if (r.status === "回収済み") {
      daily.collected++;

      const collector =
        r.collectorName || "担当者不明";

      collectorCounts.set(
        collector,
        (collectorCounts.get(collector) || 0) + 1
      );
    } else {
      daily.uncollected++;
    }
  });

  return {
    total,
    collected,
    uncollected,
    collectionRate,

    dangerTotal: dangerRows.length,
    dangerCollected,
    dangerUncollected:
      dangerRows.length - dangerCollected,

    types: Array.from(
      typeCounts,
      ([name, count]) => ({ name, count })
    ).sort((a, b) => b.count - a.count),

    daily: Array.from(dailyCounts.values())
      .sort((a, b) => a.date.localeCompare(b.date)),

    collectors: Array.from(
      collectorCounts,
      ([name, count]) => ({ name, count })
    ).sort((a, b) => b.count - a.count)
  };
}

// 報告書の表を生成
function createReportTable(headers, rows) {
  const head = headers.map(value =>
    `<th>${escapeHtml(String(value ?? ""))}</th>`
  ).join("");

  const body = rows.length
    ? rows.map(row => `
        <tr>
          ${row.map(value =>
            `<td>${escapeHtml(String(value ?? ""))}</td>`
          ).join("")}
        </tr>
      `).join("")
    : `<tr><td colspan="${headers.length}">該当データなし</td></tr>`;

  return `
    <table>
      <thead><tr>${head}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  `;
}

// 報告書プレビュー
function openActivityReport() {
  const rows = getExportReports();

  if (rows === null || rows.length === 0) {
    showToast("報告書の出力条件を確認してください");
    return;
  }

  const stats = buildReportStatistics(rows);
  const conditions = getExportConditions();

  const period =
    `${conditions.start || "指定なし"} ～ ${conditions.end || "指定なし"}`;

  const statusText =
    conditions.status === "all"
      ? "すべて"
      : conditions.status === "uncollected"
        ? "未回収"
        : "回収済み";

  const dangerText =
    conditions.danger === "danger"
      ? "危険物の疑いあり"
      : "すべて";

  const rate = stats.collectionRate === null
    ? "算出不可"
    : `${stats.collectionRate}%`;

  const maxCount = Math.max(
    1,
    ...stats.types.map(item => item.count)
  );

  const typeChart = stats.types.map(item => `
    <div class="chart-row">
      <div class="chart-label">
        ${escapeHtml(item.name)}
      </div>
      <div class="chart-track">
        <div class="chart-bar"
          style="width:${item.count / maxCount * 100}%">
        </div>
      </div>
      <div class="chart-count">${item.count}件</div>
    </div>
  `).join("");

  const reportWindow = window.open(
    "",
    "_blank",
    "width=1000,height=850"
  );

  if (!reportWindow) {
    showToast("ポップアップを許可してください");
    return;
  }

  reportWindow.opener = null;

  const createdAt = formatDate(new Date());

  reportWindow.document.write(`
    <!DOCTYPE html>
    <html lang="ja">
    <head>
      <meta charset="UTF-8">
      <title>海岸清掃活動報告書</title>
      <style>
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 24px;
          background: #edf1f5;
          color: #263238;
          font-family: "Meiryo", sans-serif;
          font-size: 13px;
          line-height: 1.7;
        }

        .report {
          max-width: 850px;
          margin: 0 auto;
          padding: 32px;
          background: white;
          box-shadow: 0 2px 12px #0002;
        }

        h1 {
          text-align: center;
          font-size: 26px;
          margin: 0;
        }

        .organization {
          text-align: center;
          color: #555;
          margin-bottom: 24px;
        }

        h2 {
          font-size: 17px;
          border-left: 5px solid #28768a;
          padding-left: 10px;
          margin-top: 28px;
        }

        .metadata {
          padding: 12px;
          background: #f5f7fa;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .stat {
          border: 1px solid #ccd5dc;
          padding: 14px;
          text-align: center;
          break-inside: avoid;
        }

        .stat strong {
          display: block;
          font-size: 27px;
          color: #28768a;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin: 12px 0;
        }

        th, td {
          border: 1px solid #ccd5dc;
          padding: 8px 12px;
          text-align: left;
          overflow-wrap: anywhere;
        }

        th {
          background: #e7eef3;
        }

        tr {
          break-inside: avoid;
        }

        .chart-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 10px 0;
          break-inside: avoid;
        }

        .chart-label {
          width: 140px;
          overflow-wrap: anywhere;
        }

        .chart-track {
          flex: 1;
          background: #edf1f5;
          height: 18px;
        }

        .chart-bar {
          height: 18px;
          background: #28768a;
        }

        .chart-count {
          width: 65px;
          text-align: right;
        }

        .notes {
          min-height: 120px;
          border: 1px solid #ccd5dc;
          padding: 12px;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .notes:empty::before {
          content: "活動内容・特記事項を入力してください";
          color: #888;
        }

        .footnote {
          font-size: 11px;
          color: #666;
        }

        .toolbar {
          max-width: 850px;
          margin: 0 auto 16px;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }

        button {
          padding: 10px 20px;
          border: 0;
          border-radius: 5px;
          background: #28768a;
          color: white;
          cursor: pointer;
        }

        @page {
          size: A4 portrait;
          margin: 15mm;
        }

        @media print {
          body {
            padding: 0;
            background: white;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }

          .report {
            max-width: none;
            padding: 0;
            box-shadow: none;
          }

          .toolbar {
            display: none;
          }

          h2 {
            break-after: avoid;
          }

          thead {
            display: table-header-group;
          }

          .notes:empty::before {
            content: none;
          }
        }
      </style>
    </head>

    <body>
      <div class="toolbar">
        <button id="print-report">
          印刷・PDF保存
        </button>
        <button id="close-report">
          閉じる
        </button>
      </div>

      <main class="report">
        <h1>海岸清掃活動報告書</h1>

        <div class="organization">
          公益財団法人 かながわ海岸美化財団
        </div>

        <div class="metadata">
          対象期間：${escapeHtml(period)}<br>
          回収状況：${escapeHtml(statusText)}<br>
          危険物条件：${escapeHtml(dangerText)}<br>
          作成日時：${escapeHtml(createdAt)}
        </div>

        <h2>1. 投稿・回収状況</h2>

        <div class="stats">
          <div class="stat">
            総投稿件数
            <strong>${stats.total}件</strong>
          </div>

          <div class="stat">
            回収済み件数
            <strong>${stats.collected}件</strong>
          </div>

          <div class="stat">
            未回収件数
            <strong>${stats.uncollected}件</strong>
          </div>

          <div class="stat">
            対象投稿の回収率
            <strong>${rate}</strong>
          </div>
        </div>

        <h2>2. 危険物の対応状況</h2>

        ${createReportTable(
          ["項目", "件数"],
          [
            ["危険物の疑いがある投稿", stats.dangerTotal],
            ["回収済み", stats.dangerCollected],
            ["未回収", stats.dangerUncollected]
          ]
        )}

        <h2>3. ごみの種類別投稿件数</h2>

        ${typeChart || "<p>該当データなし</p>"}

        ${createReportTable(
          ["ごみの種類", "投稿件数"],
          stats.types.map(item => [
            item.name,
            item.count
          ])
        )}

        <h2>4. 日別投稿・回収状況</h2>

        ${createReportTable(
          ["投稿日", "投稿件数", "回収済み", "未回収"],
          stats.daily.map(item => [
            item.date,
            item.total,
            item.collected,
            item.uncollected
          ])
        )}

        <h2>5. 回収担当者別集計</h2>

        ${createReportTable(
          ["担当者", "回収済み件数"],
          stats.collectors.map(item => [
            item.name,
            item.count
          ])
        )}

        <h2>6. 活動概要・特記事項</h2>

        <p>
          対象投稿は${stats.total}件で、
          そのうち${stats.collected}件が回収済み、
          ${stats.uncollected}件が未回収です。
          対象投稿の回収率は${rate}です。
        </p>

        <div class="notes"
          contenteditable="true"
          role="textbox"
          aria-label="活動概要・特記事項">
        </div>

        <p class="footnote">
          ※集計期間は日本時間の投稿日を基準としています。<br>
          ※回収状況は報告書作成時点の状態です。<br>
          ※回収率は指定条件に一致する投稿を対象としています。<br>
          ※複数種類を含む投稿は種類ごとに計上しています。<br>
          ※投稿件数は実際のごみの個数・重量とは異なります。<br>
          ※AIによる危険物判定は参考情報です。
        </p>
      </main>
    </body>
    </html>
  `);

  reportWindow.document.close();

  reportWindow.document
    .getElementById("print-report")
    .addEventListener("click", () => {
      reportWindow.print();
    });

  reportWindow.document
    .getElementById("close-report")
    .addEventListener("click", () => {
      reportWindow.close();
    });
}

$("#create-report-btn").addEventListener(
  "click",
  openActivityReport
);

function escapeReportCsvCell(value) {
  let text = String(value ?? "");

  if (
    typeof value !== "number" &&
    (/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(text) ||
     /^[\t\r\n]/.test(text))
  ) {
    text = "'" + text;
  }

  return `"${text.replaceAll('"', '""')}"`;
}

// CSVファイルの保存
function downloadReportCsv(header, rows, filename) {
  const csv = [header, ...rows]
    .map(row => row.map(escapeReportCsvCell).join(","))
    .join("\r\n");

  const blob = new Blob(
    ["\ufeff" + csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = filename;

  document.body.appendChild(a);
  a.click();
  a.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// CSV出力
$("#export-btn").addEventListener("click", () => {
  const selectedReports = getExportReports();

  if (selectedReports === null) {
    showToast("期間の指定を確認してください");
    return;
  }

  if (selectedReports.length === 0) {
    showToast("出力対象の投稿がありません");
    return;
  }

  const header = [
    "投稿ID",
    "投稿日時",
    "場所",
    "緯度",
    "経度",
    "ごみ情報",
    "危険物の疑い",
    "コメント",
    "優先度",
    "回収状況",
    "回収者",
    "回収日時"
  ];

  const rows = selectedReports.map(r => [
    r.dbPostId,
    r.date,
    r.place,
    r.latitude ?? "",
    r.longitude ?? "",
    r.type,
    r.danger ? "あり" : "記録なし",
    r.comment,
    r.priority,
    r.status,
    r.collectorName || "",
    r.collectedAt || ""
  ]);

  const conditions = getExportConditions();

  const start = conditions.start || "all";
  const end = conditions.end || "all";

  downloadReportCsv(
    header,
    rows,
    `kaigan_reports_${start}_${end}.csv`
  );

  showToast(`${rows.length}件のCSVを書き出しました`);
});

// 条件変更時に件数を更新
[
  "export-start-date",
  "export-end-date",
  "export-status",
  "export-danger"
].forEach(id => {
  document.getElementById(id)
    .addEventListener("change", updateExportSummary);
});

// 初期化
$("#today-label").textContent =
  new Date().toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  });

refresh();
renderNotices();
initPostMap();

loadRealReports();
loadRealGarbagePlaces();
// Data Connectから実際の投稿を取得
async function loadRealReports(showMessage = true) {
  const loadVersion = ++reportLoadVersion;
  reportDataState = "loading";
  updateExportSummary();
  console.log("[Data Connect] 投稿取得を開始");

  try {
    const result = await listGarbagePosts(dataConnect);
    if (loadVersion !== reportLoadVersion) return;

    const posts = result.data?.garbagePosts;

    if (!Array.isArray(posts)) {
      throw new Error("Invalid report data");
    }

    console.log("[Data Connect] 取得件数:", posts.length);
    // 投稿内容や画像データのログ出力は行わない

    reports.splice(
      0,
      reports.length,
      ...posts.map((p, index) => {
        const isCollected = p.collectionStatus === "回収済み";

        return {
          id: index + 1,

          dbPostId: p.postId,

          date: formatDate(p.postedAt),

          place:
            `${Number(p.latitude).toFixed(5)}, ${Number(p.longitude).toFixed(5)}`,

          type: p.aiResult || "ごみ投稿",

          comment: p.comment || "",

          priority: p.hazardous ? "高" : "中",

          status: isCollected ? "回収済み" : "未対応",

          collectionStatus: p.collectionStatus,

          collectorName: p.collector?.displayName || (isCollected ? "管理者" : ""),

          collectedAt: formatDate(p.collectedAt),
          collectedAtRaw: p.collectedAt,
          postedAt: p.postedAt,

          danger: Boolean(p.hazardous),

          age: p.user?.displayName || "投稿者不明",

          icon: p.hazardous ? "⚠" : "🗑️",

          photoUrl: p.photoUrl,

          latitude: p.latitude,

          longitude: p.longitude
        };
      })
    );

    reportDataState = "ready";
    refreshCleaningTimelineBounds();

    refresh();
    renderAdminPostMap();
    if (cleaningMap) renderCleaningMap();

    if (showMessage) {
      showToast(`実際の投稿を ${posts.length} 件読み込みました`);
    }

  } catch (error) {
    if (loadVersion !== reportLoadVersion) return;

    reportDataState = "error";
    updateExportSummary();

    console.error("[Data Connect] 投稿取得エラー:", error);

    if (showMessage) {
      showToast("投稿データを読み込めませんでした。");
    }
  }
}

/* ===== 清掃計画タブ用：時系列スライダー＆マップ ===== */
let cleaningMap = null;
let cleaningZonesLayer = null;
let cleaningDangerLayer = null;
let cleaningMarkersLayer = null;
let cleaningPlayTimer = null;
let cleaningTimelineMin = null;
let cleaningTimelineMax = null;
let cleaningTimelineBaseMin = null;
let cleaningTimelineInitialized = false;

function toCleaningTimestamp(value) {
  if (value === null || value === undefined || value === "") return null;

  if (value instanceof Date) {
    const time = value.getTime();
    return Number.isFinite(time) ? time : null;
  }

  if (typeof value.toDate === "function") {
    const date = value.toDate();
    const time = date instanceof Date ? date.getTime() : NaN;
    return Number.isFinite(time) ? time : null;
  }

  if (typeof value === "object" && value.seconds !== undefined) {
    const time = Number(value.seconds) * 1000 +
      Number(value.nanoseconds || 0) / 1000000;
    return Number.isFinite(time) ? time : null;
  }

  if (typeof value === "number") {
    const time = value < 100000000000 ? value * 1000 : value;
    return Number.isFinite(time) ? time : null;
  }

  const time = new Date(value).getTime();
  return Number.isFinite(time) ? time : null;
}

function formatCleaningTimelineTime(value) {
  return new Date(value).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function refreshCleaningTimelineBounds() {
  const slider = document.getElementById("cleaning-time-slider");
  if (!slider) return;

  const now = Date.now();
  const timestamps = reports
    .map(post => toCleaningTimestamp(post.postedAt))
    .filter(time => time !== null);

  const uncollectedTimestamps = reports
    .filter(post =>
      post.collectionStatus !== "回収済み" &&
      toCleaningTimestamp(post.collectedAtRaw) === null
    )
    .map(post => toCleaningTimestamp(post.postedAt))
    .filter(time => time !== null);

  cleaningTimelineBaseMin = uncollectedTimestamps.length
    ? Math.min(...uncollectedTimestamps)
    : (timestamps.length ? Math.min(...timestamps) : now);

  cleaningTimelineMax = now;

  const rangeSelect = document.getElementById("cleaning-time-range");
  const range = rangeSelect ? rangeSelect.value : "all";
  const days = Number(range);

  cleaningTimelineMin = range === "all"
    ? cleaningTimelineBaseMin
    : now - days * 24 * 60 * 60 * 1000;

  const previous = Number(slider.value);
  const selected = cleaningTimelineInitialized && Number.isFinite(previous)
    ? Math.min(cleaningTimelineMax, Math.max(cleaningTimelineMin, previous))
    : cleaningTimelineMax;

  slider.min = String(cleaningTimelineMin);
  slider.max = String(cleaningTimelineMax);
  slider.step = "1";
  slider.value = String(selected);

  const startLabel = document.getElementById("cleaning-time-start-label");
  const endLabel = document.getElementById("cleaning-time-end-label");

  if (startLabel) {
    startLabel.textContent =
      range === "all" && uncollectedTimestamps.length === 0
        ? "未回収投稿なし"
        : formatCleaningTimelineTime(cleaningTimelineMin);
  }

  if (endLabel) {
    endLabel.textContent = formatCleaningTimelineTime(cleaningTimelineMax);
  }

  cleaningTimelineInitialized = true;
}

function renderCleaningMap() {
  if (!cleaningMap || !cleaningZonesLayer ||
      !cleaningDangerLayer || !cleaningMarkersLayer) return;

  cleaningZonesLayer.clearLayers();
  cleaningDangerLayer.clearLayers();
  cleaningMarkersLayer.clearLayers();

  const slider = document.getElementById("cleaning-time-slider");
  const labelEl = document.getElementById("cleaning-time-label");
  const countEl = document.getElementById("cleaning-count-label");
  const statusEl = document.getElementById("cleaning-map-status");

  if (!cleaningTimelineInitialized) {
    refreshCleaningTimelineBounds();
  }

  const selectedTime = slider
    ? Number(slider.value)
    : Date.now();

  if (labelEl) {
    labelEl.textContent = Number.isFinite(selectedTime)
      ? formatCleaningTimelineTime(selectedTime)
      : "時刻を取得できません";
  }

  if (!loadedCoastalZones) {
    if (statusEl) statusEl.textContent = "海岸区域データを読み込んでいます...";
    return;
  }

  const filtered = reports.filter(post => {
    const lat = Number(post.latitude);
    const lng = Number(post.longitude);
    const postedAt = toCleaningTimestamp(post.postedAt);
    const collectedAt = toCleaningTimestamp(post.collectedAtRaw);

    if (
      !Number.isFinite(lat) || !Number.isFinite(lng) ||
      lat < -90 || lat > 90 || lng < -180 || lng > 180 ||
      postedAt === null ||
      postedAt > selectedTime
    ) {
      return false;
    }

    if (collectedAt !== null && selectedTime >= collectedAt) {
      return false;
    }

    return isPointInCoastalZones(lat, lng);
  });

  if (countEl) {
    countEl.textContent = `選択時点の未回収投稿: ${filtered.length}件`;
  }

  // 約200m単位で清掃推奨エリアを集計
  const clusters = new Map();
  const CELL_LAT = 0.0018;
  const CELL_LNG = 0.0022;

  filtered.forEach(post => {
    const lat = Number(post.latitude);
    const lng = Number(post.longitude);
    const key = `${Math.floor(lng / CELL_LNG)}_${Math.floor(lat / CELL_LAT)}`;

    if (!clusters.has(key)) {
      clusters.set(key, { count: 0, sumLat: 0, sumLng: 0 });
    }

    const cluster = clusters.get(key);
    cluster.count++;
    cluster.sumLat += lat;
    cluster.sumLng += lng;
  });

  let areaIndex = 1;

  clusters.forEach(cluster => {
    const isHigh = cluster.count >= 3;

    L.circle(
      [cluster.sumLat / cluster.count, cluster.sumLng / cluster.count],
      {
        radius: 160,
        color: isHigh ? "#dc2626" : "#eab308",
        fillColor: isHigh ? "#ef4444" : "#facc15",
        fillOpacity: isHigh ? 0.60 : 0.55,
        weight: 2
      }
    ).bindPopup(
      `<strong>推奨清掃ゾーン #${areaIndex++}</strong><br>未回収ごみ：${cluster.count}件`
    ).addTo(cleaningZonesLayer);
  });

  const dangerIcon = L.divIcon({
    className: "",
    html: `<div style="width:36px;height:36px;background:#ef4444;color:white;border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3);font-size:18px;">⚠️</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });

  const normalIcon = L.divIcon({
    className: "",
    html: `<div style="width:34px;height:34px;background:#ffffff;border:3px solid #f97316;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25);font-size:18px;">🗑️</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -17]
  });

  filtered.forEach(post => {
    const lat = Number(post.latitude);
    const lng = Number(post.longitude);
    const isHazard = isHazardousAdminPost(post);

    if (isHazard) {
      L.circle([lat, lng], {
        radius: 85,
        color: "#9333ea",
        fillColor: "#a855f7",
        fillOpacity: 0.65,
        weight: 2
      }).addTo(cleaningDangerLayer);

      L.marker([lat, lng], {
        icon: dangerIcon,
        zIndexOffset: 1000
      })
        .bindPopup(createAdminPostPopup(post, true))
        .addTo(cleaningMarkersLayer);
    } else {
      L.marker([lat, lng], { icon: normalIcon })
        .bindPopup(createAdminPostPopup(post, false))
        .addTo(cleaningMarkersLayer);
    }
  });

  if (statusEl) {
    statusEl.textContent =
      `表示中（${formatCleaningTimelineTime(selectedTime)}）：海岸区域・未回収投稿 ${filtered.length}件・清掃推奨エリア ${clusters.size}か所`;
  }
}
function initCleaningMap() {
  const mapEl = document.getElementById("cleaning-map");
  if (!mapEl || !window.L) return;

  if (cleaningMap) {
    cleaningMap.invalidateSize();
    renderCleaningMap();
    return;
  }

  cleaningMap = L.map("cleaning-map", { zoomControl: false }).setView([35.3168, 139.3985], 14);
  L.control.zoom({ position: "bottomright" }).addTo(cleaningMap);
  L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg", {
    minZoom: 10, maxZoom: 20, maxNativeZoom: 18, attribution: "地理院タイル"
  }).addTo(cleaningMap);

  cleaningZonesLayer = L.layerGroup().addTo(cleaningMap);
  cleaningDangerLayer = L.layerGroup().addTo(cleaningMap);
  
cleaningMarkersLayer = L.layerGroup().addTo(cleaningMap);

// ??????????????????????
L.rectangle(bunkyoRectZone.bounds, {
  color: "#06b6d4",
  fillColor: "#0891b2",
  fillOpacity: 0.25,
  weight: 2
}).bindPopup(
  '<strong>???? ???????</strong><br>??????????'
).addTo(cleaningMap);

  if (loadedCoastalZones) {
    L.geoJSON(loadedCoastalZones, {
      style: () => ({ color: "#0891b2", weight: 1, fillColor: "#06b6d4", fillOpacity: 0.25 })
    }).addTo(cleaningMap);
    renderCleaningMap();
  } else {
    fetch("./coastal_zones.geojson?v=2")
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && data.type === "FeatureCollection" && Array.isArray(data.features)) {
          loadedCoastalZones = data;
          L.geoJSON(data, {
            style: () => ({ color: "#0891b2", weight: 1, fillColor: "#06b6d4", fillOpacity: 0.25 })
          }).addTo(cleaningMap);
        }
        renderCleaningMap();
      })
      .catch(() => renderCleaningMap());
  }

  const slider = document.getElementById("cleaning-time-slider");
  const playBtn = document.getElementById("cleaning-play-btn");

  if (slider) {
    slider.addEventListener("input", () => {
      if (cleaningPlayTimer) {
        clearInterval(cleaningPlayTimer);
        cleaningPlayTimer = null;
        if (playBtn) playBtn.textContent = "▶ 再生";
      }
      renderCleaningMap();
    });
  }

  const rangeSelect = document.getElementById("cleaning-time-range");
  if (rangeSelect && slider) {
    rangeSelect.addEventListener("change", () => {
      if (cleaningPlayTimer) {
        clearInterval(cleaningPlayTimer);
        cleaningPlayTimer = null;
        if (playBtn) playBtn.textContent = "▶ 再生";
      }

      refreshCleaningTimelineBounds();
      renderCleaningMap();
    });
  }
  if (playBtn && slider) {
    playBtn.addEventListener("click", () => {
      if (cleaningPlayTimer) {
        clearInterval(cleaningPlayTimer);
        cleaningPlayTimer = null;
        playBtn.textContent = "▶ 再生";
        return;
      }

      const min = Number(slider.min);
      const max = Number(slider.max);
      const span = max - min;

      if (!Number.isFinite(span) || span <= 0) {
        renderCleaningMap();
        return;
      }

      if (Number(slider.value) >= max) {
        slider.value = String(min);
      }

      renderCleaningMap();
      playBtn.textContent = "⏸ 停止";

      const increment = Math.max(1, Math.ceil(span / 100));

      cleaningPlayTimer = setInterval(() => {
        const next = Math.min(max, Number(slider.value) + increment);
        slider.value = String(next);
        renderCleaningMap();

        if (next >= max) {
          clearInterval(cleaningPlayTimer);
          cleaningPlayTimer = null;
          playBtn.textContent = "▶ 再生";
        }
      }, 500);
    });
  }
  setTimeout(() => {
    if (cleaningMap) {
      cleaningMap.invalidateSize();
      renderCleaningMap();
    }
  }, 250);
}
