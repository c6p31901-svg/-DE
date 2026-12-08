
import { auth, dataConnect, functions } from "./firebase.js";
import { httpsCallable } from "firebase/functions";
import {
  onAuthStateChanged,
  signOut
} from "firebase/auth";


import {
  listGarbagePosts,
  deleteGarbagePost,
  updateGarbagePostStatus,
  createGarbagePost
} from "../../src/dataconnect-generated/esm/index.esm.js";


// 管理者UID（複数人対応）
const ADMIN_UIDS = [
  "hRlJwg9MjVcKsGm4ugvb37oxRlt2",
  "uRg1XoqhezLs4zu70SynLuBfUpD2"
];

// ログイン状態を確認

// ログイン状態を確認
const currentUser = await new Promise((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    unsubscribe();
    resolve(user);
  });
});

// 管理者権限を確認
if (!currentUser || !ADMIN_UIDS.includes(currentUser.uid)) {
  alert("管理者権限がありません。");
  await signOut(auth);
  location.replace("./login.html");
  throw new Error("管理者権限がありません。");
}

console.log("管理者認証成功:", currentUser.email);


// ログアウト処理
document
  .getElementById("logout-button")
  ?.addEventListener("click", async () => {
    const confirmed = confirm("ログアウトしますか？");

    if (!confirmed) return;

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
const originalMapZones = [
 { id: 'west', center: [35.3172, 139.3875], radius: 400, color: '#eab308', popup: '<strong>西側エリア</strong><br>ごみ量：中' },
 { id: 'east', center: [35.3168, 139.4010], radius: 600, color: '#ef4444', popup: '<strong>東側エリア</strong><br>ごみ量：多（優先回収エリア）' }
];


let heatmapZoneLayer = null;
let hazardLayer = null;
let postMarkerLayer = null;
let coastalZones = null;
let trashPlaceLayer = null;

function initPostMap() {
  const element = document.getElementById("post-map");

  if (!element || !window.L) return;

  if (postMap) {
    postMap.invalidateSize();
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
      minZoom: 9,
      maxZoom: 20,
      maxNativeZoom: 18,
      attribution: "地理院タイル"
    }
  ).addTo(postMap);

  heatmapZoneLayer = L.layerGroup().addTo(postMap);
  hazardLayer = L.layerGroup().addTo(postMap);
  postMarkerLayer = L.layerGroup().addTo(postMap);

  fetch("./coastal_zones.geojson")
    .then(response => {
      if (!response.ok) {
        throw new Error("海岸区域GeoJSONが見つかりません");
      }
      return response.json();
    })
    .then(data => {
      coastalZones = data;
      console.log(
        "海岸区域の読み込み完了",
        coastalZones.features.length
      );

      updatePostMap();

      const layer = L.geoJSON(data, {
        style: {
          color: "#06b6d4",
          fillColor: "#0891b2",
          fillOpacity: 0.25,
          weight: 2
        }
      }).addTo(postMap);

      if (layer.getBounds().isValid()) {
        postMap.fitBounds(layer.getBounds(), {
          padding: [30, 30]
        });
      }

      updatePostMap();
    })
    .catch(error => {
      console.warn("海岸区域の読み込み:", error);
      updatePostMap();
    });

  setTimeout(() => postMap.invalidateSize(), 300);
}

const reports = [
 {id:1,date:"2026/10/12 09:42",place:"藤沢市・海岸西側",type:"注射器のような物",comment:"砂浜に落ちている。直接触れていない。",priority:"高",status:"未対応",danger:true,age:"12分前",icon:"⚠"},
 {id:2,date:"2026/10/12 09:18",place:"茅ヶ崎市・中央付近",type:"漂着プラスチック",comment:"ペットボトルや包装材がまとまっている。",priority:"中",status:"未対応",danger:false,age:"36分前",icon:"♻"},
 {id:3,date:"2026/10/12 08:55",place:"平塚市・東側",type:"ごみ袋の集積",comment:"指定置き場に袋が4つあります。",priority:"中",status:"対応中",danger:false,age:"59分前",icon:"▤"},
 {id:4,date:"2026/10/12 08:31",place:"鎌倉市・海岸付近",type:"毒性生物の疑い",comment:"青い生物が複数打ち上がっている。",priority:"高",status:"未対応",danger:true,age:"1時間23分前",icon:"⚠"},
 {id:5,date:"2026/10/11 16:20",place:"逗子市・海岸中央",type:"流木・大型ごみ",comment:"人力での回収が難しそうです。",priority:"中",status:"未対応",danger:false,age:"昨日",icon:"🪵"},
 {id:6,date:"2026/10/11 14:05",place:"大磯町・西側",type:"空き缶・包装材",comment:"少量の散乱ごみです。",priority:"低",status:"回収済み",danger:false,age:"昨日",icon:"♻"}
];
let bags = [
 {id:1,date:"2026/10/12 08:50",place:"茅ヶ崎市・第3置き場",count:4,reporter:"ビーチクリーン湘南",status:"未回収"},
 {id:2,date:"2026/10/12 08:15",place:"藤沢市・第2置き場",count:7,reporter:"個人ボランティア",status:"未回収"},
 {id:3,date:"2026/10/11 15:40",place:"平塚市・第1置き場",count:3,reporter:"湘南美化グループ",status:"未回収"},
 {id:4,date:"2026/10/11 11:20",place:"鎌倉市・第4置き場",count:5,reporter:"海岸清掃チーム",status:"回収済み"}
];
let notices = [
 {title:"危険な漂着生物に注意",category:"安全情報",body:"海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。",date:"2026/10/12"},
 {title:"週末のビーチクリーン参加者募集",category:"ボランティア募集",body:"週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。",date:"2026/10/10"}
];

const selectedPostIds = new Set();
let bulkDeleting = false;

function isTestPost(r) {
  return Boolean(
    import.meta.env.DEV &&
    r.dbPostId &&
    r.comment === "削除機能テスト用"
  );
}

function getFilteredReports() {
  const q = $("#report-search").value.toLowerCase();
  const st = $("#status-filter").value;
  const pr = $("#priority-filter").value;

  return reports.filter(r =>
    `${r.place} ${r.type} ${r.comment}`
      .toLowerCase().includes(q) &&
    (st === "all" || r.status === st) &&
    (pr === "all" || r.priority === pr)
  );
}

function updateSelectionUI() {
  const validIds = new Set(
    reports.filter(isTestPost).map(r => r.dbPostId)
  );

  for (const id of selectedPostIds) {
    if (!validIds.has(id)) selectedPostIds.delete(id);
  }

  const visibleIds = getFilteredReports()
    .filter(isTestPost)
    .map(r => r.dbPostId);

  const selectedVisible = visibleIds.filter(
    id => selectedPostIds.has(id)
  ).length;

  $("#selected-post-count").textContent =
    `${selectedPostIds.size}件選択中`;

  $("#bulk-delete-posts").disabled =
    bulkDeleting || selectedPostIds.size === 0;

  $("#clear-post-selection").disabled = bulkDeleting;

  const selectAll = $("#select-all-posts");
  selectAll.disabled = bulkDeleting || visibleIds.length === 0;
  selectAll.checked =
    visibleIds.length > 0 &&
    selectedVisible === visibleIds.length;
  selectAll.indeterminate =
    selectedVisible > 0 &&
    selectedVisible < visibleIds.length;
}

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const statusClass = s => s==="回収済み" ? "done" : s==="対応中" ? "progress" : "unresolved";
const priorityClass = p => p==="高" ? "high" : p==="中" ? "medium" : "low";
function statusPill(s){return `<span class="status-pill ${statusClass(s)}">${s}</span>`}
function priorityPill(p){return `<span class="priority-pill ${priorityClass(p)}">優先度 ${p}</span>`}
function showToast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2400)}
function updateStats(){
 $("#stat-open").textContent=reports.filter(r=>r.status!=="回収済み").length;
 $("#stat-danger").textContent=reports.filter(r=>r.danger&&r.status!=="回収済み").length;
 $("#stat-bags").textContent=bags.filter(b=>b.status==="未回収").length;
 $("#stat-today").textContent=reports.filter(r=>r.date.startsWith("2026/10/12")).length;
 $("#nav-report-count").textContent=reports.filter(r=>r.status==="未対応").length;
}

function reportRow(r, compact = false) {
  const checkbox = compact
    ? ""
    : `<td>${
        isTestPost(r)
          ? `<input type="checkbox"
              data-select-post="${escapeHtml(r.dbPostId)}"
              aria-label="投稿を選択"
              ${selectedPostIds.has(r.dbPostId) ? "checked" : ""}
              ${bulkDeleting ? "disabled" : ""}>`
          : "—"
      }</td>`;

  return `<tr>
    ${checkbox}
    <td>${escapeHtml(r.date)}</td>
    <td>
      <span class="table-place">${escapeHtml(r.place)}</span>
      <span class="table-sub">デモ位置情報</span>
    </td>
    <td>
      <span class="table-tag">
        ${r.icon} ${escapeHtml(r.type)}
      </span>
    </td>
    <td>${priorityPill(r.priority)}</td>
    <td>${statusPill(r.status)}</td>
    <td>
      <button class="mini-btn" data-detail="${r.id}">
        詳細・対応
      </button>
      ${r.dbPostId
        ? `<button class="mini-btn" data-delete-post="${r.id}">
             削除
           </button>`
        : ""}
    </td>
  </tr>`;
}

function renderReports() {
  const rows = getFilteredReports();

  $("#reports-table").innerHTML = rows.length
    ? rows.map(r => reportRow(r)).join("")
    : `<tr><td colspan="7">該当する投稿はありません。</td></tr>`;

  updateSelectionUI();
}

function renderRecent(){ $("#recent-table").innerHTML=reports.slice(0,4).map(r=>reportRow(r,true)).join("");}
function renderPriority(){
 const items=reports.filter(r=>r.status!=="回収済み").sort((a,b)=>({高:0,中:1,低:2}[a.priority]-({高:0,中:1,低:2}[b.priority]))).slice(0,3);
 $("#priority-list").innerHTML=items.map(r=>`<div class="priority-item"><div class="priority-symbol ${r.danger?"danger":"warn"}">${r.danger?"!":"●"}</div><div class="priority-text"><strong>${r.type}</strong><small>${r.place} ・ ${r.age}</small></div>${priorityPill(r.priority)}</div>`).join("");
}
function renderDanger(){
 const items=reports.filter(r=>r.danger&&r.status!=="回収済み");
 $("#danger-cards").innerHTML=items.length?items.map(r=>`<article class="danger-card"><div class="danger-card-top">${priorityPill(r.priority)}<span class="table-sub">${r.date}</span></div><h3>⚠ ${r.type}</h3><p>${r.comment}</p><div class="danger-meta">場所：${r.place}　/　AI判定：危険物の疑い（デモ）</div><div class="danger-actions"><button class="primary" data-detail="${r.id}">投稿詳細を確認</button><button class="outline" data-status="${r.id}" data-next="対応中">対応中にする</button></div></article>`).join(""):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`;
}

const selectedBagIds = new Set();

function updateBagSelectionUI() {
  const validIds = new Set(bags.map(b => b.id));

  for (const id of selectedBagIds) {
    if (!validIds.has(id)) selectedBagIds.delete(id);
  }

  $("#selected-bag-count").textContent =
    `${selectedBagIds.size}件選択中`;

  $("#bulk-delete-bags").disabled =
    selectedBagIds.size === 0;

  const allSelected =
    bags.length > 0 &&
    bags.every(b => selectedBagIds.has(b.id));

  const someSelected =
    bags.some(b => selectedBagIds.has(b.id));

  const selectAll = $("#select-all-bags");

  selectAll.checked = allSelected;
  selectAll.indeterminate = someSelected && !allSelected;
  selectAll.disabled = bags.length === 0;
}

function renderBags() {
  $("#bags-table").innerHTML = bags.length
    ? bags.map(b => `
      <tr>
        <td>
          <input type="checkbox"
                 data-select-bag="${b.id}"
                 ${selectedBagIds.has(b.id) ? "checked" : ""}>
        </td>

        <td>${escapeHtml(b.date)}</td>

        <td>
          <span class="table-place">
            ${escapeHtml(b.place)}
          </span>
        </td>

        <td>${b.count}袋</td>
        <td>${escapeHtml(b.reporter)}</td>

        <td>
          ${statusPill(
            b.status === "回収済み" ? "回収済み" : "未対応"
          )}
        </td>

        <td>
          ${b.status === "未回収"
            ? `<button class="mini-btn" data-bag="${b.id}">
                 回収済みにする
               </button>`
            : ""}

          <button class="mini-btn"
                  data-delete-bag="${b.id}">
            削除
          </button>
        </td>
      </tr>
    `).join("")
    : `<tr><td colspan="7">ごみ袋報告はありません。</td></tr>`;

  updateBagSelectionUI();
}

function renderNotices(){
 $("#notice-list").innerHTML=notices.map(n=>`<article class="notice-item"><small>${n.date}</small><div><span class="category-label">${n.category}</span></div><strong>${escapeHtml(n.title)}</strong><p>${escapeHtml(n.body)}</p></article>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

async function openDetail(id) {
  const r = reports.find(x => x.id === Number(id));
  if (!r) return;

  const detailContent = $("#detail-content");

  // 投稿詳細を表示
  detailContent.innerHTML = `
    <h2>投稿詳細 #${r.id}</h2>

    <div class="detail-photo" id="detail-images">
      <p>画像を読み込み中...</p>
    </div>

    <dl class="detail-fields">
      <dt>投稿日時</dt><dd>${escapeHtml(r.date)}</dd>
      <dt>場所</dt><dd>${escapeHtml(r.place)}</dd>
      <dt>ごみ情報</dt><dd>${escapeHtml(r.type)}</dd>
      <dt>優先度</dt><dd>${priorityPill(r.priority)}</dd>
      <dt>状態</dt><dd>${statusPill(r.status)}</dd>
      <dt>コメント</dt><dd>${escapeHtml(r.comment)}</dd>
      <dt>AI判定</dt>
      <dd>${r.danger ? "危険物の疑い（要目視確認）" : "危険物判定なし（デモ）"}</dd>
    </dl>

    <div class="dialog-actions">
      <button class="outline" data-status="${r.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${r.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${r.id}" data-next="回収済み">回収済みにする</button>
    </div>
  `;

  $("#detail-dialog").showModal();

  const imageContainer = $("#detail-images");

  // Firebaseに保存された投稿のみ画像を取得
  if (!r.dbPostId) {
    imageContainer.textContent = "画像がありません";
    return;
  }

  try {
    const getGarbageImage = httpsCallable(
      functions,
      "getGarbageImage"
    );

    // 元画像とAI判定画像を取得
    const [originalResponse, resultResponse] = await Promise.all([
      getGarbageImage({
        postId: r.dbPostId,
        imageType: "original"
      }),
      getGarbageImage({
        postId: r.dbPostId,
        imageType: "result"
      })
    ]);

    // 別の投稿が開かれていた場合は更新しない
    if (!imageContainer.isConnected) return;

    imageContainer.innerHTML = `
      <div class="image-comparison">
        <div class="image-comparison-item">
          <h3>投稿された元画像</h3>
          <img src="${escapeHtml(originalResponse.data.imageUrl)}"
               alt="投稿された元画像">
        </div>

        <div class="image-comparison-item">
          <h3>AI判定後の画像</h3>
          <img src="${escapeHtml(resultResponse.data.imageUrl)}"
               alt="AI判定後の画像">
        </div>
      </div>
    `;

  } catch (error) {
    console.error("画像取得エラー:", error);

    if (imageContainer.isConnected) {
      imageContainer.textContent =
        "画像を取得できませんでした。";
    }
  }
}

function navigate(view){
 $$(".view").forEach(el=>el.classList.add("hidden"));
 const target=$(`#${view}-view`);if(target)target.classList.remove("hidden");
 $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const names={dashboard:"ダッシュボード",reports:"ごみ投稿管理",danger:"危険物確認",bags:"ごみ袋回収管理",notices:"お知らせ管理",cleaning:"清掃計画"};
 $("#page-title").textContent=names[view]||"管理画面";
 if(view==="reports")renderReports();
 if(view==="dashboard" && postMap) setTimeout(()=>postMap.invalidateSize(), 80);
 window.scrollTo({top:0,behavior:"smooth"});
}

document.addEventListener("click", async e => {

  // ごみ袋報告の個別削除
  const deleteBagButton = e.target.closest("[data-delete-bag]");

  if (deleteBagButton) {
    const id = Number(deleteBagButton.dataset.deleteBag);
    const target = bags.find(b => b.id === id);

    if (!target) {
      showToast("削除対象が見つかりません。");
      return;
    }

    if (!confirm(
      `「${target.place}」のごみ袋報告を削除しますか？`
    )) return;

    bags = bags.filter(b => b.id !== id);
    selectedBagIds.delete(id);

    renderBags();
    updateStats();

    showToast("ごみ袋報告を削除しました。");
    return;
  }

  const nav = e.target.closest("[data-view]");
  if (nav) navigate(nav.dataset.view);

  const go = e.target.closest("[data-goto]");
  if (go) navigate(go.dataset.goto);

  const det = e.target.closest("[data-detail]");
  if (det) openDetail(det.dataset.detail);

  // Firebaseの投稿削除処理
  const deleteButton = e.target.closest("[data-delete-post]");

  if (deleteButton) {
    const report = reports.find(
      r => r.id === Number(deleteButton.dataset.deletePost)
    );

    if (!report || !report.dbPostId) {
      showToast("削除対象の投稿が見つかりません。");
      return;
    }

    const confirmed = confirm(
      "この投稿を削除しますか？\n関連する回収状況と通知も削除されます。"
    );

    if (!confirmed) return;

    try {
      
      await deleteGarbagePost(dataConnect, {
        postId: report.dbPostId
      });

      // 削除に成功した投稿を画面上の配列から除外
      const index = reports.findIndex(
        r => r.dbPostId === report.dbPostId
      );

      if (index !== -1) {
        reports.splice(index, 1);
      }

      // 投稿一覧・統計・優先度表示などを更新
      refresh();

      showToast("投稿を削除しました。");


    } catch (error) {
      console.error("投稿削除エラー:", error);
      showToast("投稿の削除に失敗しました。");
    }

    return;
  }

  // 投稿の回収状況変更
  

  // 投稿の回収状況変更
  const status = e.target.closest("[data-status]");

  if (status) {
    const r = reports.find(
      x => x.id === Number(status.dataset.status)
    );

    if (!r || !r.dbPostId) {
      showToast("更新対象の投稿が見つかりません。");
      return;
    }

    const nextStatus = status.dataset.next;
    const dbStatus =
      nextStatus === "未対応" ? "未回収" : nextStatus;

    try {
      status.disabled = true;

      // Data Connectに保存
      await updateGarbagePostStatus(dataConnect, {
        postId: r.dbPostId,
        collectionStatus: dbStatus
      });

      // 保存成功後、画面上の状態を直接変更
      r.status = nextStatus;

      // 投稿一覧・ダッシュボード・統計を更新
      refresh();

      // 詳細画面を閉じる
      $("#detail-dialog").close();

      showToast(
        `投稿 #${r.id} を「${nextStatus}」に更新しました`
      );

    } catch (error) {
      console.error("回収ステータス更新エラー:", error);
      showToast("回収ステータスの更新に失敗しました。");
    } finally {
      status.disabled = false;
    }

    return;
  }



  // ごみ袋の回収状況変更
  const bag = e.target.closest("[data-bag]");

  if (bag) {
    const b = bags.find(
      x => x.id === Number(bag.dataset.bag)
    );

    if (b) {
      b.status = "回収済み";
      renderBags();
      updateStats();
      showToast("ごみ袋を回収済みに更新しました");
    }
  }
});

$("#report-search").addEventListener("input",renderReports);
$("#status-filter").addEventListener("change",renderReports);
$("#priority-filter").addEventListener("change",renderReports);
function refresh() {
  updateStats();renderRecent();renderReports();renderPriority();renderDanger();renderBags();updatePostMap();
}
$("#notice-form").addEventListener("submit",e=>{
 e.preventDefault();
 notices.unshift({title:$("#notice-title").value.trim(),category:$("#notice-category").value,body:$("#notice-body").value.trim(),date:new Date().toLocaleDateString("ja-JP").replaceAll("/","/")});
 renderNotices();e.target.reset();showToast("お知らせをデモ画面に追加しました");
});
$("#export-btn").addEventListener("click",()=>{
 const header=["投稿ID","投稿日時","場所","ごみ情報","コメント","優先度","状態"];
 const rows=reports.map(r=>[r.id,r.date,r.place,r.type,r.comment,r.priority,r.status]);
 const csv=[header,...rows].map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\r\n");
 const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="kaigan_reports_demo.csv";a.click();URL.revokeObjectURL(url);showToast("投稿一覧のCSVを書き出しました");
});
$("#today-label").textContent=new Date().toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric",weekday:"short"});
refresh();
renderNotices();
initPostMap();

function isPointInRing(lng, lat, ring) {
  let inside = false;

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];

    const intersect =
      (yi > lat) !== (yj > lat) &&
      lng < ((xj - xi) * (lat - yi)) / ((yj - yi) || 1e-12) + xi;

    if (intersect) inside = !inside;
  }

  return inside;
}

function isPointInPolygon(lng, lat, coordinates) {
  if (!coordinates?.length) return false;

  if (!isPointInRing(lng, lat, coordinates[0])) {
    return false;
  }

  // 穴の部分は区域外
  for (let i = 1; i < coordinates.length; i++) {
    if (isPointInRing(lng, lat, coordinates[i])) {
      return false;
    }
  }

  return true;
}

function isInsideCoastalZone(lat, lng) {
  if (!coastalZones?.features) return false;

  return coastalZones.features.some(feature => {
    const geometry = feature.geometry;
    if (!geometry) return false;

    if (geometry.type === "Polygon") {
      return isPointInPolygon(lng, lat, geometry.coordinates);
    }

    if (geometry.type === "MultiPolygon") {
      return geometry.coordinates.some(polygon =>
        isPointInPolygon(lng, lat, polygon)
      );
    }

    return false;
  });
}

function updatePostMap() {
  if (!coastalZones) {
  console.log("海岸区域の読み込み待ち");
  return;
  }
  console.log("【マップ確認】投稿データ:", reports);

  console.table(reports.map(r => ({
    id: r.id,
    dbPostId: r.dbPostId,
    latitude: r.latitude,
    longitude: r.longitude,
    status: r.status,
    danger: r.danger
  })));

  console.log("【マップ確認】海岸GeoJSON:", coastalZones);
  if (!postMap || !heatmapZoneLayer) return;

  heatmapZoneLayer.clearLayers();
  hazardLayer.clearLayers();
  postMarkerLayer.clearLayers();

  // ごみ置き場のGeoJSONを読み込む
  fetch("./Untitled.geojson")
    .then(response => {
      if (!response.ok) {
        throw new Error(`ごみ置き場の読み込み失敗: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      const trashIcon = L.divIcon({
        className: "custom-trash-icon",
        html: `
          <div style="
            background:#059669;
            color:white;
            border:2px solid white;
            border-radius:50%;
            width:32px;
            height:32px;
            display:flex;
            align-items:center;
            justify-content:center;
            box-shadow:0 2px 6px #0005;
          ">🗑️</div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });
    if (trashPlaceLayer) {postMap.removeLayer(trashPlaceLayer);}
      trashPlaceLayer = L.geoJSON(data, {
        pointToLayer: (feature, latlng) =>
          L.marker(latlng, { icon: trashIcon }),

        onEachFeature: (feature, layer) => {
          const props = feature.properties || {};
          const name = props.name || "ごみ置き場";

          // GeoJSON内のHTMLをそのまま挿入しない
          const popup = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = name;
          popup.appendChild(title);

          layer.bindPopup(popup);
        }
      }).addTo(postMap);

      console.log(
        "ごみ置き場の読み込み完了:",
        data.features.length,
        "件"
      );
    })
    .catch(error => {
      console.error("ごみ置き場GeoJSONエラー:", error);
    });

  // 回収済みを除いた投稿を集計
  
  
  const activePosts = reports.filter(r => {
    const lat = Number(r.latitude);
    const lng = Number(r.longitude);

    return (
      r.dbPostId &&
      r.status !== "回収済み" &&
      r.latitude != null &&
      r.longitude != null &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      Math.abs(lat) <= 90 &&
      Math.abs(lng) <= 180
    );
  });


  window.checkCoastalPosts = () => {
    console.table(
      reports.map(r => ({
        id: r.id,
        latitude: r.latitude,
        longitude: r.longitude,
        inside:
          r.latitude != null && r.longitude != null
            ? isInsideCoastalZone(
                Number(r.latitude),
                Number(r.longitude)
              )
            : "座標なし"
      }))
    );
  };

  const clusters = new Map();

  const CELL_LAT = 0.0018;
  const CELL_LNG = 0.0022;

  activePosts.forEach(r => {
    const lat = Number(r.latitude);
    const lng = Number(r.longitude);

    const key =
      `${Math.floor(lng / CELL_LNG)}_` +
      `${Math.floor(lat / CELL_LAT)}`;

    if (!clusters.has(key)) {
      clusters.set(key, []);
    }

    clusters.get(key).push(r);
  });

  // 投稿件数に応じた清掃推奨区域
  clusters.forEach((items, key) => {
    const count = items.length;

    const lat = items.reduce(
      (sum, r) => sum + Number(r.latitude), 0
    ) / count;

    const lng = items.reduce(
      (sum, r) => sum + Number(r.longitude), 0
    ) / count;

    const high = count >= 3;

    L.circle([lat, lng], {
      radius: 160,
      color: high ? "#dc2626" : "#eab308",
      fillColor: high ? "#ef4444" : "#facc15",
      fillOpacity: 0.55,
      weight: 2
    })
      .bindPopup(
        `<strong>${high ? "優先清掃エリア" : "清掃推奨エリア"}</strong>
         <p>未回収投稿：${count}件</p>`
      )
      .addTo(heatmapZoneLayer);
  });

  // 危険物区域・投稿マーカー
  activePosts.forEach(r => {
    const lat = Number(r.latitude);
    const lng = Number(r.longitude);

    if (r.danger) {
      L.circle([lat, lng], {
        radius: 85,
        color: "#9333ea",
        fillColor: "#a855f7",
        fillOpacity: 0.65,
        weight: 2
      })
        .bindPopup("⚠ 危険物要注意区域")
        .addTo(hazardLayer);
    }

    const icon = L.divIcon({
      className: "",
      html: r.danger
        ? '<div style="font-size:26px">⚠️</div>'
        : '<div style="font-size:26px">📍</div>',
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });

    
const safePhotoUrl = /^https?:\/\//i.test(r.photoUrl || "")
  ? escapeHtml(r.photoUrl)
  : "";

  L.marker([lat, lng], { icon })
    .bindPopup(`
      <div style="min-width:220px; max-width:280px;">
        <strong style="font-size:16px;">
          ${r.danger ? "⚠️ 危険物投稿" : "🗑️ ごみ投稿"}
        </strong>

        ${safePhotoUrl
          ? `<img src="${safePhotoUrl}"
              alt="投稿写真"
              style="width:100%; max-height:160px;
                      object-fit:cover; border-radius:8px;
                      margin-top:8px;">`
          : `<p>写真はありません</p>`
        }

        <p>日時：${escapeHtml(r.date)}</p>
        <p>内容：${escapeHtml(r.comment || "なし")}</p>
        <p>AI判定：${escapeHtml(r.type || "未判定")}</p>
        <p>状態：${escapeHtml(r.status)}</p>
        <p>優先度：${escapeHtml(r.priority)}</p>
      </div>
    `)
    .addTo(postMarkerLayer);

  });

  const status = document.getElementById("post-map-status");

  if (status) {
    status.textContent =
      `未回収・対応中の投稿：${activePosts.length}件`;
  }
}

loadRealReports();

async function loadRealReports() {
  console.log("[Data Connect] 投稿取得を開始");

  try {
    const result = await listGarbagePosts(dataConnect);
    const posts = result.data?.garbagePosts ?? [];

    console.log("[Data Connect] 取得件数:", posts.length);
    console.log("[Data Connect] 取得データ:", posts);

    reports.splice(
      0,
      reports.length,
      ...posts.map((p, index) => ({
        id: index + 1,
        dbPostId: p.postId,
        date: p.postedAt
          ? new Date(p.postedAt).toLocaleString("ja-JP")
          : "",
        place: `${Number(p.latitude).toFixed(5)}, ${Number(p.longitude).toFixed(5)}`,
        type: p.aiResult || "ごみ投稿",
        comment: p.comment || "",
        priority: p.hazardous ? "高" : "中",
        status: p.collectionStatus === "回収済み"
          ? "回収済み"
          : p.collectionStatus === "対応中"
            ? "対応中"
            : "未対応",
        danger: Boolean(p.hazardous),
        age: p.user?.displayName || "投稿者不明",
        icon: p.hazardous ? "⚠" : "🗑️",
        photoUrl: p.photoUrl,
        latitude: p.latitude,
        longitude: p.longitude
      }))
    );

    refresh();
    showToast(`実際の投稿を ${posts.length} 件読み込みました`);
  } catch (error) {
    console.error("[Data Connect] 投稿取得エラー:", error);
    showToast("投稿データを読み込めませんでした。");
  }
}

window.createTestPost = async () => {
  // 開発環境以外では実行しない
  if (!import.meta.env.DEV) {
    throw new Error("開発環境でのみ実行できます");
  }

  const result = await createGarbagePost(dataConnect, {
    userId: "10f4ad9711e84ceb8ff2520c955ccf71",
    latitude: 35.299,
    longitude: 139.480,
    comment: "削除機能テスト用",
    garbageSize: "小",
    hazardous: true,
    aiResult: "テストごみ",
    collectionStatus: "未回収"
  });

  console.log("テスト投稿作成結果:", result.data);

  await loadRealReports();

  return result.data;
};

document.addEventListener("change", e => {
  if (e.target.matches("[data-select-post]")) {
    const id = e.target.dataset.selectPost;

    if (e.target.checked) {
      selectedPostIds.add(id);
    } else {
      selectedPostIds.delete(id);
    }

    updateSelectionUI();
  }

  if (e.target.id === "select-all-posts") {
    const visible = getFilteredReports().filter(isTestPost);

    for (const r of visible) {
      if (e.target.checked) {
        selectedPostIds.add(r.dbPostId);
      } else {
        selectedPostIds.delete(r.dbPostId);
      }
    }

    renderReports();
  }
});

$("#clear-post-selection").addEventListener("click", () => {
  selectedPostIds.clear();
  renderReports();
});

$("#bulk-delete-posts").addEventListener("click", async () => {
  if (bulkDeleting) return;

  // 本番環境での一括削除を禁止
  if (!import.meta.env.DEV) {
    alert("一括削除のテストは開発環境限定です。");
    return;
  }

  const targets = reports.filter(
    r => selectedPostIds.has(r.dbPostId) && isTestPost(r)
  );

  if (targets.length === 0) {
    showToast("削除できるテスト投稿がありません。");
    return;
  }

  if (!confirm(
    `${targets.length}件のテスト投稿を削除しますか？\n` +
    "この操作は取り消せません。"
  )) {
    return;
  }

  bulkDeleting = true;
  updateSelectionUI();

  let success = 0;
  let failure = 0;

  try {
    for (const report of targets) {
      try {
        await deleteGarbagePost(dataConnect, {
          postId: report.dbPostId
        });

        const index = reports.findIndex(
          r => r.dbPostId === report.dbPostId
        );

        if (index !== -1) {
          reports.splice(index, 1);
        }

        selectedPostIds.delete(report.dbPostId);
        success++;

      } catch (error) {
        console.error(
          "一括削除エラー:",
          report.dbPostId,
          error
        );
        failure++;
      }
    }
  } finally {
    bulkDeleting = false;
    refresh();
  }

  const message =
    `削除成功：${success}件 / 失敗：${failure}件`;

  console.log(message);
  alert(message);
});

document.addEventListener("change", e => {
  if (e.target.matches("[data-select-bag]")) {
    const id = Number(e.target.dataset.selectBag);

    if (e.target.checked) {
      selectedBagIds.add(id);
    } else {
      selectedBagIds.delete(id);
    }

    updateBagSelectionUI();
  }

  if (e.target.id === "select-all-bags") {
    if (e.target.checked) {
      bags.forEach(b => selectedBagIds.add(b.id));
    } else {
      selectedBagIds.clear();
    }

    renderBags();
  }
});

$("#clear-bag-selection").addEventListener("click", () => {
  selectedBagIds.clear();
  renderBags();
});

$("#bulk-delete-bags").addEventListener("click", () => {
  const count = bags.filter(
    b => selectedBagIds.has(b.id)
  ).length;

  if (count === 0) return;

  if (!confirm(
    `${count}件のごみ袋報告を削除しますか？`
  )) return;

  bags = bags.filter(b => !selectedBagIds.has(b.id));

  selectedBagIds.clear();

  renderBags();
  updateStats();

  showToast(`${count}件のごみ袋報告を削除しました。`);
});
