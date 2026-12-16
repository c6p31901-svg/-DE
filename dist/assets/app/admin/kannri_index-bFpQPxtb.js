import"../../modulepreload-polyfill-P2Xu9kJm.js";import{a as e,f as t,h as n,l as r,s as i,u as a,v as o}from"../../index.esm-DKOGHIxP.js";import{n as s}from"../../index.esm-BwWlTdk0.js";import{n as c,r as l,t as u}from"../../firebase-D5uJQEc4.js";var d=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],f=await new Promise(e=>{let t=n(u,n=>{t(),e(n)})});if(!f||!d.includes(f.uid))throw alert(`管理者権限がありません。`),await o(u),location.replace(`./login.html`),Error(`管理者権限がありません。`);var p=null;async function ee(){if(p)return p;console.log(`管理者UID:`,f.uid);let e=await r(c);console.log(`ListUsers取得結果:`,e),console.log(`ListUsersのdata:`,e.data),console.log(`ListUsersのusers:`,e.data?.users);let t=e.data?.users??[];console.log(`========== 管理者照合デバッグ ==========`),console.log(`Firebase UID:`,f.uid),console.log(`取得ユーザー数:`,t.length),t.forEach((e,t)=>{console.log(`ユーザー ${t+1}:`,{userId:e.userId,displayName:e.displayName,userType:e.userType,firebaseUid:e.firebaseUid})});let n=t.find(e=>e.firebaseUid===f.uid&&e.userType===`admin`);if(console.log(`照合対象ユーザー:`,n),!n?.userId)throw Error(`Firebase UIDに対応するDBユーザーが見つかりません。`);return p=n.userId,console.log(`DB管理者ユーザーを確認:`,p),p}document.getElementById(`logout-button`)?.addEventListener(`click`,async()=>{if(confirm(`ログアウトしますか？`))try{await o(u),location.replace(`./login.html`)}catch(e){console.error(`ログアウトエラー:`,e),alert(`ログアウトに失敗しました。`)}});var m=null,h=null,g=null,_=null,v=null,te=[`危険`,`注射器`,`針`,`ガラス`,`割れ`,`薬品`,`刃物`,`バッテリー`,`医療`];function y(e){if(e.danger===!0)return!0;let t=`${e.comment||``} ${e.type||``}`;return te.some(e=>t.includes(e))}function b(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s||1e-12)+o&&(r=!r)}return r}function x(e,t,n){if(!n||!n.length||!b(e,t,n[0]))return!1;for(let r=1;r<n.length;r++)if(b(e,t,n[r]))return!1;return!0}function ne(e,t){if(!h||!Array.isArray(h.features))return!1;for(let n of h.features){let r=n?.geometry;if(r){if(r.type===`Polygon`&&x(t,e,r.coordinates))return!0;if(r.type===`MultiPolygon`){for(let n of r.coordinates)if(x(t,e,n))return!0}}}return!1}function re(e){if(!e)return`日時不明`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function ie(e){if(!e)return`日時不明`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`日時不明`;let n=Math.floor(Math.max(0,Date.now()-t.getTime())/6e4),r=Math.floor(n/60),i=Math.floor(r/24);return i>0?`${i}日${r%24}時間`:r>0?`${r}時間${n%60}分`:`${n}分`}function S(e,t){let n=document.createElement(`div`);n.style.minWidth=`190px`,n.style.maxWidth=`250px`,n.style.color=`#0f172a`,e.postedAt||e.date;let r=t?`⚠️ 危険物投稿`:`ごみ投稿`,i=e.postedAt?re(e.postedAt):e.date||`日時不明`,a=e.postedAt?ie(e.postedAt):`日時不明`;return n.innerHTML=`
    <strong style="color:${t?`#9333ea`:`#ea580c`};">
      ${r}
    </strong>

    <p style="margin:5px 0;font-size:12px;">
      投稿日時：${V(i)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      経過時間：${V(a)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      投稿者：${V(e.age||`投稿者不明`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      内容：${V(e.comment||e.type||`詳細なし`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      回収状況：${V(e.collectionStatus||e.status||`未設定`)}
    </p>

    ${e.photoUrl?`<img
            src="${V(e.photoUrl)}"
            alt="投稿写真"
            style="display:block;max-width:210px;max-height:140px;margin-top:8px;border-radius:6px;object-fit:cover;"
          >`:``}
  `,n}function C(){if(!m||!g||!_||!v||(g.clearLayers(),_.clearLayers(),v.clearLayers(),!h))return;let e=w.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude);return Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180}).filter(e=>(e.collectionStatus||e.status)!==`回収済み`&&ne(Number(e.latitude),Number(e.longitude))),t=new Map;e.forEach(e=>{let n=Number(e.latitude),r=Number(e.longitude),i=`${Math.floor(r/.0022)}_${Math.floor(n/.0018)}`;t.has(i)||t.set(i,{count:0,sumLat:0,sumLng:0});let a=t.get(i);a.count++,a.sumLat+=n,a.sumLng+=r});let n=1;t.forEach(e=>{let t=e.count,r=e.sumLat/t,i=e.sumLng/t,a=t>=3,o=a?`#ef4444`:`#facc15`,s=a?`#dc2626`:`#eab308`,c=a?`優先清掃エリア（ごみ多め）`:`清掃推奨エリア（ごみ少なめ）`;L.circle([r,i],{radius:160,color:s,fillColor:o,fillOpacity:a?.6:.55,weight:2}).bindPopup(`
        <strong>推奨清掃ゾーン #${n++}</strong><br>
        未回収ごみ：${t}件<br>
        ${c}
      `).addTo(g)}),e.filter(y).forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).bindPopup(`
          <strong style="color:#9333ea;">
            ⚠️ 危険物要注意区域
          </strong><br>
          ${V(e.comment||`危険物報告あり`)}
        `).addTo(_);let r=L.divIcon({className:``,html:`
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
        `,iconSize:[36,36],iconAnchor:[18,18]});L.marker([t,n],{icon:r,zIndexOffset:1e3}).bindPopup(S(e,!0)).addTo(v)});let r=L.divIcon({className:``,html:`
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
    `,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});e.forEach(e=>{y(e)||L.marker([Number(e.latitude),Number(e.longitude)],{icon:r}).bindPopup(S(e,!1)).addTo(v)});let i=document.getElementById(`post-map-status`);i&&(i.textContent=`地図表示中：海岸区域・未回収投稿 ${e.length}件・清掃推奨エリア ${t.size}か所`)}function ae(){let e=document.getElementById(`post-map`),t=document.getElementById(`post-map-status`);!e||!window.L?t&&(t.textContent=`地図ライブラリを読み込めませんでした。`):m?(m.invalidateSize(),C()):(m=L.map(`post-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(m),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(m),g=L.layerGroup().addTo(m),_=L.layerGroup().addTo(m),v=L.layerGroup().addTo(m),fetch(`./coastal_zones.geojson?v=2`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`海岸区域GeoJSONの形式が不正です。`);h=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(m),console.log(`[管理者地図] 海岸区域読み込み完了:`,e.features.length),C()}).catch(e=>{console.error(`[管理者地図] 海岸区域GeoJSON読み込みエラー:`,e),t&&(t.textContent=`海岸区域データを読み込めませんでした。`)}),fetch(`../Untitled.geojson`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(!e||e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`ごみ置き場GeoJSONの形式が不正です。`);let t=L.divIcon({className:``,html:`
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
        `,iconSize:[32,32],iconAnchor:[16,16]});L.geoJSON(e,{pointToLayer:(e,n)=>L.marker(n,{icon:t}),onEachFeature:(e,t)=>{let n=e.properties||{},r=V(n.name||n.名称||n.title||`ごみ置き場`),i=n.description,a=i&&typeof i==`object`?i.value||``:i||`詳細情報は登録されていません。`;t.bindPopup(`
            <strong>${r}</strong><br>
            ${V(a)}
          `)}}).addTo(m),console.log(`[管理者地図] ごみ置き場読み込み完了:`,e.features.length)}).catch(e=>{console.warn(`[管理者地図] ごみ置き場GeoJSON読み込みエラー:`,e)}),setTimeout(()=>{m&&(m.invalidateSize(),C())},300))}var w=[{id:1,date:`2026/10/12 09:42`,place:`藤沢市・海岸西側`,type:`注射器のような物`,comment:`砂浜に落ちている。直接触れていない。`,priority:`高`,status:`未対応`,danger:!0,age:`12分前`,icon:`⚠`},{id:2,date:`2026/10/12 09:18`,place:`茅ヶ崎市・中央付近`,type:`漂着プラスチック`,comment:`ペットボトルや包装材がまとまっている。`,priority:`中`,status:`未対応`,danger:!1,age:`36分前`,icon:`♻`},{id:3,date:`2026/10/12 08:55`,place:`平塚市・東側`,type:`ごみ袋の集積`,comment:`指定置き場に袋が4つあります。`,priority:`中`,status:`対応中`,danger:!1,age:`59分前`,icon:`▤`},{id:4,date:`2026/10/12 08:31`,place:`鎌倉市・海岸付近`,type:`毒性生物の疑い`,comment:`青い生物が複数打ち上がっている。`,priority:`高`,status:`未対応`,danger:!0,age:`1時間23分前`,icon:`⚠`},{id:5,date:`2026/10/11 16:20`,place:`逗子市・海岸中央`,type:`流木・大型ごみ`,comment:`人力での回収が難しそうです。`,priority:`中`,status:`未対応`,danger:!1,age:`昨日`,icon:`🪵`},{id:6,date:`2026/10/11 14:05`,place:`大磯町・西側`,type:`空き缶・包装材`,comment:`少量の散乱ごみです。`,priority:`低`,status:`回収済み`,danger:!1,age:`昨日`,icon:`♻`}],T=[{id:1,date:`2026/10/12 08:50`,place:`茅ヶ崎市・第3置き場`,count:4,reporter:`ビーチクリーン湘南`,status:`未回収`},{id:2,date:`2026/10/12 08:15`,place:`藤沢市・第2置き場`,count:7,reporter:`個人ボランティア`,status:`未回収`},{id:3,date:`2026/10/11 15:40`,place:`平塚市・第1置き場`,count:3,reporter:`湘南美化グループ`,status:`未回収`},{id:4,date:`2026/10/11 11:20`,place:`鎌倉市・第4置き場`,count:5,reporter:`海岸清掃チーム`,status:`回収済み`}],E=[{title:`危険な漂着生物に注意`,category:`安全情報`,body:`海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。`,date:`2026/10/12`},{title:`週末のビーチクリーン参加者募集`,category:`ボランティア募集`,body:`週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。`,date:`2026/10/10`}],D=e=>document.querySelector(e),O=e=>[...document.querySelectorAll(e)],oe=e=>e===`回収済み`?`done`:e===`対応中`?`progress`:`unresolved`,se=e=>e===`高`?`high`:e===`中`?`medium`:`low`;function k(e){return`<span class="status-pill ${oe(e)}">${V(e)}</span>`}function A(e){return`<span class="priority-pill ${se(e)}">優先度 ${V(e)}</span>`}function j(e){let t=D(`#toast`);t&&(t.textContent=e,t.classList.add(`show`),clearTimeout(j.timer),j.timer=setTimeout(()=>{t.classList.remove(`show`)},2400))}function M(){D(`#stat-open`).textContent=w.filter(e=>e.status!==`回収済み`).length,D(`#stat-danger`).textContent=w.filter(e=>e.danger&&e.status!==`回収済み`).length,D(`#stat-bags`).textContent=T.filter(e=>e.status===`未回収`).length,D(`#stat-today`).textContent=w.filter(e=>e.date.startsWith(`2026/10/12`)).length,D(`#nav-report-count`).textContent=w.filter(e=>e.status===`未対応`).length}var N=new Set,P=!1;function F(){let e=document.querySelector(`#selected-post-count`),t=document.querySelector(`#bulk-delete-posts`);if(!e||!t)return;let n=new Set(w.filter(e=>e.dbPostId).map(e=>String(e.dbPostId)));for(let e of N)n.has(e)||N.delete(e);e.textContent=`${N.size}件選択中`,t.disabled=P||N.size===0}function I(e,t=!1){let n=``;return e.dbPostId&&(n=e.collectionStatus===`回収済み`?`<button class="mini-btn" data-uncollect-post="${e.id}">未回収に戻す</button>`:`<button class="mini-btn" data-collect-post="${e.id}">回収済みにする</button>`),`
    <tr>
      <td>
        ${!t&&e.dbPostId?`<input type="checkbox" data-select-post="${V(e.dbPostId)}" ${N.has(String(e.dbPostId))?`checked`:``} aria-label="投稿を選択">`:``}
        ${V(e.date)}
      </td>
      <td>
        <span class="table-place">${V(e.place)}</span>
        <span class="table-sub">${e.dbPostId?`実際の投稿`:`デモ位置情報`}</span>
      </td>
      <td>
        <span class="table-tag">${V(e.icon)} ${V(e.type)}</span>
      </td>
      <td>${A(e.priority)}</td>
      <td>${k(e.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${e.id}">詳細・対応</button>
        ${n}
        ${e.dbPostId?`<button class="mini-btn" data-delete-post="${e.id}">削除</button>`:``}
      </td>
    </tr>
  `}function ce(){D(`#recent-table`).innerHTML=w.slice(0,4).map(e=>I(e,!0)).join(``)}function R(){let e=D(`#report-search`).value.toLowerCase(),t=D(`#status-filter`).value,n=D(`#priority-filter`).value,r=w.filter(r=>`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(e)&&(t===`all`||r.status===t)&&(n===`all`||r.priority===n));D(`#reports-table`).innerHTML=r.length?r.map(e=>I(e)).join(``):`<tr><td colspan="6">該当する投稿はありません。</td></tr>`}function le(){let e=w.filter(e=>e.status!==`回収済み`).sort((e,t)=>({高:0,中:1,低:2})[e.priority]-{高:0,中:1,低:2}[t.priority]).slice(0,3);D(`#priority-list`).innerHTML=e.map(e=>`
    <div class="priority-item">
      <div class="priority-symbol ${e.danger?`danger`:`warn`}">
        ${e.danger?`!`:`●`}
      </div>
      <div class="priority-text">
        <strong>${V(e.type)}</strong>
        <small>${V(e.place)} ・ ${V(e.age)}</small>
      </div>
      ${A(e.priority)}
    </div>
  `).join(``)}function ue(){let e=w.filter(e=>e.danger&&e.status!==`回収済み`);D(`#danger-cards`).innerHTML=e.length?e.map(e=>`
      <article class="danger-card">
        <div class="danger-card-top">
          ${A(e.priority)}
          <span class="table-sub">${V(e.date)}</span>
        </div>
        <h3>⚠ ${V(e.type)}</h3>
        <p>${V(e.comment)}</p>
        <div class="danger-meta">
          場所：${V(e.place)} / AI判定：危険物の疑い
        </div>
        <div class="danger-actions">
          <button class="primary" data-detail="${e.id}">
            投稿詳細を確認
          </button>
        </div>
      </article>
    `).join(``):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`}function z(){D(`#bags-table`).innerHTML=T.map(e=>`
    <tr>
      <td>${V(e.date)}</td>
      <td><span class="table-place">${V(e.place)}</span></td>
      <td>${e.count}袋</td>
      <td>${V(e.reporter)}</td>
      <td>${k(e.status===`回収済み`?`回収済み`:`未対応`)}</td>
      <td>
        ${e.status===`未回収`?`<button class="mini-btn" data-bag="${e.id}">回収済みにする</button>`:`—`}
      </td>
    </tr>
  `).join(``)}function B(){D(`#notice-list`).innerHTML=E.map(e=>`
    <article class="notice-item">
      <small>${V(e.date)}</small>
      <div>
        <span class="category-label">${V(e.category)}</span>
      </div>
      <strong>${V(e.title)}</strong>
      <p>${V(e.body)}</p>
    </article>
  `).join(``)}function V(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function H(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}async function de(e){let t=D(`#ai-image-status`),n=D(`#ai-result-image`);if(t&&n)try{let r=await s(l,`getGarbageImage`)({postId:String(e).replace(/-/g,``),imageType:`result`});if(console.log(`AI判定画像の取得結果:`,{fields:Object.keys(r.data||{})}),!t.isConnected||!n.isConnected)return;let i=r.data?.imageUrl;if(!i){t.textContent=`AI判定画像がありません`;return}n.onload=()=>{n.style.display=`block`,t.textContent=`AI判定結果`},n.onerror=()=>{n.style.display=`none`,t.textContent=`AI判定画像を表示できませんでした`},n.src=i}catch(e){console.error(`AI判定画像取得エラー:`,e),t.isConnected&&(t.textContent=e.code===`functions/not-found`?`AI判定画像が保存されていません`:`AI判定画像を取得できませんでした`)}}function fe(e){let t=w.find(t=>t.id===Number(e));if(!t)return;let n=``;t.dbPostId&&(n=`
      <dt>回収者</dt>
      <dd>${V(t.collectorName||`未回収`)}</dd>
      <dt>回収日時</dt>
      <dd>${V(t.collectedAt||`未回収`)}</dd>
    `);let r=``;r=t.dbPostId?t.collectionStatus===`回収済み`?`<button class="outline" data-uncollect-post="${t.id}">未回収に戻す</button>`:`<button class="primary" data-collect-post="${t.id}">回収済みにする</button>`:`
      <button class="outline" data-status="${t.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${t.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${t.id}" data-next="回収済み">回収済みにする</button>
    `,D(`#detail-content`).innerHTML=`
    <h2>投稿詳細 #${t.id}</h2>
    <div class="detail-photo">
  ${t.photoUrl?`<img
        src="${V(t.photoUrl)}"
        alt="投稿されたごみの写真"
        class="w-36 h-28 object-cover rounded border"
        loading="lazy"
      >`:`<div class="w-36 h-28 bg-slate-200 flex items-center justify-center rounded border text-slate-500 text-sm">
        画像なし
      </div>`}
</div>
        ${t.dbPostId?`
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
    `:``}
    <dl class="detail-fields">
      <dt>投稿日時</dt>
      <dd>${V(t.date)}</dd>

      <dt>場所</dt>
      <dd>${V(t.place)}</dd>

      <dt>ごみ情報</dt>
      <dd>${V(t.type)}</dd>

      <dt>優先度</dt>
      <dd>${A(t.priority)}</dd>

      <dt>状態</dt>
      <dd>${k(t.status)}</dd>

      ${n}

      <dt>コメント</dt>
      <dd>${V(t.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${t.danger?`危険物の疑い（要目視確認）`:`危険物判定なし`}</dd>
    </dl>

    <div class="dialog-actions">
      ${r}
    </div>
  `,D(`#detail-dialog`).showModal(),t.dbPostId&&de(t.dbPostId)}function U(e){O(`.view`).forEach(e=>e.classList.add(`hidden`));let t=D(`#${e}-view`);t&&t.classList.remove(`hidden`),O(`.nav-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.view===e));let n={dashboard:`ダッシュボード`,reports:`ごみ投稿管理`,danger:`危険物確認`,bags:`ごみ袋回収管理`,notices:`お知らせ管理`,cleaning:`清掃計画`};D(`#page-title`).textContent=n[e]||`管理画面`,e===`reports`&&R(),e===`dashboard`&&m&&setTimeout(()=>m.invalidateSize(),80),window.scrollTo({top:0,behavior:`smooth`})}async function W(e,n){if(!e?.dbPostId)j(`実際の投稿が見つかりません。`);else if(!f||!d.includes(f.uid))j(`管理者権限がありません。`);else if(confirm(n?`この投稿を回収済みにしますか？`:`この投稿を未回収に戻しますか？`))try{if(n){let t=await ee();await a(c,{postId:e.dbPostId,collectorId:t})}else await t(c,{postId:e.dbPostId});D(`#detail-dialog`).close(),await $(!1),j(n?`投稿を回収済みに更新しました。`:`投稿を未回収に戻しました。`)}catch(e){console.error(`回収状態更新エラー:`,e),j(n?`回収済みへの更新に失敗しました。`:`未回収への更新に失敗しました。`)}}document.addEventListener(`click`,async t=>{let n=t.target.closest(`[data-view]`);n&&U(n.dataset.view);let r=t.target.closest(`[data-goto]`);r&&U(r.dataset.goto);let i=t.target.closest(`[data-detail]`);i&&fe(i.dataset.detail);let a=t.target.closest(`[data-collect-post]`);if(a){await W(w.find(e=>e.id===Number(a.dataset.collectPost)),!0);return}let o=t.target.closest(`[data-uncollect-post]`);if(o){await W(w.find(e=>e.id===Number(o.dataset.uncollectPost)),!1);return}let s=t.target.closest(`[data-delete-post]`);if(s){let t=w.find(e=>e.id===Number(s.dataset.deletePost));if(!t||!t.dbPostId){j(`削除対象の投稿が見つかりません。`);return}if(!confirm(`この投稿を削除しますか？関連する通知も削除されます。`))return;try{await e(c,{postId:t.dbPostId}),await $(!1),j(`投稿を削除しました。`)}catch(e){console.error(`投稿削除エラー:`,e),j(`投稿の削除に失敗しました。`)}return}let l=t.target.closest(`[data-status]`);if(l){let e=w.find(e=>e.id===Number(l.dataset.status));e&&!e.dbPostId&&(e.status=l.dataset.next,D(`#detail-dialog`).close(),G(),j(`投稿 #${e.id} を「${e.status}」に更新しました`));return}let u=t.target.closest(`[data-bag]`);if(u){let e=T.find(e=>e.id===Number(u.dataset.bag));e&&(e.status=`回収済み`,z(),M(),j(`ごみ袋を回収済みに更新しました`))}}),document.addEventListener(`change`,e=>{let t=e.target.closest(`[data-select-post]`);if(!t)return;let n=String(t.dataset.selectPost);t.checked?N.add(n):N.delete(n),F()}),document.querySelector(`#clear-post-selection`)?.addEventListener(`click`,()=>{N.clear(),R(),F()}),document.querySelector(`#bulk-delete-posts`)?.addEventListener(`click`,async()=>{if(P)return;let t=w.filter(e=>e.dbPostId&&N.has(String(e.dbPostId)));if(t.length===0){j(`削除対象の投稿がありません。`);return}if(!confirm(`選択した${t.length}件の投稿を削除しますか？\nこの操作は取り消せません。`))return;P=!0,F();let n=0,r=0;try{for(let i of t)try{await e(c,{postId:i.dbPostId}),N.delete(String(i.dbPostId)),n++}catch(e){console.error(`一括削除エラー:`,i.dbPostId,e),r++}await $(!1),alert(`一括削除が終了しました。\n成功：${n}件\n失敗：${r}件`)}catch(e){console.error(`一覧の再読み込みエラー:`,e),alert(`一覧の更新に失敗しました。\n成功：${n}件\n失敗：${r}件`)}finally{P=!1,F()}}),D(`#report-search`).addEventListener(`input`,R),D(`#status-filter`).addEventListener(`change`,R),D(`#priority-filter`).addEventListener(`change`,R);function G(){M(),ce(),R(),le(),ue(),z(),Z()}D(`#notice-form`).addEventListener(`submit`,e=>{e.preventDefault(),E.unshift({title:D(`#notice-title`).value.trim(),category:D(`#notice-category`).value,body:D(`#notice-body`).value.trim(),date:new Date().toLocaleDateString(`ja-JP`)}),B(),e.target.reset(),j(`お知らせをデモ画面に追加しました`)});var K=`loading`,q=0;function J(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=new Intl.DateTimeFormat(`ja-JP`,{timeZone:`Asia/Tokyo`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),r=e=>n.find(t=>t.type===e)?.value||``;return`${r(`year`)}-${r(`month`)}-${r(`day`)}`}function Y(){return{start:D(`#export-start-date`).value,end:D(`#export-end-date`).value,status:D(`#export-status`).value,danger:D(`#export-danger`).value}}function X(){if(K!==`ready`)return null;let e=Y();return e.start&&e.end&&e.start>e.end?null:w.filter(t=>{if(!t.dbPostId)return!1;let n=J(t.postedAt);return!((e.start||e.end)&&!n||e.start&&n<e.start||e.end&&n>e.end||e.status===`uncollected`&&t.status===`回収済み`||e.status===`回収済み`&&t.status!==`回収済み`||e.danger===`danger`&&!t.danger)})}function Z(){let e=D(`#export-summary`),t=D(`#export-btn`),n=D(`#create-report-btn`);if(!e||!t)return;if(K!==`ready`){e.textContent=K===`loading`?`投稿データを読み込んでいます...`:`投稿データの取得に失敗しました。画面を再読み込みしてください。`,t.disabled=!0,n&&(n.disabled=!0);return}let r=X();if(r===null){e.textContent=`開始日は終了日以前の日付を指定してください。`,t.disabled=!0,n&&(n.disabled=!0);return}let i=r.filter(e=>e.status===`回収済み`).length,a=r.filter(e=>e.danger).length;e.textContent=`出力対象：${r.length}件 ／ 回収済み：${i}件 ／ 未回収：${r.length-i}件 ／ 危険物の疑い：${a}件`,t.disabled=r.length===0,n&&(n.disabled=r.length===0)}function pe(e){let t=e.length,n=e.filter(e=>e.status===`回収済み`).length,r=t-n,i=t>0?(n/t*100).toFixed(1):null,a=e.filter(e=>e.danger),o=a.filter(e=>e.status===`回収済み`).length,s=new Map,c=new Map,l=new Map;return e.forEach(e=>{[...new Set(String(e.type||`ごみ投稿`).split(/[、,，]/).map(e=>e.trim()).filter(Boolean))].forEach(e=>{s.set(e,(s.get(e)||0)+1)});let t=J(e.postedAt)||`日時不明`;c.has(t)||c.set(t,{date:t,total:0,collected:0,uncollected:0});let n=c.get(t);if(n.total++,e.status===`回収済み`){n.collected++;let t=e.collectorName||`担当者不明`;l.set(t,(l.get(t)||0)+1)}else n.uncollected++}),{total:t,collected:n,uncollected:r,collectionRate:i,dangerTotal:a.length,dangerCollected:o,dangerUncollected:a.length-o,types:Array.from(s,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count),daily:Array.from(c.values()).sort((e,t)=>e.date.localeCompare(t.date)),collectors:Array.from(l,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count)}}function Q(e,t){return`
    <table>
      <thead><tr>${e.map(e=>`<th>${V(String(e??``))}</th>`).join(``)}</tr></thead>
      <tbody>${t.length?t.map(e=>`
        <tr>
          ${e.map(e=>`<td>${V(String(e??``))}</td>`).join(``)}
        </tr>
      `).join(``):`<tr><td colspan="${e.length}">該当データなし</td></tr>`}</tbody>
    </table>
  `}function me(){let e=X();if(e===null||e.length===0){j(`報告書の出力条件を確認してください`);return}let t=pe(e),n=Y(),r=`${n.start||`指定なし`} ～ ${n.end||`指定なし`}`,i=n.status===`all`?`すべて`:n.status===`uncollected`?`未回収`:`回収済み`,a=n.danger===`danger`?`危険物の疑いあり`:`すべて`,o=t.collectionRate===null?`算出不可`:`${t.collectionRate}%`,s=Math.max(1,...t.types.map(e=>e.count)),c=t.types.map(e=>`
    <div class="chart-row">
      <div class="chart-label">
        ${V(e.name)}
      </div>
      <div class="chart-track">
        <div class="chart-bar"
          style="width:${e.count/s*100}%">
        </div>
      </div>
      <div class="chart-count">${e.count}件</div>
    </div>
  `).join(``),l=window.open(``,`_blank`,`width=1000,height=850`);if(!l){j(`ポップアップを許可してください`);return}l.opener=null;let u=H(new Date);l.document.write(`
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
          対象期間：${V(r)}<br>
          回収状況：${V(i)}<br>
          危険物条件：${V(a)}<br>
          作成日時：${V(u)}
        </div>

        <h2>1. 投稿・回収状況</h2>

        <div class="stats">
          <div class="stat">
            総投稿件数
            <strong>${t.total}件</strong>
          </div>

          <div class="stat">
            回収済み件数
            <strong>${t.collected}件</strong>
          </div>

          <div class="stat">
            未回収件数
            <strong>${t.uncollected}件</strong>
          </div>

          <div class="stat">
            対象投稿の回収率
            <strong>${o}</strong>
          </div>
        </div>

        <h2>2. 危険物の対応状況</h2>

        ${Q([`項目`,`件数`],[[`危険物の疑いがある投稿`,t.dangerTotal],[`回収済み`,t.dangerCollected],[`未回収`,t.dangerUncollected]])}

        <h2>3. ごみの種類別投稿件数</h2>

        ${c||`<p>該当データなし</p>`}

        ${Q([`ごみの種類`,`投稿件数`],t.types.map(e=>[e.name,e.count]))}

        <h2>4. 日別投稿・回収状況</h2>

        ${Q([`投稿日`,`投稿件数`,`回収済み`,`未回収`],t.daily.map(e=>[e.date,e.total,e.collected,e.uncollected]))}

        <h2>5. 回収担当者別集計</h2>

        ${Q([`担当者`,`回収済み件数`],t.collectors.map(e=>[e.name,e.count]))}

        <h2>6. 活動概要・特記事項</h2>

        <p>
          対象投稿は${t.total}件で、
          そのうち${t.collected}件が回収済み、
          ${t.uncollected}件が未回収です。
          対象投稿の回収率は${o}です。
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
  `),l.document.close(),l.document.getElementById(`print-report`).addEventListener(`click`,()=>{l.print()}),l.document.getElementById(`close-report`).addEventListener(`click`,()=>{l.close()})}D(`#create-report-btn`).addEventListener(`click`,me);function he(e){let t=String(e??``);return typeof e!=`number`&&(/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(t)||/^[\t\r\n]/.test(t))&&(t=`'`+t),`"${t.replaceAll(`"`,`""`)}"`}function ge(e,t,n){let r=[e,...t].map(e=>e.map(he).join(`,`)).join(`\r
`),i=new Blob([`﻿`+r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}D(`#export-btn`).addEventListener(`click`,()=>{let e=X();if(e===null){j(`期間の指定を確認してください`);return}if(e.length===0){j(`出力対象の投稿がありません`);return}let t=[`投稿ID`,`投稿日時`,`場所`,`緯度`,`経度`,`ごみ情報`,`危険物の疑い`,`コメント`,`優先度`,`回収状況`,`回収者`,`回収日時`],n=e.map(e=>[e.dbPostId,e.date,e.place,e.latitude??``,e.longitude??``,e.type,e.danger?`あり`:`記録なし`,e.comment,e.priority,e.status,e.collectorName||``,e.collectedAt||``]),r=Y();ge(t,n,`kaigan_reports_${r.start||`all`}_${r.end||`all`}.csv`),j(`${n.length}件のCSVを書き出しました`)}),[`export-start-date`,`export-end-date`,`export-status`,`export-danger`].forEach(e=>{document.getElementById(e).addEventListener(`change`,Z)}),D(`#today-label`).textContent=new Date().toLocaleDateString(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,weekday:`short`}),G(),B(),ae(),$();async function $(e=!0){let t=++q;K=`loading`,Z(),console.log(`[Data Connect] 投稿取得を開始`);try{let n=await i(c);if(t!==q)return;let r=n.data?.garbagePosts;if(!Array.isArray(r))throw Error(`Invalid report data`);console.log(`[Data Connect] 取得件数:`,r.length),w.splice(0,w.length,...r.map((e,t)=>{let n=e.collectionStatus===`回収済み`;return{id:t+1,dbPostId:e.postId,date:H(e.postedAt),place:`${Number(e.latitude).toFixed(5)}, ${Number(e.longitude).toFixed(5)}`,type:e.aiResult||`ごみ投稿`,comment:e.comment||``,priority:e.hazardous?`高`:`中`,status:n?`回収済み`:`未対応`,collectionStatus:e.collectionStatus,collectorName:e.collector?.displayName||(n?`管理者`:``),collectedAt:H(e.collectedAt),postedAt:e.postedAt,danger:!!e.hazardous,age:e.user?.displayName||`投稿者不明`,icon:e.hazardous?`⚠`:`🗑️`,photoUrl:e.photoUrl,latitude:e.latitude,longitude:e.longitude}})),K=`ready`,G(),C(),e&&j(`実際の投稿を ${r.length} 件読み込みました`)}catch(n){if(t!==q)return;K=`error`,Z(),console.error(`[Data Connect] 投稿取得エラー:`,n),e&&j(`投稿データを読み込めませんでした。`)}}