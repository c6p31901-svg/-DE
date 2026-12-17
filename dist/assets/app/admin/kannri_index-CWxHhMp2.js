import"../../modulepreload-polyfill-P2Xu9kJm.js";import{a as e,f as t,h as n,l as r,s as i,u as a,v as o}from"../../index.esm-DKOGHIxP.js";import{n as s}from"../../index.esm-BwWlTdk0.js";import{n as c,r as l,t as u}from"../../firebase-D5uJQEc4.js";var d=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],f=await new Promise(e=>{let t=n(u,n=>{t(),e(n)})});if(!f||!d.includes(f.uid))throw alert(`管理者権限がありません。`),await o(u),location.replace(`./login.html`),Error(`管理者権限がありません。`);var p=null;async function ee(){if(p)return p;console.log(`管理者UID:`,f.uid);let e=await r(c);console.log(`ListUsers取得結果:`,e),console.log(`ListUsersのdata:`,e.data),console.log(`ListUsersのusers:`,e.data?.users);let t=e.data?.users??[];console.log(`========== 管理者照合デバッグ ==========`),console.log(`Firebase UID:`,f.uid),console.log(`取得ユーザー数:`,t.length),t.forEach((e,t)=>{console.log(`ユーザー ${t+1}:`,{userId:e.userId,displayName:e.displayName,userType:e.userType,firebaseUid:e.firebaseUid})});let n=t.find(e=>e.firebaseUid===f.uid&&e.userType===`admin`);if(console.log(`照合対象ユーザー:`,n),!n?.userId)throw Error(`Firebase UIDに対応するDBユーザーが見つかりません。`);return p=n.userId,console.log(`DB管理者ユーザーを確認:`,p),p}document.getElementById(`logout-button`)?.addEventListener(`click`,async()=>{if(confirm(`ログアウトしますか？`))try{await o(u),location.replace(`./login.html`)}catch(e){console.error(`ログアウトエラー:`,e),alert(`ログアウトに失敗しました。`)}});var m=null,h=null,g=null,_=null,v=null,te=[`危険`,`注射器`,`針`,`ガラス`,`割れ`,`薬品`,`刃物`,`バッテリー`,`医療`];function y(e){if(e.danger===!0)return!0;let t=`${e.comment||``} ${e.type||``}`;return te.some(e=>t.includes(e))}function ne(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s||1e-12)+o&&(r=!r)}return r}function re(e,t,n){if(!n||!n.length||!ne(e,t,n[0]))return!1;for(let r=1;r<n.length;r++)if(ne(e,t,n[r]))return!1;return!0}function ie(e,t){if(!h||!Array.isArray(h.features))return!1;for(let n of h.features){let r=n?.geometry;if(r){if(r.type===`Polygon`&&re(t,e,r.coordinates))return!0;if(r.type===`MultiPolygon`){for(let n of r.coordinates)if(re(t,e,n))return!0}}}return!1}function ae(e){if(!e)return`日時不明`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function oe(e){if(!e)return`日時不明`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`日時不明`;let n=Math.floor(Math.max(0,Date.now()-t.getTime())/6e4),r=Math.floor(n/60),i=Math.floor(r/24);return i>0?`${i}日${r%24}時間`:r>0?`${r}時間${n%60}分`:`${n}分`}function b(e,t){let n=document.createElement(`div`);n.style.minWidth=`190px`,n.style.maxWidth=`250px`,n.style.color=`#0f172a`,e.postedAt||e.date;let r=t?`⚠️ 危険物投稿`:`ごみ投稿`,i=e.postedAt?ae(e.postedAt):e.date||`日時不明`,a=e.postedAt?oe(e.postedAt):`日時不明`;return n.innerHTML=`
    <strong style="color:${t?`#9333ea`:`#ea580c`};">
      ${r}
    </strong>

    <p style="margin:5px 0;font-size:12px;">
      投稿日時：${I(i)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      経過時間：${I(a)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      投稿者：${I(e.age||`投稿者不明`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      内容：${I(e.comment||e.type||`詳細なし`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      回収状況：${I(e.collectionStatus||e.status||`未設定`)}
    </p>

    ${e.photoUrl?`<img
            src="${I(e.photoUrl)}"
            alt="投稿写真"
            style="display:block;max-width:210px;max-height:140px;margin-top:8px;border-radius:6px;object-fit:cover;"
          >`:``}
  `,n}function x(){if(!m||!g||!_||!v||(g.clearLayers(),_.clearLayers(),v.clearLayers(),!h))return;let e=S.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude);return Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180}).filter(e=>(e.collectionStatus||e.status)!==`回収済み`&&ie(Number(e.latitude),Number(e.longitude))),t=new Map;e.forEach(e=>{let n=Number(e.latitude),r=Number(e.longitude),i=`${Math.floor(r/.0022)}_${Math.floor(n/.0018)}`;t.has(i)||t.set(i,{count:0,sumLat:0,sumLng:0});let a=t.get(i);a.count++,a.sumLat+=n,a.sumLng+=r});let n=1;t.forEach(e=>{let t=e.count,r=e.sumLat/t,i=e.sumLng/t,a=t>=3,o=a?`#ef4444`:`#facc15`,s=a?`#dc2626`:`#eab308`,c=a?`優先清掃エリア（ごみ多め）`:`清掃推奨エリア（ごみ少なめ）`;L.circle([r,i],{radius:160,color:s,fillColor:o,fillOpacity:a?.6:.55,weight:2}).bindPopup(`
        <strong>推奨清掃ゾーン #${n++}</strong><br>
        未回収ごみ：${t}件<br>
        ${c}
      `).addTo(g)}),e.filter(y).forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).bindPopup(`
          <strong style="color:#9333ea;">
            ⚠️ 危険物要注意区域
          </strong><br>
          ${I(e.comment||`危険物報告あり`)}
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
        `,iconSize:[36,36],iconAnchor:[18,18]});L.marker([t,n],{icon:r,zIndexOffset:1e3}).bindPopup(b(e,!0)).addTo(v)});let r=L.divIcon({className:``,html:`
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
    `,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});e.forEach(e=>{y(e)||L.marker([Number(e.latitude),Number(e.longitude)],{icon:r}).bindPopup(b(e,!1)).addTo(v)});let i=document.getElementById(`post-map-status`);i&&(i.textContent=`地図表示中：海岸区域・未回収投稿 ${e.length}件・清掃推奨エリア ${t.size}か所`)}function se(){let e=document.getElementById(`post-map`),t=document.getElementById(`post-map-status`);!e||!window.L?t&&(t.textContent=`地図ライブラリを読み込めませんでした。`):m?(m.invalidateSize(),x()):(m=L.map(`post-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(m),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(m),g=L.layerGroup().addTo(m),_=L.layerGroup().addTo(m),v=L.layerGroup().addTo(m),fetch(`./coastal_zones.geojson?v=2`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`海岸区域GeoJSONの形式が不正です。`);h=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(m),console.log(`[管理者地図] 海岸区域読み込み完了:`,e.features.length),x(),J&&$()}).catch(e=>{console.error(`[管理者地図] 海岸区域GeoJSON読み込みエラー:`,e),t&&(t.textContent=`海岸区域データを読み込めませんでした。`)}),fetch(`../Untitled.geojson`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(!e||e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`ごみ置き場GeoJSONの形式が不正です。`);let t=L.divIcon({className:``,html:`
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
        `,iconSize:[32,32],iconAnchor:[16,16]});L.geoJSON(e,{pointToLayer:(e,n)=>L.marker(n,{icon:t}),onEachFeature:(e,t)=>{let n=e.properties||{},r=I(n.name||n.名称||n.title||`ごみ置き場`),i=n.description,a=i&&typeof i==`object`?i.value||``:i||`詳細情報は登録されていません。`;t.bindPopup(`
            <strong>${r}</strong><br>
            ${I(a)}
          `)}}).addTo(m),console.log(`[管理者地図] ごみ置き場読み込み完了:`,e.features.length)}).catch(e=>{console.warn(`[管理者地図] ごみ置き場GeoJSON読み込みエラー:`,e)}),setTimeout(()=>{m&&(m.invalidateSize(),x())},300))}var S=[{id:1,date:`2026/10/12 09:42`,place:`藤沢市・海岸西側`,type:`注射器のような物`,comment:`砂浜に落ちている。直接触れていない。`,priority:`高`,status:`未対応`,danger:!0,age:`12分前`,icon:`⚠`},{id:2,date:`2026/10/12 09:18`,place:`茅ヶ崎市・中央付近`,type:`漂着プラスチック`,comment:`ペットボトルや包装材がまとまっている。`,priority:`中`,status:`未対応`,danger:!1,age:`36分前`,icon:`♻`},{id:3,date:`2026/10/12 08:55`,place:`平塚市・東側`,type:`ごみ袋の集積`,comment:`指定置き場に袋が4つあります。`,priority:`中`,status:`対応中`,danger:!1,age:`59分前`,icon:`▤`},{id:4,date:`2026/10/12 08:31`,place:`鎌倉市・海岸付近`,type:`毒性生物の疑い`,comment:`青い生物が複数打ち上がっている。`,priority:`高`,status:`未対応`,danger:!0,age:`1時間23分前`,icon:`⚠`},{id:5,date:`2026/10/11 16:20`,place:`逗子市・海岸中央`,type:`流木・大型ごみ`,comment:`人力での回収が難しそうです。`,priority:`中`,status:`未対応`,danger:!1,age:`昨日`,icon:`🪵`},{id:6,date:`2026/10/11 14:05`,place:`大磯町・西側`,type:`空き缶・包装材`,comment:`少量の散乱ごみです。`,priority:`低`,status:`回収済み`,danger:!1,age:`昨日`,icon:`♻`}],C=[{id:1,date:`2026/10/12 08:50`,place:`茅ヶ崎市・第3置き場`,count:4,reporter:`ビーチクリーン湘南`,status:`未回収`},{id:2,date:`2026/10/12 08:15`,place:`藤沢市・第2置き場`,count:7,reporter:`個人ボランティア`,status:`未回収`},{id:3,date:`2026/10/11 15:40`,place:`平塚市・第1置き場`,count:3,reporter:`湘南美化グループ`,status:`未回収`},{id:4,date:`2026/10/11 11:20`,place:`鎌倉市・第4置き場`,count:5,reporter:`海岸清掃チーム`,status:`回収済み`}],ce=[{title:`危険な漂着生物に注意`,category:`安全情報`,body:`海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。`,date:`2026/10/12`},{title:`週末のビーチクリーン参加者募集`,category:`ボランティア募集`,body:`週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。`,date:`2026/10/10`}],w=e=>document.querySelector(e),T=e=>[...document.querySelectorAll(e)],le=e=>e===`回収済み`?`done`:e===`対応中`?`progress`:`unresolved`,ue=e=>e===`高`?`high`:e===`中`?`medium`:`low`;function E(e){return`<span class="status-pill ${le(e)}">${I(e)}</span>`}function D(e){return`<span class="priority-pill ${ue(e)}">優先度 ${I(e)}</span>`}function O(e){let t=w(`#toast`);t&&(t.textContent=e,t.classList.add(`show`),clearTimeout(O.timer),O.timer=setTimeout(()=>{t.classList.remove(`show`)},2400))}function de(){w(`#stat-open`).textContent=S.filter(e=>e.status!==`回収済み`).length,w(`#stat-danger`).textContent=S.filter(e=>e.danger&&e.status!==`回収済み`).length,w(`#stat-bags`).textContent=C.filter(e=>e.status===`未回収`).length,w(`#stat-today`).textContent=S.filter(e=>e.date.startsWith(`2026/10/12`)).length,w(`#nav-report-count`).textContent=S.filter(e=>e.status===`未対応`).length}var k=new Set,A=!1;function j(){let e=document.querySelector(`#selected-post-count`),t=document.querySelector(`#bulk-delete-posts`);if(!e||!t)return;let n=new Set(S.filter(e=>e.dbPostId).map(e=>String(e.dbPostId)));for(let e of k)n.has(e)||k.delete(e);e.textContent=`${k.size}件選択中`,t.disabled=A||k.size===0}function M(e,t=!1){let n=``;return e.dbPostId&&(n=e.collectionStatus===`回収済み`?`<button class="mini-btn" data-uncollect-post="${e.id}">未回収に戻す</button>`:`<button class="mini-btn" data-collect-post="${e.id}">回収済みにする</button>`),`
    <tr>
      <td>
        ${!t&&e.dbPostId?`<input type="checkbox" data-select-post="${I(e.dbPostId)}" ${k.has(String(e.dbPostId))?`checked`:``} aria-label="投稿を選択">`:``}
        ${I(e.date)}
      </td>
      <td>
        <span class="table-place">${I(e.place)}</span>
        <span class="table-sub">${e.dbPostId?`実際の投稿`:`デモ位置情報`}</span>
      </td>
      <td>
        <span class="table-tag">${I(e.icon)} ${I(e.type)}</span>
      </td>
      <td>${D(e.priority)}</td>
      <td>${E(e.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${e.id}">詳細・対応</button>
        ${n}
        ${e.dbPostId?`<button class="mini-btn" data-delete-post="${e.id}">削除</button>`:``}
      </td>
    </tr>
  `}function fe(){w(`#recent-table`).innerHTML=S.slice(0,4).map(e=>M(e,!0)).join(``)}function N(){let e=w(`#report-search`).value.toLowerCase(),t=w(`#status-filter`).value,n=w(`#priority-filter`).value,r=S.filter(r=>`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(e)&&(t===`all`||r.status===t)&&(n===`all`||r.priority===n));w(`#reports-table`).innerHTML=r.length?r.map(e=>M(e)).join(``):`<tr><td colspan="6">該当する投稿はありません。</td></tr>`}function pe(){let e=S.filter(e=>e.status!==`回収済み`).sort((e,t)=>({高:0,中:1,低:2})[e.priority]-{高:0,中:1,低:2}[t.priority]).slice(0,3);w(`#priority-list`).innerHTML=e.map(e=>`
    <div class="priority-item">
      <div class="priority-symbol ${e.danger?`danger`:`warn`}">
        ${e.danger?`!`:`●`}
      </div>
      <div class="priority-text">
        <strong>${I(e.type)}</strong>
        <small>${I(e.place)} ・ ${I(e.age)}</small>
      </div>
      ${D(e.priority)}
    </div>
  `).join(``)}function me(){let e=S.filter(e=>e.danger&&e.status!==`回収済み`);w(`#danger-cards`).innerHTML=e.length?e.map(e=>`
      <article class="danger-card">
        <div class="danger-card-top">
          ${D(e.priority)}
          <span class="table-sub">${I(e.date)}</span>
        </div>
        <h3>⚠ ${I(e.type)}</h3>
        <p>${I(e.comment)}</p>
        <div class="danger-meta">
          場所：${I(e.place)} / AI判定：危険物の疑い
        </div>
        <div class="danger-actions">
          <button class="primary" data-detail="${e.id}">
            投稿詳細を確認
          </button>
        </div>
      </article>
    `).join(``):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`}function P(){w(`#bags-table`).innerHTML=C.map(e=>`
    <tr>
      <td>${I(e.date)}</td>
      <td><span class="table-place">${I(e.place)}</span></td>
      <td>${e.count}袋</td>
      <td>${I(e.reporter)}</td>
      <td>${E(e.status===`回収済み`?`回収済み`:`未対応`)}</td>
      <td>
        ${e.status===`未回収`?`<button class="mini-btn" data-bag="${e.id}">回収済みにする</button>`:`—`}
      </td>
    </tr>
  `).join(``)}function F(){w(`#notice-list`).innerHTML=ce.map(e=>`
    <article class="notice-item">
      <small>${I(e.date)}</small>
      <div>
        <span class="category-label">${I(e.category)}</span>
      </div>
      <strong>${I(e.title)}</strong>
      <p>${I(e.body)}</p>
    </article>
  `).join(``)}function I(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function R(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}async function he(e){let t=w(`#ai-image-status`),n=w(`#ai-result-image`);if(t&&n)try{let r=await s(l,`getGarbageImage`)({postId:String(e).replace(/-/g,``),imageType:`result`});if(console.log(`AI判定画像の取得結果:`,{fields:Object.keys(r.data||{})}),!t.isConnected||!n.isConnected)return;let i=r.data?.imageUrl;if(!i){t.textContent=`AI判定画像がありません`;return}n.onload=()=>{n.style.display=`block`,t.textContent=`AI判定結果`},n.onerror=()=>{n.style.display=`none`,t.textContent=`AI判定画像を表示できませんでした`},n.src=i}catch(e){console.error(`AI判定画像取得エラー:`,e),t.isConnected&&(t.textContent=e.code===`functions/not-found`?`AI判定画像が保存されていません`:`AI判定画像を取得できませんでした`)}}function ge(e){let t=S.find(t=>t.id===Number(e));if(!t)return;let n=``;t.dbPostId&&(n=`
      <dt>回収者</dt>
      <dd>${I(t.collectorName||`未回収`)}</dd>
      <dt>回収日時</dt>
      <dd>${I(t.collectedAt||`未回収`)}</dd>
    `);let r=``;r=t.dbPostId?t.collectionStatus===`回収済み`?`<button class="outline" data-uncollect-post="${t.id}">未回収に戻す</button>`:`<button class="primary" data-collect-post="${t.id}">回収済みにする</button>`:`
      <button class="outline" data-status="${t.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${t.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${t.id}" data-next="回収済み">回収済みにする</button>
    `,w(`#detail-content`).innerHTML=`
    <h2>投稿詳細 #${t.id}</h2>
    <div class="detail-photo">
  ${t.photoUrl?`<img
        src="${I(t.photoUrl)}"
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
      <dd>${I(t.date)}</dd>

      <dt>場所</dt>
      <dd>${I(t.place)}</dd>

      <dt>ごみ情報</dt>
      <dd>${I(t.type)}</dd>

      <dt>優先度</dt>
      <dd>${D(t.priority)}</dd>

      <dt>状態</dt>
      <dd>${E(t.status)}</dd>

      ${n}

      <dt>コメント</dt>
      <dd>${I(t.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${t.danger?`危険物の疑い（要目視確認）`:`危険物判定なし`}</dd>
    </dl>

    <div class="dialog-actions">
      ${r}
    </div>
  `,w(`#detail-dialog`).showModal(),t.dbPostId&&he(t.dbPostId)}function z(e){T(`.view`).forEach(e=>e.classList.add(`hidden`));let t=w(`#${e}-view`);t&&t.classList.remove(`hidden`),T(`.nav-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.view===e));let n={dashboard:`ダッシュボード`,reports:`ごみ投稿管理`,danger:`危険物確認`,bags:`ごみ袋回収管理`,notices:`お知らせ管理`,cleaning:`清掃計画`};w(`#page-title`).textContent=n[e]||`管理画面`,e===`reports`&&N(),e===`dashboard`&&m&&setTimeout(()=>m.invalidateSize(),80),e===`cleaning`&&setTimeout(()=>we(),80),window.scrollTo({top:0,behavior:`smooth`})}async function _e(e,n){if(!e?.dbPostId)O(`実際の投稿が見つかりません。`);else if(!f||!d.includes(f.uid))O(`管理者権限がありません。`);else if(confirm(n?`この投稿を回収済みにしますか？`:`この投稿を未回収に戻しますか？`))try{if(n){let t=await ee();await a(c,{postId:e.dbPostId,collectorId:t})}else await t(c,{postId:e.dbPostId});w(`#detail-dialog`).close(),await q(!1),O(n?`投稿を回収済みに更新しました。`:`投稿を未回収に戻しました。`)}catch(e){console.error(`回収状態更新エラー:`,e),O(n?`回収済みへの更新に失敗しました。`:`未回収への更新に失敗しました。`)}}document.addEventListener(`click`,async t=>{let n=t.target.closest(`[data-view]`);n&&z(n.dataset.view);let r=t.target.closest(`[data-goto]`);r&&z(r.dataset.goto);let i=t.target.closest(`[data-detail]`);i&&ge(i.dataset.detail);let a=t.target.closest(`[data-collect-post]`);if(a){await _e(S.find(e=>e.id===Number(a.dataset.collectPost)),!0);return}let o=t.target.closest(`[data-uncollect-post]`);if(o){await _e(S.find(e=>e.id===Number(o.dataset.uncollectPost)),!1);return}let s=t.target.closest(`[data-delete-post]`);if(s){let t=S.find(e=>e.id===Number(s.dataset.deletePost));if(!t||!t.dbPostId){O(`削除対象の投稿が見つかりません。`);return}if(!confirm(`この投稿を削除しますか？関連する通知も削除されます。`))return;try{await e(c,{postId:t.dbPostId}),await q(!1),O(`投稿を削除しました。`)}catch(e){console.error(`投稿削除エラー:`,e),O(`投稿の削除に失敗しました。`)}return}let l=t.target.closest(`[data-status]`);if(l){let e=S.find(e=>e.id===Number(l.dataset.status));e&&!e.dbPostId&&(e.status=l.dataset.next,w(`#detail-dialog`).close(),B(),O(`投稿 #${e.id} を「${e.status}」に更新しました`));return}let u=t.target.closest(`[data-bag]`);if(u){let e=C.find(e=>e.id===Number(u.dataset.bag));e&&(e.status=`回収済み`,P(),de(),O(`ごみ袋を回収済みに更新しました`))}}),document.addEventListener(`change`,e=>{let t=e.target.closest(`[data-select-post]`);if(!t)return;let n=String(t.dataset.selectPost);t.checked?k.add(n):k.delete(n),j()}),document.querySelector(`#clear-post-selection`)?.addEventListener(`click`,()=>{k.clear(),N(),j()}),document.querySelector(`#bulk-delete-posts`)?.addEventListener(`click`,async()=>{if(A)return;let t=S.filter(e=>e.dbPostId&&k.has(String(e.dbPostId)));if(t.length===0){O(`削除対象の投稿がありません。`);return}if(!confirm(`選択した${t.length}件の投稿を削除しますか？\nこの操作は取り消せません。`))return;A=!0,j();let n=0,r=0;try{for(let i of t)try{await e(c,{postId:i.dbPostId}),k.delete(String(i.dbPostId)),n++}catch(e){console.error(`一括削除エラー:`,i.dbPostId,e),r++}await q(!1),alert(`一括削除が終了しました。\n成功：${n}件\n失敗：${r}件`)}catch(e){console.error(`一覧の再読み込みエラー:`,e),alert(`一覧の更新に失敗しました。\n成功：${n}件\n失敗：${r}件`)}finally{A=!1,j()}}),w(`#report-search`).addEventListener(`input`,N),w(`#status-filter`).addEventListener(`change`,N),w(`#priority-filter`).addEventListener(`change`,N);function B(){de(),fe(),N(),pe(),me(),P(),G()}w(`#notice-form`).addEventListener(`submit`,e=>{e.preventDefault(),ce.unshift({title:w(`#notice-title`).value.trim(),category:w(`#notice-category`).value,body:w(`#notice-body`).value.trim(),date:new Date().toLocaleDateString(`ja-JP`)}),F(),e.target.reset(),O(`お知らせをデモ画面に追加しました`)});var V=`loading`,H=0;function ve(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=new Intl.DateTimeFormat(`ja-JP`,{timeZone:`Asia/Tokyo`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),r=e=>n.find(t=>t.type===e)?.value||``;return`${r(`year`)}-${r(`month`)}-${r(`day`)}`}function U(){return{start:w(`#export-start-date`).value,end:w(`#export-end-date`).value,status:w(`#export-status`).value,danger:w(`#export-danger`).value}}function W(){if(V!==`ready`)return null;let e=U();return e.start&&e.end&&e.start>e.end?null:S.filter(t=>{if(!t.dbPostId)return!1;let n=ve(t.postedAt);return!((e.start||e.end)&&!n||e.start&&n<e.start||e.end&&n>e.end||e.status===`uncollected`&&t.status===`回収済み`||e.status===`回収済み`&&t.status!==`回収済み`||e.danger===`danger`&&!t.danger)})}function G(){let e=w(`#export-summary`),t=w(`#export-btn`),n=w(`#create-report-btn`);if(!e||!t)return;if(V!==`ready`){e.textContent=V===`loading`?`投稿データを読み込んでいます...`:`投稿データの取得に失敗しました。画面を再読み込みしてください。`,t.disabled=!0,n&&(n.disabled=!0);return}let r=W();if(r===null){e.textContent=`開始日は終了日以前の日付を指定してください。`,t.disabled=!0,n&&(n.disabled=!0);return}let i=r.filter(e=>e.status===`回収済み`).length,a=r.filter(e=>e.danger).length;e.textContent=`出力対象：${r.length}件 ／ 回収済み：${i}件 ／ 未回収：${r.length-i}件 ／ 危険物の疑い：${a}件`,t.disabled=r.length===0,n&&(n.disabled=r.length===0)}function ye(e){let t=e.length,n=e.filter(e=>e.status===`回収済み`).length,r=t-n,i=t>0?(n/t*100).toFixed(1):null,a=e.filter(e=>e.danger),o=a.filter(e=>e.status===`回収済み`).length,s=new Map,c=new Map,l=new Map;return e.forEach(e=>{[...new Set(String(e.type||`ごみ投稿`).split(/[、,，]/).map(e=>e.trim()).filter(Boolean))].forEach(e=>{s.set(e,(s.get(e)||0)+1)});let t=ve(e.postedAt)||`日時不明`;c.has(t)||c.set(t,{date:t,total:0,collected:0,uncollected:0});let n=c.get(t);if(n.total++,e.status===`回収済み`){n.collected++;let t=e.collectorName||`担当者不明`;l.set(t,(l.get(t)||0)+1)}else n.uncollected++}),{total:t,collected:n,uncollected:r,collectionRate:i,dangerTotal:a.length,dangerCollected:o,dangerUncollected:a.length-o,types:Array.from(s,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count),daily:Array.from(c.values()).sort((e,t)=>e.date.localeCompare(t.date)),collectors:Array.from(l,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count)}}function K(e,t){return`
    <table>
      <thead><tr>${e.map(e=>`<th>${I(String(e??``))}</th>`).join(``)}</tr></thead>
      <tbody>${t.length?t.map(e=>`
        <tr>
          ${e.map(e=>`<td>${I(String(e??``))}</td>`).join(``)}
        </tr>
      `).join(``):`<tr><td colspan="${e.length}">該当データなし</td></tr>`}</tbody>
    </table>
  `}function be(){let e=W();if(e===null||e.length===0){O(`報告書の出力条件を確認してください`);return}let t=ye(e),n=U(),r=`${n.start||`指定なし`} ～ ${n.end||`指定なし`}`,i=n.status===`all`?`すべて`:n.status===`uncollected`?`未回収`:`回収済み`,a=n.danger===`danger`?`危険物の疑いあり`:`すべて`,o=t.collectionRate===null?`算出不可`:`${t.collectionRate}%`,s=Math.max(1,...t.types.map(e=>e.count)),c=t.types.map(e=>`
    <div class="chart-row">
      <div class="chart-label">
        ${I(e.name)}
      </div>
      <div class="chart-track">
        <div class="chart-bar"
          style="width:${e.count/s*100}%">
        </div>
      </div>
      <div class="chart-count">${e.count}件</div>
    </div>
  `).join(``),l=window.open(``,`_blank`,`width=1000,height=850`);if(!l){O(`ポップアップを許可してください`);return}l.opener=null;let u=R(new Date);l.document.write(`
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
          対象期間：${I(r)}<br>
          回収状況：${I(i)}<br>
          危険物条件：${I(a)}<br>
          作成日時：${I(u)}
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

        ${K([`項目`,`件数`],[[`危険物の疑いがある投稿`,t.dangerTotal],[`回収済み`,t.dangerCollected],[`未回収`,t.dangerUncollected]])}

        <h2>3. ごみの種類別投稿件数</h2>

        ${c||`<p>該当データなし</p>`}

        ${K([`ごみの種類`,`投稿件数`],t.types.map(e=>[e.name,e.count]))}

        <h2>4. 日別投稿・回収状況</h2>

        ${K([`投稿日`,`投稿件数`,`回収済み`,`未回収`],t.daily.map(e=>[e.date,e.total,e.collected,e.uncollected]))}

        <h2>5. 回収担当者別集計</h2>

        ${K([`担当者`,`回収済み件数`],t.collectors.map(e=>[e.name,e.count]))}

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
  `),l.document.close(),l.document.getElementById(`print-report`).addEventListener(`click`,()=>{l.print()}),l.document.getElementById(`close-report`).addEventListener(`click`,()=>{l.close()})}w(`#create-report-btn`).addEventListener(`click`,be);function xe(e){let t=String(e??``);return typeof e!=`number`&&(/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(t)||/^[\t\r\n]/.test(t))&&(t=`'`+t),`"${t.replaceAll(`"`,`""`)}"`}function Se(e,t,n){let r=[e,...t].map(e=>e.map(xe).join(`,`)).join(`\r
`),i=new Blob([`﻿`+r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}w(`#export-btn`).addEventListener(`click`,()=>{let e=W();if(e===null){O(`期間の指定を確認してください`);return}if(e.length===0){O(`出力対象の投稿がありません`);return}let t=[`投稿ID`,`投稿日時`,`場所`,`緯度`,`経度`,`ごみ情報`,`危険物の疑い`,`コメント`,`優先度`,`回収状況`,`回収者`,`回収日時`],n=e.map(e=>[e.dbPostId,e.date,e.place,e.latitude??``,e.longitude??``,e.type,e.danger?`あり`:`記録なし`,e.comment,e.priority,e.status,e.collectorName||``,e.collectedAt||``]),r=U();Se(t,n,`kaigan_reports_${r.start||`all`}_${r.end||`all`}.csv`),O(`${n.length}件のCSVを書き出しました`)}),[`export-start-date`,`export-end-date`,`export-status`,`export-danger`].forEach(e=>{document.getElementById(e).addEventListener(`change`,G)}),w(`#today-label`).textContent=new Date().toLocaleDateString(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,weekday:`short`}),B(),F(),se(),q();async function q(e=!0){let t=++H;V=`loading`,G(),console.log(`[Data Connect] 投稿取得を開始`);try{let n=await i(c);if(t!==H)return;let r=n.data?.garbagePosts;if(!Array.isArray(r))throw Error(`Invalid report data`);console.log(`[Data Connect] 取得件数:`,r.length),S.splice(0,S.length,...r.map((e,t)=>{let n=e.collectionStatus===`回収済み`;return{id:t+1,dbPostId:e.postId,date:R(e.postedAt),place:`${Number(e.latitude).toFixed(5)}, ${Number(e.longitude).toFixed(5)}`,type:e.aiResult||`ごみ投稿`,comment:e.comment||``,priority:e.hazardous?`高`:`中`,status:n?`回収済み`:`未対応`,collectionStatus:e.collectionStatus,collectorName:e.collector?.displayName||(n?`管理者`:``),collectedAt:R(e.collectedAt),postedAt:e.postedAt,danger:!!e.hazardous,age:e.user?.displayName||`投稿者不明`,icon:e.hazardous?`⚠`:`🗑️`,photoUrl:e.photoUrl,latitude:e.latitude,longitude:e.longitude}})),V=`ready`,B(),x(),J&&$(),e&&O(`実際の投稿を ${r.length} 件読み込みました`)}catch(n){if(t!==H)return;V=`error`,G(),console.error(`[Data Connect] 投稿取得エラー:`,n),e&&O(`投稿データを読み込めませんでした。`)}}var J=null,Y=null,X=null,Z=null,Q=null,Ce=[{label:`24h以内`,hours:24},{label:`3日以内`,hours:72},{label:`7日以内`,hours:168},{label:`14日以内`,hours:336},{label:`全期間`,hours:null}];function $(){if(!J||!Y||!X||!Z)return;Y.clearLayers(),X.clearLayers(),Z.clearLayers();let e=document.getElementById(`cleaning-time-slider`),t=document.getElementById(`cleaning-time-label`),n=document.getElementById(`cleaning-count-label`),r=document.getElementById(`cleaning-map-status`),i=Ce[e?Number(e.value):4]||Ce[4];if(t&&(t.textContent=i.label),!h){r&&(r.textContent=`海岸区域データを読み込んでいます...`);return}let a=S.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude),r=e.collectionStatus||e.status;return Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180&&r!==`回収済み`&&ie(t,n)}),o=i.hours===null?a:a.filter(e=>{let t=new Date(e.postedAt||e.date).getTime();return!Number.isNaN(t)&&Date.now()-t<=i.hours*3600*1e3});n&&(n.textContent=`表示: ${o.length} / ${a.length}件`);let s=new Map;o.forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude),r=`${Math.floor(n/.0022)}_${Math.floor(t/.0018)}`;s.has(r)||s.set(r,{count:0,sumLat:0,sumLng:0});let i=s.get(r);i.count++,i.sumLat+=t,i.sumLng+=n});let c=1;s.forEach(e=>{let t=e.count>=3;L.circle([e.sumLat/e.count,e.sumLng/e.count],{radius:160,color:t?`#dc2626`:`#eab308`,fillColor:t?`#ef4444`:`#facc15`,fillOpacity:t?.6:.55,weight:2}).bindPopup(`<strong>推奨清掃ゾーン #${c++}</strong><br>未回収ごみ：${e.count}件`).addTo(Y)});let l=L.divIcon({className:``,html:`<div style="width:36px;height:36px;background:#ef4444;color:white;border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3);font-size:18px;">⚠️</div>`,iconSize:[36,36],iconAnchor:[18,18]}),u=L.divIcon({className:``,html:`<div style="width:34px;height:34px;background:#ffffff;border:3px solid #f97316;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25);font-size:18px;">🗑️</div>`,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});o.forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);y(e)?(L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).addTo(X),L.marker([t,n],{icon:l,zIndexOffset:1e3}).bindPopup(b(e,!0)).addTo(Z)):L.marker([t,n],{icon:u}).bindPopup(b(e,!1)).addTo(Z)}),r&&(r.textContent=`表示中（${i.label}）：海岸区域・未回収投稿 ${o.length}件・清掃推奨エリア ${s.size}か所`)}function we(){if(!document.getElementById(`cleaning-map`)||!window.L)return;if(J){J.invalidateSize(),$();return}J=L.map(`cleaning-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(J),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(J),Y=L.layerGroup().addTo(J),X=L.layerGroup().addTo(J),Z=L.layerGroup().addTo(J),h?(L.geoJSON(h,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(J),$()):fetch(`./coastal_zones.geojson?v=2`).then(e=>e.ok?e.json():null).then(e=>{e&&e.type===`FeatureCollection`&&Array.isArray(e.features)&&(h=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(J)),$()}).catch(()=>$());let e=document.getElementById(`cleaning-time-slider`);e&&e.addEventListener(`input`,$);let t=document.getElementById(`cleaning-play-btn`);t&&t.addEventListener(`click`,()=>{Q?(clearInterval(Q),Q=null,t.textContent=`▶ 再生`):(Number(e.value)>=4&&(e.value=`0`),$(),t.textContent=`⏸ 停止`,Q=setInterval(()=>{let n=Number(e.value)+1;n>4?(clearInterval(Q),Q=null,t.textContent=`▶ 再生`):(e.value=String(n),$())},1200))}),setTimeout(()=>{J&&(J.invalidateSize(),$())},250)}