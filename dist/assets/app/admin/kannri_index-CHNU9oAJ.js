import"../../modulepreload-polyfill-P2Xu9kJm.js";import{c as e,g as t,i as n,o as r,p as i,s as a,u as o}from"../../index.esm-Drwa7HtR.js";import{n as s,t as c}from"../../firebase-BM0WpXDR.js";var l=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],u=await new Promise(e=>{let t=i(c,n=>{t(),e(n)})});if(!u||!l.includes(u.uid))throw alert(`管理者権限がありません。`),await t(c),location.replace(`./login.html`),Error(`管理者権限がありません。`);var d=null;async function f(){if(d)return d;console.log(`管理者UID:`,u.uid);let e=await a(s);console.log(`ListUsers取得結果:`,e),console.log(`ListUsersのdata:`,e.data),console.log(`ListUsersのusers:`,e.data?.users);let t=e.data?.users??[];console.log(`========== 管理者照合デバッグ ==========`),console.log(`Firebase UID:`,u.uid),console.log(`取得ユーザー数:`,t.length),t.forEach((e,t)=>{console.log(`ユーザー ${t+1}:`,{userId:e.userId,displayName:e.displayName,userType:e.userType,firebaseUid:e.firebaseUid})});let n=t.find(e=>e.firebaseUid===u.uid&&e.userType===`admin`);if(console.log(`照合対象ユーザー:`,n),!n?.userId)throw Error(`Firebase UIDに対応するDBユーザーが見つかりません。`);return d=n.userId,console.log(`DB管理者ユーザーを確認:`,d),d}document.getElementById(`logout-button`)?.addEventListener(`click`,async()=>{if(confirm(`ログアウトしますか？`))try{await t(c),location.replace(`./login.html`)}catch(e){console.error(`ログアウトエラー:`,e),alert(`ログアウトに失敗しました。`)}});var p=null,m=null,h=[{id:`west`,center:[35.3172,139.3875],radius:400,color:`#eab308`,popup:`<strong>西側エリア</strong><br>ごみ量：中`},{id:`east`,center:[35.3168,139.401],radius:600,color:`#ef4444`,popup:`<strong>東側エリア</strong><br>ごみ量：多（優先回収エリア）`}];function g(){if(!document.getElementById(`post-map`)||!window.L){let e=document.getElementById(`post-map-status`);e&&(e.textContent=`地図ライブラリを読み込めませんでした。`);return}if(p){p.invalidateSize();return}p=L.map(`post-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(p),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(p),h.forEach(e=>{L.circle(e.center,{radius:e.radius,color:e.color,fillColor:e.color,fillOpacity:.35,weight:2}).addTo(p).bindPopup(e.popup)}),L.circle([35.3168,139.3985],{radius:200,color:`#a855f7`,fillColor:`#a855f7`,fillOpacity:.35,weight:2}).addTo(p).bindPopup(`<strong>注射器発見要注意区域</strong>`);let e=L.divIcon({className:``,html:`<div class="admin-danger-marker">⚠</div>`,iconSize:[32,32],iconAnchor:[16,16]});L.marker([35.3165,139.3985],{icon:e}).addTo(p).bindPopup(`<strong>危険物の報告地点（サンプル）</strong><br>注射器などの危険物に注意してください。`);let t=document.getElementById(`post-map-status`);fetch(`./trash_places.geojson`).then(e=>{if(!e.ok)throw Error(`GeoJSONファイルを読み込めません`);return e.json()}).then(e=>{if(!e||e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`GeoJSONの形式が不正です`);m=L.geoJSON(e,{pointToLayer:(e,t)=>L.circleMarker(t,{radius:7,color:`#ffffff`,weight:2,fillColor:`#07805b`,fillOpacity:.95}),style:()=>({color:`#07805b`,weight:3,fillColor:`#10b981`,fillOpacity:.25}),onEachFeature:(e,t)=>{let n=e.properties||{},r=F(n.name||n.名称||n.title||`ごみ置き場`),i=F(n.description||n.説明||n.comment||`詳細情報は登録されていません。`);t.bindPopup(`<strong>${r}</strong><br>${i}`)}}).addTo(p);let n=e.features.length;if(t&&(t.textContent=n>0?`地図表示中：対象エリア・危険物マーカー・GeoJSON地点 ${n} 件`:`地図表示中：対象エリア・危険物マーカーを表示。GeoJSONの地点データは現在0件です。`),n>0){let e=m.getBounds();e.isValid()&&p.fitBounds(e.pad(.15))}}).catch(e=>{console.warn(`GeoJSON読み込みエラー:`,e),t&&(t.textContent=`地図は表示中です。GeoJSONを読み込めませんでした。`)}),setTimeout(()=>{p&&p.invalidateSize()},250)}var _=[{id:1,date:`2026/10/12 09:42`,place:`藤沢市・海岸西側`,type:`注射器のような物`,comment:`砂浜に落ちている。直接触れていない。`,priority:`高`,status:`未対応`,danger:!0,age:`12分前`,icon:`⚠`},{id:2,date:`2026/10/12 09:18`,place:`茅ヶ崎市・中央付近`,type:`漂着プラスチック`,comment:`ペットボトルや包装材がまとまっている。`,priority:`中`,status:`未対応`,danger:!1,age:`36分前`,icon:`♻`},{id:3,date:`2026/10/12 08:55`,place:`平塚市・東側`,type:`ごみ袋の集積`,comment:`指定置き場に袋が4つあります。`,priority:`中`,status:`対応中`,danger:!1,age:`59分前`,icon:`▤`},{id:4,date:`2026/10/12 08:31`,place:`鎌倉市・海岸付近`,type:`毒性生物の疑い`,comment:`青い生物が複数打ち上がっている。`,priority:`高`,status:`未対応`,danger:!0,age:`1時間23分前`,icon:`⚠`},{id:5,date:`2026/10/11 16:20`,place:`逗子市・海岸中央`,type:`流木・大型ごみ`,comment:`人力での回収が難しそうです。`,priority:`中`,status:`未対応`,danger:!1,age:`昨日`,icon:`🪵`},{id:6,date:`2026/10/11 14:05`,place:`大磯町・西側`,type:`空き缶・包装材`,comment:`少量の散乱ごみです。`,priority:`低`,status:`回収済み`,danger:!1,age:`昨日`,icon:`♻`}],v=[{id:1,date:`2026/10/12 08:50`,place:`茅ヶ崎市・第3置き場`,count:4,reporter:`ビーチクリーン湘南`,status:`未回収`},{id:2,date:`2026/10/12 08:15`,place:`藤沢市・第2置き場`,count:7,reporter:`個人ボランティア`,status:`未回収`},{id:3,date:`2026/10/11 15:40`,place:`平塚市・第1置き場`,count:3,reporter:`湘南美化グループ`,status:`未回収`},{id:4,date:`2026/10/11 11:20`,place:`鎌倉市・第4置き場`,count:5,reporter:`海岸清掃チーム`,status:`回収済み`}],y=[{title:`危険な漂着生物に注意`,category:`安全情報`,body:`海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。`,date:`2026/10/12`},{title:`週末のビーチクリーン参加者募集`,category:`ボランティア募集`,body:`週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。`,date:`2026/10/10`}],b=e=>document.querySelector(e),x=e=>[...document.querySelectorAll(e)],S=e=>e===`回収済み`?`done`:e===`対応中`?`progress`:`unresolved`,C=e=>e===`高`?`high`:e===`中`?`medium`:`low`;function w(e){return`<span class="status-pill ${S(e)}">${F(e)}</span>`}function T(e){return`<span class="priority-pill ${C(e)}">優先度 ${F(e)}</span>`}function E(e){let t=b(`#toast`);t&&(t.textContent=e,t.classList.add(`show`),clearTimeout(E.timer),E.timer=setTimeout(()=>{t.classList.remove(`show`)},2400))}function D(){b(`#stat-open`).textContent=_.filter(e=>e.status!==`回収済み`).length,b(`#stat-danger`).textContent=_.filter(e=>e.danger&&e.status!==`回収済み`).length,b(`#stat-bags`).textContent=v.filter(e=>e.status===`未回収`).length,b(`#stat-today`).textContent=_.filter(e=>e.date.startsWith(`2026/10/12`)).length,b(`#nav-report-count`).textContent=_.filter(e=>e.status===`未対応`).length}function O(e,t=!1){let n=``;return e.dbPostId&&(n=e.collectionStatus===`回収済み`?`<button class="mini-btn" data-uncollect-post="${e.id}">未回収に戻す</button>`:`<button class="mini-btn" data-collect-post="${e.id}">回収済みにする</button>`),`
    <tr>
      <td>${F(e.date)}</td>
      <td>
        <span class="table-place">${F(e.place)}</span>
        <span class="table-sub">${e.dbPostId?`実際の投稿`:`デモ位置情報`}</span>
      </td>
      <td>
        <span class="table-tag">${F(e.icon)} ${F(e.type)}</span>
      </td>
      <td>${T(e.priority)}</td>
      <td>${w(e.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${e.id}">詳細・対応</button>
        ${n}
        ${e.dbPostId?`<button class="mini-btn" data-delete-post="${e.id}">削除</button>`:``}
      </td>
    </tr>
  `}function k(){b(`#recent-table`).innerHTML=_.slice(0,4).map(e=>O(e,!0)).join(``)}function A(){let e=b(`#report-search`).value.toLowerCase(),t=b(`#status-filter`).value,n=b(`#priority-filter`).value,r=_.filter(r=>`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(e)&&(t===`all`||r.status===t)&&(n===`all`||r.priority===n));b(`#reports-table`).innerHTML=r.length?r.map(e=>O(e)).join(``):`<tr><td colspan="6">該当する投稿はありません。</td></tr>`}function j(){let e=_.filter(e=>e.status!==`回収済み`).sort((e,t)=>({高:0,中:1,低:2})[e.priority]-{高:0,中:1,低:2}[t.priority]).slice(0,3);b(`#priority-list`).innerHTML=e.map(e=>`
    <div class="priority-item">
      <div class="priority-symbol ${e.danger?`danger`:`warn`}">
        ${e.danger?`!`:`●`}
      </div>
      <div class="priority-text">
        <strong>${F(e.type)}</strong>
        <small>${F(e.place)} ・ ${F(e.age)}</small>
      </div>
      ${T(e.priority)}
    </div>
  `).join(``)}function M(){let e=_.filter(e=>e.danger&&e.status!==`回収済み`);b(`#danger-cards`).innerHTML=e.length?e.map(e=>`
      <article class="danger-card">
        <div class="danger-card-top">
          ${T(e.priority)}
          <span class="table-sub">${F(e.date)}</span>
        </div>
        <h3>⚠ ${F(e.type)}</h3>
        <p>${F(e.comment)}</p>
        <div class="danger-meta">
          場所：${F(e.place)} / AI判定：危険物の疑い
        </div>
        <div class="danger-actions">
          <button class="primary" data-detail="${e.id}">
            投稿詳細を確認
          </button>
        </div>
      </article>
    `).join(``):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`}function N(){b(`#bags-table`).innerHTML=v.map(e=>`
    <tr>
      <td>${F(e.date)}</td>
      <td><span class="table-place">${F(e.place)}</span></td>
      <td>${e.count}袋</td>
      <td>${F(e.reporter)}</td>
      <td>${w(e.status===`回収済み`?`回収済み`:`未対応`)}</td>
      <td>
        ${e.status===`未回収`?`<button class="mini-btn" data-bag="${e.id}">回収済みにする</button>`:`—`}
      </td>
    </tr>
  `).join(``)}function P(){b(`#notice-list`).innerHTML=y.map(e=>`
    <article class="notice-item">
      <small>${F(e.date)}</small>
      <div>
        <span class="category-label">${F(e.category)}</span>
      </div>
      <strong>${F(e.title)}</strong>
      <p>${F(e.body)}</p>
    </article>
  `).join(``)}function F(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function I(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function R(e){let t=_.find(t=>t.id===Number(e));if(!t)return;let n=``;t.dbPostId&&(n=`
      <dt>回収者</dt>
      <dd>${F(t.collectorName||`未回収`)}</dd>
      <dt>回収日時</dt>
      <dd>${F(t.collectedAt||`未回収`)}</dd>
    `);let r=``;r=t.dbPostId?t.collectionStatus===`回収済み`?`<button class="outline" data-uncollect-post="${t.id}">未回収に戻す</button>`:`<button class="primary" data-collect-post="${t.id}">回収済みにする</button>`:`
      <button class="outline" data-status="${t.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${t.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${t.id}" data-next="回収済み">回収済みにする</button>
    `,b(`#detail-content`).innerHTML=`
    <h2>投稿詳細 #${t.id}</h2>
    <div class="detail-photo">
  ${t.photoUrl?`<img
        src="${F(t.photoUrl)}"
        alt="投稿されたごみの写真"
        class="w-36 h-28 object-cover rounded border"
        loading="lazy"
      >`:`<div class="w-36 h-28 bg-slate-200 flex items-center justify-center rounded border text-slate-500 text-sm">
        画像なし
      </div>`}
</div>
    <dl class="detail-fields">
      <dt>投稿日時</dt>
      <dd>${F(t.date)}</dd>

      <dt>場所</dt>
      <dd>${F(t.place)}</dd>

      <dt>ごみ情報</dt>
      <dd>${F(t.type)}</dd>

      <dt>優先度</dt>
      <dd>${T(t.priority)}</dd>

      <dt>状態</dt>
      <dd>${w(t.status)}</dd>

      ${n}

      <dt>コメント</dt>
      <dd>${F(t.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${t.danger?`危険物の疑い（要目視確認）`:`危険物判定なし`}</dd>
    </dl>

    <div class="dialog-actions">
      ${r}
    </div>
  `,b(`#detail-dialog`).showModal()}function z(e){x(`.view`).forEach(e=>e.classList.add(`hidden`));let t=b(`#${e}-view`);t&&t.classList.remove(`hidden`),x(`.nav-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.view===e));let n={dashboard:`ダッシュボード`,reports:`ごみ投稿管理`,danger:`危険物確認`,bags:`ごみ袋回収管理`,notices:`お知らせ管理`,cleaning:`清掃計画`};b(`#page-title`).textContent=n[e]||`管理画面`,e===`reports`&&A(),e===`dashboard`&&p&&setTimeout(()=>p.invalidateSize(),80),window.scrollTo({top:0,behavior:`smooth`})}async function B(t,n){if(!t?.dbPostId)E(`実際の投稿が見つかりません。`);else if(!u||!l.includes(u.uid))E(`管理者権限がありません。`);else if(confirm(n?`この投稿を回収済みにしますか？`:`この投稿を未回収に戻しますか？`))try{if(n){let n=await f();await e(s,{postId:t.dbPostId,collectorId:n})}else await o(s,{postId:t.dbPostId});b(`#detail-dialog`).close(),await H(!1),E(n?`投稿を回収済みに更新しました。`:`投稿を未回収に戻しました。`)}catch(e){console.error(`回収状態更新エラー:`,e),E(n?`回収済みへの更新に失敗しました。`:`未回収への更新に失敗しました。`)}}document.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-view]`);t&&z(t.dataset.view);let r=e.target.closest(`[data-goto]`);r&&z(r.dataset.goto);let i=e.target.closest(`[data-detail]`);i&&R(i.dataset.detail);let a=e.target.closest(`[data-collect-post]`);if(a){await B(_.find(e=>e.id===Number(a.dataset.collectPost)),!0);return}let o=e.target.closest(`[data-uncollect-post]`);if(o){await B(_.find(e=>e.id===Number(o.dataset.uncollectPost)),!1);return}let c=e.target.closest(`[data-delete-post]`);if(c){let e=_.find(e=>e.id===Number(c.dataset.deletePost));if(!e||!e.dbPostId){E(`削除対象の投稿が見つかりません。`);return}if(!confirm(`この投稿を削除しますか？関連する通知も削除されます。`))return;try{await n(s,{postId:e.dbPostId}),await H(!1),E(`投稿を削除しました。`)}catch(e){console.error(`投稿削除エラー:`,e),E(`投稿の削除に失敗しました。`)}return}let l=e.target.closest(`[data-status]`);if(l){let e=_.find(e=>e.id===Number(l.dataset.status));e&&!e.dbPostId&&(e.status=l.dataset.next,b(`#detail-dialog`).close(),V(),E(`投稿 #${e.id} を「${e.status}」に更新しました`));return}let u=e.target.closest(`[data-bag]`);if(u){let e=v.find(e=>e.id===Number(u.dataset.bag));e&&(e.status=`回収済み`,N(),D(),E(`ごみ袋を回収済みに更新しました`))}}),b(`#report-search`).addEventListener(`input`,A),b(`#status-filter`).addEventListener(`change`,A),b(`#priority-filter`).addEventListener(`change`,A);function V(){D(),k(),A(),j(),M(),N()}b(`#notice-form`).addEventListener(`submit`,e=>{e.preventDefault(),y.unshift({title:b(`#notice-title`).value.trim(),category:b(`#notice-category`).value,body:b(`#notice-body`).value.trim(),date:new Date().toLocaleDateString(`ja-JP`)}),P(),e.target.reset(),E(`お知らせをデモ画面に追加しました`)}),b(`#export-btn`).addEventListener(`click`,()=>{let e=[[`投稿ID`,`投稿日時`,`場所`,`ごみ情報`,`コメント`,`優先度`,`状態`,`回収者`,`回収日時`],..._.map(e=>[e.dbPostId||e.id,e.date,e.place,e.type,e.comment,e.priority,e.status,e.collectorName||``,e.collectedAt||``])].map(e=>e.map(e=>`"${String(e).replaceAll(`"`,`""`)}"`).join(`,`)).join(`\r
`),t=new Blob([`﻿`+e],{type:`text/csv;charset=utf-8;`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`kaigan_reports.csv`,r.click(),URL.revokeObjectURL(n),E(`投稿一覧のCSVを書き出しました`)}),b(`#today-label`).textContent=new Date().toLocaleDateString(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,weekday:`short`}),V(),P(),g(),H();async function H(e=!0){console.log(`[Data Connect] 投稿取得を開始`);try{let t=(await r(s)).data?.garbagePosts??[];console.log(`[Data Connect] 取得件数:`,t.length),console.log(`[Data Connect] 取得データ:`,t),_.splice(0,_.length,...t.map((e,t)=>{let n=e.collectionStatus===`回収済み`;return{id:t+1,dbPostId:e.postId,date:I(e.postedAt),place:`${Number(e.latitude).toFixed(5)}, ${Number(e.longitude).toFixed(5)}`,type:e.aiResult||`ごみ投稿`,comment:e.comment||``,priority:e.hazardous?`高`:`中`,status:n?`回収済み`:`未対応`,collectionStatus:e.collectionStatus,collectorName:e.collector?.displayName||(n?`管理者`:``),collectedAt:I(e.collectedAt),danger:!!e.hazardous,age:e.user?.displayName||`投稿者不明`,icon:e.hazardous?`⚠`:`🗑️`,photoUrl:e.photoUrl,latitude:e.latitude,longitude:e.longitude}})),V(),e&&E(`実際の投稿を ${t.length} 件読み込みました`)}catch(t){console.error(`[Data Connect] 投稿取得エラー:`,t),e&&E(`投稿データを読み込めませんでした。`)}}