import"../../modulepreload-polyfill-P2Xu9kJm.js";import{c as e,g as t,i as n,o as r,p as i,s as a,u as o}from"../../index.esm-Drwa7HtR.js";import{n as s,t as c}from"../../firebase-BM0WpXDR.js";var l=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],u=await new Promise(e=>{let t=i(c,n=>{t(),e(n)})});if(!u||!l.includes(u.uid))throw alert(`管理者権限がありません。`),await t(c),location.replace(`./login.html`),Error(`管理者権限がありません。`);var d=null;async function f(){if(d)return d;console.log(`管理者UID:`,u.uid);let e=await a(s);console.log(`ListUsers取得結果:`,e),console.log(`ListUsersのdata:`,e.data),console.log(`ListUsersのusers:`,e.data?.users);let t=e.data?.users??[];console.log(`========== 管理者照合デバッグ ==========`),console.log(`Firebase UID:`,u.uid),console.log(`取得ユーザー数:`,t.length),t.forEach((e,t)=>{console.log(`ユーザー ${t+1}:`,{userId:e.userId,displayName:e.displayName,userType:e.userType,firebaseUid:e.firebaseUid})});let n=t.find(e=>e.firebaseUid===u.uid&&e.userType===`admin`);if(console.log(`照合対象ユーザー:`,n),!n?.userId)throw Error(`Firebase UIDに対応するDBユーザーが見つかりません。`);return d=n.userId,console.log(`DB管理者ユーザーを確認:`,d),d}document.getElementById(`logout-button`)?.addEventListener(`click`,async()=>{if(confirm(`ログアウトしますか？`))try{await t(c),location.replace(`./login.html`)}catch(e){console.error(`ログアウトエラー:`,e),alert(`ログアウトに失敗しました。`)}});var p=null,m=null,h=null,g=null,_=null,ee=[`危険`,`注射器`,`針`,`ガラス`,`割れ`,`薬品`,`刃物`,`バッテリー`,`医療`];function v(e){if(e.danger===!0)return!0;let t=`${e.comment||``} ${e.type||``}`;return ee.some(e=>t.includes(e))}function y(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s||1e-12)+o&&(r=!r)}return r}function b(e,t,n){if(!n||!n.length||!y(e,t,n[0]))return!1;for(let r=1;r<n.length;r++)if(y(e,t,n[r]))return!1;return!0}function x(e,t){if(!m||!Array.isArray(m.features))return!1;for(let n of m.features){let r=n?.geometry;if(r){if(r.type===`Polygon`&&b(t,e,r.coordinates))return!0;if(r.type===`MultiPolygon`){for(let n of r.coordinates)if(b(t,e,n))return!0}}}return!1}function S(e){if(!e)return`日時不明`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function C(e){if(!e)return`日時不明`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`日時不明`;let n=Math.floor(Math.max(0,Date.now()-t.getTime())/6e4),r=Math.floor(n/60),i=Math.floor(r/24);return i>0?`${i}日${r%24}時間`:r>0?`${r}時間${n%60}分`:`${n}分`}function w(e,t){let n=document.createElement(`div`);n.style.minWidth=`190px`,n.style.maxWidth=`250px`,n.style.color=`#0f172a`,e.postedAt||e.date;let r=t?`⚠️ 危険物投稿`:`ごみ投稿`,i=e.postedAt?S(e.postedAt):e.date||`日時不明`,a=e.postedAt?C(e.postedAt):`日時不明`;return n.innerHTML=`
    <strong style="color:${t?`#9333ea`:`#ea580c`};">
      ${r}
    </strong>

    <p style="margin:5px 0;font-size:12px;">
      投稿日時：${J(i)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      経過時間：${J(a)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      投稿者：${J(e.age||`投稿者不明`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      内容：${J(e.comment||e.type||`詳細なし`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      回収状況：${J(e.collectionStatus||e.status||`未設定`)}
    </p>

    ${e.photoUrl?`<img
            src="${J(e.photoUrl)}"
            alt="投稿写真"
            style="display:block;max-width:210px;max-height:140px;margin-top:8px;border-radius:6px;object-fit:cover;"
          >`:``}
  `,n}function T(){if(!p||!h||!g||!_||(h.clearLayers(),g.clearLayers(),_.clearLayers(),!m))return;let e=E.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude);return Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180}),t=e.filter(e=>(e.collectionStatus||e.status)!==`回収済み`&&x(Number(e.latitude),Number(e.longitude))),n=new Map;t.forEach(e=>{let t=Number(e.latitude),r=Number(e.longitude),i=`${Math.floor(r/.0022)}_${Math.floor(t/.0018)}`;n.has(i)||n.set(i,{count:0,sumLat:0,sumLng:0});let a=n.get(i);a.count++,a.sumLat+=t,a.sumLng+=r});let r=1;n.forEach(e=>{let t=e.count,n=e.sumLat/t,i=e.sumLng/t,a=t>=3,o=a?`#ef4444`:`#facc15`,s=a?`#dc2626`:`#eab308`,c=a?`優先清掃エリア（ごみ多め）`:`清掃推奨エリア（ごみ少なめ）`;L.circle([n,i],{radius:160,color:s,fillColor:o,fillOpacity:a?.6:.55,weight:2}).bindPopup(`
        <strong>推奨清掃ゾーン #${r++}</strong><br>
        未回収ごみ：${t}件<br>
        ${c}
      `).addTo(h)}),t.filter(v).forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).bindPopup(`
          <strong style="color:#9333ea;">
            ⚠️ 危険物要注意区域
          </strong><br>
          ${J(e.comment||`危険物報告あり`)}
        `).addTo(g);let r=L.divIcon({className:``,html:`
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
        `,iconSize:[36,36],iconAnchor:[18,18]});L.marker([t,n],{icon:r,zIndexOffset:1e3}).bindPopup(w(e,!0)).addTo(_)});let i=L.divIcon({className:``,html:`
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
    `,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});e.forEach(e=>{let t=e.collectionStatus||e.status;v(e)&&t!==`回収済み`||L.marker([Number(e.latitude),Number(e.longitude)],{icon:i}).bindPopup(w(e,!1)).addTo(_)});let a=document.getElementById(`post-map-status`);a&&(a.textContent=`地図表示中：海岸区域・未回収投稿 ${t.length}件・清掃推奨エリア ${n.size}か所`)}function te(){let e=document.getElementById(`post-map`),t=document.getElementById(`post-map-status`);!e||!window.L?t&&(t.textContent=`地図ライブラリを読み込めませんでした。`):p?(p.invalidateSize(),T()):(p=L.map(`post-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(p),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(p),h=L.layerGroup().addTo(p),g=L.layerGroup().addTo(p),_=L.layerGroup().addTo(p),fetch(`./coastal_zones.geojson?v=2`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`海岸区域GeoJSONの形式が不正です。`);m=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(p),console.log(`[管理者地図] 海岸区域読み込み完了:`,e.features.length),T()}).catch(e=>{console.error(`[管理者地図] 海岸区域GeoJSON読み込みエラー:`,e),t&&(t.textContent=`海岸区域データを読み込めませんでした。`)}),fetch(`../Untitled.geojson`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(!e||e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`ごみ置き場GeoJSONの形式が不正です。`);let t=L.divIcon({className:``,html:`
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
        `,iconSize:[32,32],iconAnchor:[16,16]});L.geoJSON(e,{pointToLayer:(e,n)=>L.marker(n,{icon:t}),onEachFeature:(e,t)=>{let n=e.properties||{},r=J(n.name||n.名称||n.title||`ごみ置き場`),i=n.description,a=i&&typeof i==`object`?i.value||``:i||`詳細情報は登録されていません。`;t.bindPopup(`
            <strong>${r}</strong><br>
            ${J(a)}
          `)}}).addTo(p),console.log(`[管理者地図] ごみ置き場読み込み完了:`,e.features.length)}).catch(e=>{console.warn(`[管理者地図] ごみ置き場GeoJSON読み込みエラー:`,e)}),setTimeout(()=>{p&&(p.invalidateSize(),T())},300))}var E=[{id:1,date:`2026/10/12 09:42`,place:`藤沢市・海岸西側`,type:`注射器のような物`,comment:`砂浜に落ちている。直接触れていない。`,priority:`高`,status:`未対応`,danger:!0,age:`12分前`,icon:`⚠`},{id:2,date:`2026/10/12 09:18`,place:`茅ヶ崎市・中央付近`,type:`漂着プラスチック`,comment:`ペットボトルや包装材がまとまっている。`,priority:`中`,status:`未対応`,danger:!1,age:`36分前`,icon:`♻`},{id:3,date:`2026/10/12 08:55`,place:`平塚市・東側`,type:`ごみ袋の集積`,comment:`指定置き場に袋が4つあります。`,priority:`中`,status:`対応中`,danger:!1,age:`59分前`,icon:`▤`},{id:4,date:`2026/10/12 08:31`,place:`鎌倉市・海岸付近`,type:`毒性生物の疑い`,comment:`青い生物が複数打ち上がっている。`,priority:`高`,status:`未対応`,danger:!0,age:`1時間23分前`,icon:`⚠`},{id:5,date:`2026/10/11 16:20`,place:`逗子市・海岸中央`,type:`流木・大型ごみ`,comment:`人力での回収が難しそうです。`,priority:`中`,status:`未対応`,danger:!1,age:`昨日`,icon:`🪵`},{id:6,date:`2026/10/11 14:05`,place:`大磯町・西側`,type:`空き缶・包装材`,comment:`少量の散乱ごみです。`,priority:`低`,status:`回収済み`,danger:!1,age:`昨日`,icon:`♻`}],D=[{id:1,date:`2026/10/12 08:50`,place:`茅ヶ崎市・第3置き場`,count:4,reporter:`ビーチクリーン湘南`,status:`未回収`},{id:2,date:`2026/10/12 08:15`,place:`藤沢市・第2置き場`,count:7,reporter:`個人ボランティア`,status:`未回収`},{id:3,date:`2026/10/11 15:40`,place:`平塚市・第1置き場`,count:3,reporter:`湘南美化グループ`,status:`未回収`},{id:4,date:`2026/10/11 11:20`,place:`鎌倉市・第4置き場`,count:5,reporter:`海岸清掃チーム`,status:`回収済み`}],O=[{title:`危険な漂着生物に注意`,category:`安全情報`,body:`海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。`,date:`2026/10/12`},{title:`週末のビーチクリーン参加者募集`,category:`ボランティア募集`,body:`週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。`,date:`2026/10/10`}],k=e=>document.querySelector(e),A=e=>[...document.querySelectorAll(e)],j=e=>e===`回収済み`?`done`:e===`対応中`?`progress`:`unresolved`,M=e=>e===`高`?`high`:e===`中`?`medium`:`low`;function N(e){return`<span class="status-pill ${j(e)}">${J(e)}</span>`}function P(e){return`<span class="priority-pill ${M(e)}">優先度 ${J(e)}</span>`}function F(e){let t=k(`#toast`);t&&(t.textContent=e,t.classList.add(`show`),clearTimeout(F.timer),F.timer=setTimeout(()=>{t.classList.remove(`show`)},2400))}function I(){k(`#stat-open`).textContent=E.filter(e=>e.status!==`回収済み`).length,k(`#stat-danger`).textContent=E.filter(e=>e.danger&&e.status!==`回収済み`).length,k(`#stat-bags`).textContent=D.filter(e=>e.status===`未回収`).length,k(`#stat-today`).textContent=E.filter(e=>e.date.startsWith(`2026/10/12`)).length,k(`#nav-report-count`).textContent=E.filter(e=>e.status===`未対応`).length}var R=new Set,z=!1;function B(){let e=document.querySelector(`#selected-post-count`),t=document.querySelector(`#bulk-delete-posts`);if(!e||!t)return;let n=new Set(E.filter(e=>e.dbPostId).map(e=>String(e.dbPostId)));for(let e of R)n.has(e)||R.delete(e);e.textContent=`${R.size}件選択中`,t.disabled=z||R.size===0}function V(e,t=!1){let n=``;return e.dbPostId&&(n=e.collectionStatus===`回収済み`?`<button class="mini-btn" data-uncollect-post="${e.id}">未回収に戻す</button>`:`<button class="mini-btn" data-collect-post="${e.id}">回収済みにする</button>`),`
    <tr>
      <td>
        ${!t&&e.dbPostId?`<input type="checkbox" data-select-post="${J(e.dbPostId)}" ${R.has(String(e.dbPostId))?`checked`:``} aria-label="投稿を選択">`:``}
        ${J(e.date)}
      </td>
      <td>
        <span class="table-place">${J(e.place)}</span>
        <span class="table-sub">${e.dbPostId?`実際の投稿`:`デモ位置情報`}</span>
      </td>
      <td>
        <span class="table-tag">${J(e.icon)} ${J(e.type)}</span>
      </td>
      <td>${P(e.priority)}</td>
      <td>${N(e.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${e.id}">詳細・対応</button>
        ${n}
        ${e.dbPostId?`<button class="mini-btn" data-delete-post="${e.id}">削除</button>`:``}
      </td>
    </tr>
  `}function H(){k(`#recent-table`).innerHTML=E.slice(0,4).map(e=>V(e,!0)).join(``)}function U(){let e=k(`#report-search`).value.toLowerCase(),t=k(`#status-filter`).value,n=k(`#priority-filter`).value,r=E.filter(r=>`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(e)&&(t===`all`||r.status===t)&&(n===`all`||r.priority===n));k(`#reports-table`).innerHTML=r.length?r.map(e=>V(e)).join(``):`<tr><td colspan="6">該当する投稿はありません。</td></tr>`}function W(){let e=E.filter(e=>e.status!==`回収済み`).sort((e,t)=>({高:0,中:1,低:2})[e.priority]-{高:0,中:1,低:2}[t.priority]).slice(0,3);k(`#priority-list`).innerHTML=e.map(e=>`
    <div class="priority-item">
      <div class="priority-symbol ${e.danger?`danger`:`warn`}">
        ${e.danger?`!`:`●`}
      </div>
      <div class="priority-text">
        <strong>${J(e.type)}</strong>
        <small>${J(e.place)} ・ ${J(e.age)}</small>
      </div>
      ${P(e.priority)}
    </div>
  `).join(``)}function G(){let e=E.filter(e=>e.danger&&e.status!==`回収済み`);k(`#danger-cards`).innerHTML=e.length?e.map(e=>`
      <article class="danger-card">
        <div class="danger-card-top">
          ${P(e.priority)}
          <span class="table-sub">${J(e.date)}</span>
        </div>
        <h3>⚠ ${J(e.type)}</h3>
        <p>${J(e.comment)}</p>
        <div class="danger-meta">
          場所：${J(e.place)} / AI判定：危険物の疑い
        </div>
        <div class="danger-actions">
          <button class="primary" data-detail="${e.id}">
            投稿詳細を確認
          </button>
        </div>
      </article>
    `).join(``):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`}function K(){k(`#bags-table`).innerHTML=D.map(e=>`
    <tr>
      <td>${J(e.date)}</td>
      <td><span class="table-place">${J(e.place)}</span></td>
      <td>${e.count}袋</td>
      <td>${J(e.reporter)}</td>
      <td>${N(e.status===`回収済み`?`回収済み`:`未対応`)}</td>
      <td>
        ${e.status===`未回収`?`<button class="mini-btn" data-bag="${e.id}">回収済みにする</button>`:`—`}
      </td>
    </tr>
  `).join(``)}function q(){k(`#notice-list`).innerHTML=O.map(e=>`
    <article class="notice-item">
      <small>${J(e.date)}</small>
      <div>
        <span class="category-label">${J(e.category)}</span>
      </div>
      <strong>${J(e.title)}</strong>
      <p>${J(e.body)}</p>
    </article>
  `).join(``)}function J(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Y(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function ne(e){let t=E.find(t=>t.id===Number(e));if(!t)return;let n=``;t.dbPostId&&(n=`
      <dt>回収者</dt>
      <dd>${J(t.collectorName||`未回収`)}</dd>
      <dt>回収日時</dt>
      <dd>${J(t.collectedAt||`未回収`)}</dd>
    `);let r=``;r=t.dbPostId?t.collectionStatus===`回収済み`?`<button class="outline" data-uncollect-post="${t.id}">未回収に戻す</button>`:`<button class="primary" data-collect-post="${t.id}">回収済みにする</button>`:`
      <button class="outline" data-status="${t.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${t.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${t.id}" data-next="回収済み">回収済みにする</button>
    `,k(`#detail-content`).innerHTML=`
    <h2>投稿詳細 #${t.id}</h2>
    <div class="detail-photo">
  ${t.photoUrl?`<img
        src="${J(t.photoUrl)}"
        alt="投稿されたごみの写真"
        class="w-36 h-28 object-cover rounded border"
        loading="lazy"
      >`:`<div class="w-36 h-28 bg-slate-200 flex items-center justify-center rounded border text-slate-500 text-sm">
        画像なし
      </div>`}
</div>
    <dl class="detail-fields">
      <dt>投稿日時</dt>
      <dd>${J(t.date)}</dd>

      <dt>場所</dt>
      <dd>${J(t.place)}</dd>

      <dt>ごみ情報</dt>
      <dd>${J(t.type)}</dd>

      <dt>優先度</dt>
      <dd>${P(t.priority)}</dd>

      <dt>状態</dt>
      <dd>${N(t.status)}</dd>

      ${n}

      <dt>コメント</dt>
      <dd>${J(t.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${t.danger?`危険物の疑い（要目視確認）`:`危険物判定なし`}</dd>
    </dl>

    <div class="dialog-actions">
      ${r}
    </div>
  `,k(`#detail-dialog`).showModal()}function X(e){A(`.view`).forEach(e=>e.classList.add(`hidden`));let t=k(`#${e}-view`);t&&t.classList.remove(`hidden`),A(`.nav-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.view===e));let n={dashboard:`ダッシュボード`,reports:`ごみ投稿管理`,danger:`危険物確認`,bags:`ごみ袋回収管理`,notices:`お知らせ管理`,cleaning:`清掃計画`};k(`#page-title`).textContent=n[e]||`管理画面`,e===`reports`&&U(),e===`dashboard`&&p&&setTimeout(()=>p.invalidateSize(),80),window.scrollTo({top:0,behavior:`smooth`})}async function Z(t,n){if(!t?.dbPostId)F(`実際の投稿が見つかりません。`);else if(!u||!l.includes(u.uid))F(`管理者権限がありません。`);else if(confirm(n?`この投稿を回収済みにしますか？`:`この投稿を未回収に戻しますか？`))try{if(n){let n=await f();await e(s,{postId:t.dbPostId,collectorId:n})}else await o(s,{postId:t.dbPostId});k(`#detail-dialog`).close(),await $(!1),F(n?`投稿を回収済みに更新しました。`:`投稿を未回収に戻しました。`)}catch(e){console.error(`回収状態更新エラー:`,e),F(n?`回収済みへの更新に失敗しました。`:`未回収への更新に失敗しました。`)}}document.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-view]`);t&&X(t.dataset.view);let r=e.target.closest(`[data-goto]`);r&&X(r.dataset.goto);let i=e.target.closest(`[data-detail]`);i&&ne(i.dataset.detail);let a=e.target.closest(`[data-collect-post]`);if(a){await Z(E.find(e=>e.id===Number(a.dataset.collectPost)),!0);return}let o=e.target.closest(`[data-uncollect-post]`);if(o){await Z(E.find(e=>e.id===Number(o.dataset.uncollectPost)),!1);return}let c=e.target.closest(`[data-delete-post]`);if(c){let e=E.find(e=>e.id===Number(c.dataset.deletePost));if(!e||!e.dbPostId){F(`削除対象の投稿が見つかりません。`);return}if(!confirm(`この投稿を削除しますか？関連する通知も削除されます。`))return;try{await n(s,{postId:e.dbPostId}),await $(!1),F(`投稿を削除しました。`)}catch(e){console.error(`投稿削除エラー:`,e),F(`投稿の削除に失敗しました。`)}return}let l=e.target.closest(`[data-status]`);if(l){let e=E.find(e=>e.id===Number(l.dataset.status));e&&!e.dbPostId&&(e.status=l.dataset.next,k(`#detail-dialog`).close(),Q(),F(`投稿 #${e.id} を「${e.status}」に更新しました`));return}let u=e.target.closest(`[data-bag]`);if(u){let e=D.find(e=>e.id===Number(u.dataset.bag));e&&(e.status=`回収済み`,K(),I(),F(`ごみ袋を回収済みに更新しました`))}}),document.addEventListener(`change`,e=>{let t=e.target.closest(`[data-select-post]`);if(!t)return;let n=String(t.dataset.selectPost);t.checked?R.add(n):R.delete(n),B()}),document.querySelector(`#clear-post-selection`)?.addEventListener(`click`,()=>{R.clear(),U(),B()}),document.querySelector(`#bulk-delete-posts`)?.addEventListener(`click`,async()=>{if(z)return;let e=E.filter(e=>e.dbPostId&&R.has(String(e.dbPostId)));if(e.length===0){F(`削除対象の投稿がありません。`);return}if(!confirm(`選択した${e.length}件の投稿を削除しますか？\nこの操作は取り消せません。`))return;z=!0,B();let t=0,r=0;try{for(let i of e)try{await n(s,{postId:i.dbPostId}),R.delete(String(i.dbPostId)),t++}catch(e){console.error(`一括削除エラー:`,i.dbPostId,e),r++}await $(!1),alert(`一括削除が終了しました。\n成功：${t}件\n失敗：${r}件`)}catch(e){console.error(`一覧の再読み込みエラー:`,e),alert(`一覧の更新に失敗しました。\n成功：${t}件\n失敗：${r}件`)}finally{z=!1,B()}}),k(`#report-search`).addEventListener(`input`,U),k(`#status-filter`).addEventListener(`change`,U),k(`#priority-filter`).addEventListener(`change`,U);function Q(){I(),H(),U(),W(),G(),K()}k(`#notice-form`).addEventListener(`submit`,e=>{e.preventDefault(),O.unshift({title:k(`#notice-title`).value.trim(),category:k(`#notice-category`).value,body:k(`#notice-body`).value.trim(),date:new Date().toLocaleDateString(`ja-JP`)}),q(),e.target.reset(),F(`お知らせをデモ画面に追加しました`)}),k(`#export-btn`).addEventListener(`click`,()=>{let e=[[`投稿ID`,`投稿日時`,`場所`,`ごみ情報`,`コメント`,`優先度`,`状態`,`回収者`,`回収日時`],...E.map(e=>[e.dbPostId||e.id,e.date,e.place,e.type,e.comment,e.priority,e.status,e.collectorName||``,e.collectedAt||``])].map(e=>e.map(e=>`"${String(e).replaceAll(`"`,`""`)}"`).join(`,`)).join(`\r
`),t=new Blob([`﻿`+e],{type:`text/csv;charset=utf-8;`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`kaigan_reports.csv`,r.click(),URL.revokeObjectURL(n),F(`投稿一覧のCSVを書き出しました`)}),k(`#today-label`).textContent=new Date().toLocaleDateString(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,weekday:`short`}),Q(),q(),te(),$();async function $(e=!0){console.log(`[Data Connect] 投稿取得を開始`);try{let t=(await r(s)).data?.garbagePosts??[];console.log(`[Data Connect] 取得件数:`,t.length),console.log(`[Data Connect] 取得データ:`,t),E.splice(0,E.length,...t.map((e,t)=>{let n=e.collectionStatus===`回収済み`;return{id:t+1,dbPostId:e.postId,date:Y(e.postedAt),place:`${Number(e.latitude).toFixed(5)}, ${Number(e.longitude).toFixed(5)}`,type:e.aiResult||`ごみ投稿`,comment:e.comment||``,priority:e.hazardous?`高`:`中`,status:n?`回収済み`:`未対応`,collectionStatus:e.collectionStatus,collectorName:e.collector?.displayName||(n?`管理者`:``),collectedAt:Y(e.collectedAt),postedAt:e.postedAt,danger:!!e.hazardous,age:e.user?.displayName||`投稿者不明`,icon:e.hazardous?`⚠`:`🗑️`,photoUrl:e.photoUrl,latitude:e.latitude,longitude:e.longitude}})),Q(),T(),e&&F(`実際の投稿を ${t.length} 件読み込みました`)}catch(t){console.error(`[Data Connect] 投稿取得エラー:`,t),e&&F(`投稿データを読み込めませんでした。`)}}