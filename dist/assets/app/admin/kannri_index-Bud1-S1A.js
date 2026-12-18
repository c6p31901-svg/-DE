import"../../modulepreload-polyfill-P2Xu9kJm.js";import{a as e,f as t,l as n,s as r,u as i,w as a,x as o}from"../../index.esm-BZYvJyv1.js";import{a as s,c,i as l,n as ee,s as te,t as ne}from"../../index.esm-DjPpMBpm.js";import{n as re}from"../../index.esm-CIyTy8ez.js";import{i as ie,n as u,r as d,t as f}from"../../firebase-BF9uwSuL.js";var ae=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],p=await new Promise(e=>{let t=o(u,n=>{t(),e(n)})});if(!p||!ae.includes(p.uid))throw alert(`管理者権限がありません。`),await a(u),location.replace(`./login.html`),Error(`管理者権限がありません。`);var m=null;async function oe(){if(m)return m;console.log(`管理者UID:`,p.uid);let e=await n(d);console.log(`ListUsers取得結果:`,e),console.log(`ListUsersのdata:`,e.data),console.log(`ListUsersのusers:`,e.data?.users);let t=e.data?.users??[];console.log(`========== 管理者照合デバッグ ==========`),console.log(`Firebase UID:`,p.uid),console.log(`取得ユーザー数:`,t.length),t.forEach((e,t)=>{console.log(`ユーザー ${t+1}:`,{userId:e.userId,displayName:e.displayName,userType:e.userType,firebaseUid:e.firebaseUid})});let r=t.find(e=>e.firebaseUid===p.uid&&e.userType===`admin`);if(console.log(`照合対象ユーザー:`,r),!r?.userId)throw Error(`Firebase UIDに対応するDBユーザーが見つかりません。`);return m=r.userId,console.log(`DB管理者ユーザーを確認:`,m),m}document.getElementById(`logout-button`)?.addEventListener(`click`,async()=>{if(confirm(`ログアウトしますか？`))try{await a(u),location.replace(`./login.html`)}catch(e){console.error(`ログアウトエラー:`,e),alert(`ログアウトに失敗しました。`)}});var h=null,g=null,_=null,v=null,y=null,se=[`危険`,`注射器`,`針`,`ガラス`,`割れ`,`薬品`,`刃物`,`バッテリー`,`医療`];function ce(e){if(e.danger===!0)return!0;let t=`${e.comment||``} ${e.type||``}`;return se.some(e=>t.includes(e))}function le(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s||1e-12)+o&&(r=!r)}return r}function ue(e,t,n){if(!n||!n.length||!le(e,t,n[0]))return!1;for(let r=1;r<n.length;r++)if(le(e,t,n[r]))return!1;return!0}function de(e,t){if(!g||!Array.isArray(g.features))return!1;for(let n of g.features){let r=n?.geometry;if(r){if(r.type===`Polygon`&&ue(t,e,r.coordinates))return!0;if(r.type===`MultiPolygon`){for(let n of r.coordinates)if(ue(t,e,n))return!0}}}return!1}function fe(e){if(!e)return`日時不明`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function pe(e){if(!e)return`日時不明`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`日時不明`;let n=Math.floor(Math.max(0,Date.now()-t.getTime())/6e4),r=Math.floor(n/60),i=Math.floor(r/24);return i>0?`${i}日${r%24}時間`:r>0?`${r}時間${n%60}分`:`${n}分`}function b(e,t){let n=document.createElement(`div`);n.style.minWidth=`190px`,n.style.maxWidth=`250px`,n.style.color=`#0f172a`,e.postedAt||e.date;let r=t?`⚠️ 危険物投稿`:`ごみ投稿`,i=e.postedAt?fe(e.postedAt):e.date||`日時不明`,a=e.postedAt?pe(e.postedAt):`日時不明`;return n.innerHTML=`
    <strong style="color:${t?`#9333ea`:`#ea580c`};">
      ${r}
    </strong>

    <p style="margin:5px 0;font-size:12px;">
      投稿日時：${M(i)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      経過時間：${M(a)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      投稿者：${M(e.age||`投稿者不明`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      内容：${M(e.comment||e.type||`詳細なし`)}
    </p>

    <p style="margin:5px 0;font-size:12px;">
      回収状況：${M(e.collectionStatus||e.status||`未設定`)}
    </p>

    ${e.photoUrl?`<img
            src="${M(e.photoUrl)}"
            alt="投稿写真"
            style="display:block;max-width:210px;max-height:140px;margin-top:8px;border-radius:6px;object-fit:cover;"
          >`:``}
  `,n}function x(){if(!h||!_||!v||!y||(_.clearLayers(),v.clearLayers(),y.clearLayers(),!g))return;let e=S.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude);return Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180}).filter(e=>(e.collectionStatus||e.status)!==`回収済み`&&de(Number(e.latitude),Number(e.longitude))),t=new Map;e.forEach(e=>{let n=Number(e.latitude),r=Number(e.longitude),i=`${Math.floor(r/.0022)}_${Math.floor(n/.0018)}`;t.has(i)||t.set(i,{count:0,sumLat:0,sumLng:0});let a=t.get(i);a.count++,a.sumLat+=n,a.sumLng+=r});let n=1;t.forEach(e=>{let t=e.count,r=e.sumLat/t,i=e.sumLng/t,a=t>=3,o=a?`#ef4444`:`#facc15`,s=a?`#dc2626`:`#eab308`,c=a?`優先清掃エリア（ごみ多め）`:`清掃推奨エリア（ごみ少なめ）`;L.circle([r,i],{radius:160,color:s,fillColor:o,fillOpacity:a?.6:.55,weight:2}).bindPopup(`
        <strong>推奨清掃ゾーン #${n++}</strong><br>
        未回収ごみ：${t}件<br>
        ${c}
      `).addTo(_)}),e.filter(ce).forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).bindPopup(`
          <strong style="color:#9333ea;">
            ⚠️ 危険物要注意区域
          </strong><br>
          ${M(e.comment||`危険物報告あり`)}
        `).addTo(v);let r=L.divIcon({className:``,html:`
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
        `,iconSize:[36,36],iconAnchor:[18,18]});L.marker([t,n],{icon:r,zIndexOffset:1e3}).bindPopup(b(e,!0)).addTo(y)});let r=L.divIcon({className:``,html:`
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
    `,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});e.forEach(e=>{ce(e)||L.marker([Number(e.latitude),Number(e.longitude)],{icon:r}).bindPopup(b(e,!1)).addTo(y)});let i=document.getElementById(`post-map-status`);i&&(i.textContent=`地図表示中：海岸区域・未回収投稿 ${e.length}件・清掃推奨エリア ${t.size}か所`)}function me(){let e=document.getElementById(`post-map`),t=document.getElementById(`post-map-status`);!e||!window.L?t&&(t.textContent=`地図ライブラリを読み込めませんでした。`):h?(h.invalidateSize(),x()):(h=L.map(`post-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(h),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(h),_=L.layerGroup().addTo(h),v=L.layerGroup().addTo(h),y=L.layerGroup().addTo(h),fetch(`./coastal_zones.geojson?v=2`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`海岸区域GeoJSONの形式が不正です。`);g=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(h),console.log(`[管理者地図] 海岸区域読み込み完了:`,e.features.length),x(),R&&K()}).catch(e=>{console.error(`[管理者地図] 海岸区域GeoJSON読み込みエラー:`,e),t&&(t.textContent=`海岸区域データを読み込めませんでした。`)}),fetch(`../Untitled.geojson`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(!e||e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`ごみ置き場GeoJSONの形式が不正です。`);let t=L.divIcon({className:``,html:`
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
        `,iconSize:[32,32],iconAnchor:[16,16]});L.geoJSON(e,{pointToLayer:(e,n)=>L.marker(n,{icon:t}),onEachFeature:(e,t)=>{let n=e.properties||{},r=M(n.name||n.名称||n.title||`ごみ置き場`),i=n.description,a=i&&typeof i==`object`?i.value||``:i||`詳細情報は登録されていません。`;t.bindPopup(`
            <strong>${r}</strong><br>
            ${M(a)}
          `)}}).addTo(h),console.log(`[管理者地図] ごみ置き場読み込み完了:`,e.features.length)}).catch(e=>{console.warn(`[管理者地図] ごみ置き場GeoJSON読み込みエラー:`,e)}),setTimeout(()=>{h&&(h.invalidateSize(),x())},300))}var S=[{id:1,date:`2026/10/12 09:42`,place:`藤沢市・海岸西側`,type:`注射器のような物`,comment:`砂浜に落ちている。直接触れていない。`,priority:`高`,status:`未対応`,danger:!0,age:`12分前`,icon:`⚠`},{id:2,date:`2026/10/12 09:18`,place:`茅ヶ崎市・中央付近`,type:`漂着プラスチック`,comment:`ペットボトルや包装材がまとまっている。`,priority:`中`,status:`未対応`,danger:!1,age:`36分前`,icon:`♻`},{id:3,date:`2026/10/12 08:55`,place:`平塚市・東側`,type:`ごみ袋の集積`,comment:`指定置き場に袋が4つあります。`,priority:`中`,status:`対応中`,danger:!1,age:`59分前`,icon:`▤`},{id:4,date:`2026/10/12 08:31`,place:`鎌倉市・海岸付近`,type:`毒性生物の疑い`,comment:`青い生物が複数打ち上がっている。`,priority:`高`,status:`未対応`,danger:!0,age:`1時間23分前`,icon:`⚠`},{id:5,date:`2026/10/11 16:20`,place:`逗子市・海岸中央`,type:`流木・大型ごみ`,comment:`人力での回収が難しそうです。`,priority:`中`,status:`未対応`,danger:!1,age:`昨日`,icon:`🪵`},{id:6,date:`2026/10/11 14:05`,place:`大磯町・西側`,type:`空き缶・包装材`,comment:`少量の散乱ごみです。`,priority:`低`,status:`回収済み`,danger:!1,age:`昨日`,icon:`♻`}],C=[{id:1,date:`2026/10/12 08:50`,place:`茅ヶ崎市・第3置き場`,count:4,reporter:`ビーチクリーン湘南`,status:`未回収`},{id:2,date:`2026/10/12 08:15`,place:`藤沢市・第2置き場`,count:7,reporter:`個人ボランティア`,status:`未回収`},{id:3,date:`2026/10/11 15:40`,place:`平塚市・第1置き場`,count:3,reporter:`湘南美化グループ`,status:`未回収`},{id:4,date:`2026/10/11 11:20`,place:`鎌倉市・第4置き場`,count:5,reporter:`海岸清掃チーム`,status:`回収済み`}],he=[{title:`危険な漂着生物に注意`,category:`安全情報`,body:`海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。`,date:`2026/10/12`},{title:`週末のビーチクリーン参加者募集`,category:`ボランティア募集`,body:`週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。`,date:`2026/10/10`}],w=e=>document.querySelector(e),ge=e=>[...document.querySelectorAll(e)],_e=e=>e===`回収済み`?`done`:e===`対応中`?`progress`:`unresolved`,ve=e=>e===`高`?`high`:e===`中`?`medium`:`low`;function T(e){return`<span class="status-pill ${_e(e)}">${M(e)}</span>`}function E(e){return`<span class="priority-pill ${ve(e)}">優先度 ${M(e)}</span>`}function D(e){let t=w(`#toast`);t&&(t.textContent=e,t.classList.add(`show`),clearTimeout(D.timer),D.timer=setTimeout(()=>{t.classList.remove(`show`)},2400))}function ye(){w(`#stat-open`).textContent=S.filter(e=>e.status!==`回収済み`).length,w(`#stat-danger`).textContent=S.filter(e=>e.danger&&e.status!==`回収済み`).length,w(`#stat-bags`).textContent=C.filter(e=>e.status===`未回収`).length,w(`#stat-today`).textContent=S.filter(e=>e.date.startsWith(`2026/10/12`)).length,w(`#nav-report-count`).textContent=S.filter(e=>e.status===`未対応`).length}var O=new Set,k=!1;function A(){let e=document.querySelector(`#selected-post-count`),t=document.querySelector(`#bulk-delete-posts`);if(!e||!t)return;let n=new Set(S.filter(e=>e.dbPostId).map(e=>String(e.dbPostId)));for(let e of O)n.has(e)||O.delete(e);e.textContent=`${O.size}件選択中`,t.disabled=k||O.size===0}function be(e,t=!1){let n=``;return e.dbPostId&&(n=e.collectionStatus===`回収済み`?`<button class="mini-btn" data-uncollect-post="${e.id}">未回収に戻す</button>`:`<button class="mini-btn" data-collect-post="${e.id}">回収済みにする</button>`),`
    <tr>
      <td>
        ${!t&&e.dbPostId?`<input type="checkbox" data-select-post="${M(e.dbPostId)}" ${O.has(String(e.dbPostId))?`checked`:``} aria-label="投稿を選択">`:``}
        ${M(e.date)}
      </td>
      <td>
        <span class="table-place">${M(e.place)}</span>
        <span class="table-sub">${e.dbPostId?`実際の投稿`:`デモ位置情報`}</span>
      </td>
      <td>
        <span class="table-tag">${M(e.icon)} ${M(e.type)}</span>
      </td>
      <td>${E(e.priority)}</td>
      <td>${T(e.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${e.id}">詳細・対応</button>
        ${n}
        ${e.dbPostId?`<button class="mini-btn" data-delete-post="${e.id}">削除</button>`:``}
      </td>
    </tr>
  `}function xe(){w(`#recent-table`).innerHTML=S.slice(0,4).map(e=>be(e,!0)).join(``)}function j(){let e=w(`#report-search`).value.toLowerCase(),t=w(`#status-filter`).value,n=w(`#priority-filter`).value,r=S.filter(r=>`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(e)&&(t===`all`||r.status===t)&&(n===`all`||r.priority===n));w(`#reports-table`).innerHTML=r.length?r.map(e=>be(e)).join(``):`<tr><td colspan="6">該当する投稿はありません。</td></tr>`}function Se(){let e=S.filter(e=>e.status!==`回収済み`).sort((e,t)=>({高:0,中:1,低:2})[e.priority]-{高:0,中:1,低:2}[t.priority]).slice(0,3);w(`#priority-list`).innerHTML=e.map(e=>`
    <div class="priority-item">
      <div class="priority-symbol ${e.danger?`danger`:`warn`}">
        ${e.danger?`!`:`●`}
      </div>
      <div class="priority-text">
        <strong>${M(e.type)}</strong>
        <small>${M(e.place)} ・ ${M(e.age)}</small>
      </div>
      ${E(e.priority)}
    </div>
  `).join(``)}function Ce(){let e=S.filter(e=>e.danger&&e.status!==`回収済み`);w(`#danger-cards`).innerHTML=e.length?e.map(e=>`
      <article class="danger-card">
        <div class="danger-card-top">
          ${E(e.priority)}
          <span class="table-sub">${M(e.date)}</span>
        </div>
        <h3>⚠ ${M(e.type)}</h3>
        <p>${M(e.comment)}</p>
        <div class="danger-meta">
          場所：${M(e.place)} / AI判定：危険物の疑い
        </div>
        <div class="danger-actions">
          <button class="primary" data-detail="${e.id}">
            投稿詳細を確認
          </button>
        </div>
      </article>
    `).join(``):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`}function we(){w(`#bags-table`).innerHTML=C.map(e=>`
    <tr>
      <td>${M(e.date)}</td>
      <td><span class="table-place">${M(e.place)}</span></td>
      <td>${e.count}袋</td>
      <td>${M(e.reporter)}</td>
      <td>${T(e.status===`回収済み`?`回収済み`:`未対応`)}</td>
      <td>
        ${e.status===`未回収`?`<button class="mini-btn" data-bag="${e.id}">回収済みにする</button>`:`—`}
      </td>
    </tr>
  `).join(``)}function Te(){w(`#notice-list`).innerHTML=he.map(e=>`
    <article class="notice-item">
      <small>${M(e.date)}</small>
      <div>
        <span class="category-label">${M(e.category)}</span>
      </div>
      <strong>${M(e.title)}</strong>
      <p>${M(e.body)}</p>
    </article>
  `).join(``)}function M(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Ee(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}async function De(e){let t=w(`#ai-image-status`),n=w(`#ai-result-image`);if(t&&n)try{let r=await re(ie,`getGarbageImage`)({postId:String(e).replace(/-/g,``),imageType:`result`});if(console.log(`AI判定画像の取得結果:`,{fields:Object.keys(r.data||{})}),!t.isConnected||!n.isConnected)return;let i=r.data?.imageUrl;if(!i){t.textContent=`AI判定画像がありません`;return}n.onload=()=>{n.style.display=`block`,t.textContent=`AI判定結果`},n.onerror=()=>{n.style.display=`none`,t.textContent=`AI判定画像を表示できませんでした`},n.src=i}catch(e){console.error(`AI判定画像取得エラー:`,e),t.isConnected&&(t.textContent=e.code===`functions/not-found`?`AI判定画像が保存されていません`:`AI判定画像を取得できませんでした`)}}function Oe(e){let t=S.find(t=>t.id===Number(e));if(!t)return;let n=``;t.dbPostId&&(n=`
      <dt>回収者</dt>
      <dd>${M(t.collectorName||`未回収`)}</dd>
      <dt>回収日時</dt>
      <dd>${M(t.collectedAt||`未回収`)}</dd>
    `);let r=``;r=t.dbPostId?t.collectionStatus===`回収済み`?`<button class="outline" data-uncollect-post="${t.id}">未回収に戻す</button>`:`<button class="primary" data-collect-post="${t.id}">回収済みにする</button>`:`
      <button class="outline" data-status="${t.id}" data-next="未対応">未対応に戻す</button>
      <button class="outline" data-status="${t.id}" data-next="対応中">対応中にする</button>
      <button class="primary" data-status="${t.id}" data-next="回収済み">回収済みにする</button>
    `,w(`#detail-content`).innerHTML=`
    <h2>投稿詳細 #${t.id}</h2>
    <div class="detail-photo">
  ${t.photoUrl?`<img
        src="${M(t.photoUrl)}"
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
      <dd>${M(t.date)}</dd>

      <dt>場所</dt>
      <dd>${M(t.place)}</dd>

      <dt>ごみ情報</dt>
      <dd>${M(t.type)}</dd>

      <dt>優先度</dt>
      <dd>${E(t.priority)}</dd>

      <dt>状態</dt>
      <dd>${T(t.status)}</dd>

      ${n}

      <dt>コメント</dt>
      <dd>${M(t.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${t.danger?`危険物の疑い（要目視確認）`:`危険物判定なし`}</dd>
    </dl>

    <div class="dialog-actions">
      ${r}
    </div>
  `,w(`#detail-dialog`).showModal(),t.dbPostId&&De(t.dbPostId)}function ke(e){ge(`.view`).forEach(e=>e.classList.add(`hidden`));let t=w(`#${e}-view`);t&&t.classList.remove(`hidden`),ge(`.nav-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.view===e));let n={dashboard:`ダッシュボード`,reports:`ごみ投稿管理`,danger:`危険物確認`,bags:`ごみ袋回収管理`,notices:`お知らせ管理`,cleaning:`清掃計画`};w(`#page-title`).textContent=n[e]||`管理画面`,e===`reports`&&j(),e===`dashboard`&&h&&setTimeout(()=>h.invalidateSize(),80),e===`cleaning`&&setTimeout(()=>Ue(),80),window.scrollTo({top:0,behavior:`smooth`})}async function Ae(e,n){if(!e?.dbPostId)D(`実際の投稿が見つかりません。`);else if(!p||!ae.includes(p.uid))D(`管理者権限がありません。`);else if(confirm(n?`この投稿を回収済みにしますか？`:`この投稿を未回収に戻しますか？`))try{if(n){let t=await oe();await i(d,{postId:e.dbPostId,collectorId:t})}else await t(d,{postId:e.dbPostId});w(`#detail-dialog`).close(),await I(!1),D(n?`投稿を回収済みに更新しました。`:`投稿を未回収に戻しました。`)}catch(e){console.error(`回収状態更新エラー:`,e),D(n?`回収済みへの更新に失敗しました。`:`未回収への更新に失敗しました。`)}}document.addEventListener(`click`,async t=>{let n=t.target.closest(`[data-view]`);n&&ke(n.dataset.view);let r=t.target.closest(`[data-goto]`);r&&ke(r.dataset.goto);let i=t.target.closest(`[data-detail]`);i&&Oe(i.dataset.detail);let a=t.target.closest(`[data-collect-post]`);if(a){await Ae(S.find(e=>e.id===Number(a.dataset.collectPost)),!0);return}let o=t.target.closest(`[data-uncollect-post]`);if(o){await Ae(S.find(e=>e.id===Number(o.dataset.uncollectPost)),!1);return}let s=t.target.closest(`[data-delete-post]`);if(s){let t=S.find(e=>e.id===Number(s.dataset.deletePost));if(!t||!t.dbPostId){D(`削除対象の投稿が見つかりません。`);return}if(!confirm(`この投稿を削除しますか？関連する通知も削除されます。`))return;try{await e(d,{postId:t.dbPostId}),await I(!1),D(`投稿を削除しました。`)}catch(e){console.error(`投稿削除エラー:`,e),D(`投稿の削除に失敗しました。`)}return}let c=t.target.closest(`[data-status]`);if(c){let e=S.find(e=>e.id===Number(c.dataset.status));e&&!e.dbPostId&&(e.status=c.dataset.next,w(`#detail-dialog`).close(),je(),D(`投稿 #${e.id} を「${e.status}」に更新しました`));return}let l=t.target.closest(`[data-bag]`);if(l){let e=C.find(e=>e.id===Number(l.dataset.bag));e&&(e.status=`回収済み`,we(),ye(),D(`ごみ袋を回収済みに更新しました`))}}),document.addEventListener(`change`,e=>{let t=e.target.closest(`[data-select-post]`);if(!t)return;let n=String(t.dataset.selectPost);t.checked?O.add(n):O.delete(n),A()}),document.querySelector(`#clear-post-selection`)?.addEventListener(`click`,()=>{O.clear(),j(),A()}),document.querySelector(`#bulk-delete-posts`)?.addEventListener(`click`,async()=>{if(k)return;let t=S.filter(e=>e.dbPostId&&O.has(String(e.dbPostId)));if(t.length===0){D(`削除対象の投稿がありません。`);return}if(!confirm(`選択した${t.length}件の投稿を削除しますか？\nこの操作は取り消せません。`))return;k=!0,A();let n=0,r=0;try{for(let i of t)try{await e(d,{postId:i.dbPostId}),O.delete(String(i.dbPostId)),n++}catch(e){console.error(`一括削除エラー:`,i.dbPostId,e),r++}await I(!1),alert(`一括削除が終了しました。\n成功：${n}件\n失敗：${r}件`)}catch(e){console.error(`一覧の再読み込みエラー:`,e),alert(`一覧の更新に失敗しました。\n成功：${n}件\n失敗：${r}件`)}finally{k=!1,A()}}),w(`#report-search`).addEventListener(`input`,j),w(`#status-filter`).addEventListener(`change`,j),w(`#priority-filter`).addEventListener(`change`,j);function je(){ye(),xe(),j(),Se(),Ce(),we(),P()}w(`#notice-form`).addEventListener(`submit`,e=>{e.preventDefault(),he.unshift({title:w(`#notice-title`).value.trim(),category:w(`#notice-category`).value,body:w(`#notice-body`).value.trim(),date:new Date().toLocaleDateString(`ja-JP`)}),Te(),e.target.reset(),D(`お知らせをデモ画面に追加しました`)});var N=`loading`,Me=0;function Ne(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=new Intl.DateTimeFormat(`ja-JP`,{timeZone:`Asia/Tokyo`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),r=e=>n.find(t=>t.type===e)?.value||``;return`${r(`year`)}-${r(`month`)}-${r(`day`)}`}function Pe(){return{start:w(`#export-start-date`).value,end:w(`#export-end-date`).value,status:w(`#export-status`).value,danger:w(`#export-danger`).value}}function Fe(){if(N!==`ready`)return null;let e=Pe();return e.start&&e.end&&e.start>e.end?null:S.filter(t=>{if(!t.dbPostId)return!1;let n=Ne(t.postedAt);return!((e.start||e.end)&&!n||e.start&&n<e.start||e.end&&n>e.end||e.status===`uncollected`&&t.status===`回収済み`||e.status===`回収済み`&&t.status!==`回収済み`||e.danger===`danger`&&!t.danger)})}function P(){let e=w(`#export-summary`),t=w(`#export-btn`),n=w(`#create-report-btn`);if(!e||!t)return;if(N!==`ready`){e.textContent=N===`loading`?`投稿データを読み込んでいます...`:`投稿データの取得に失敗しました。画面を再読み込みしてください。`,t.disabled=!0,n&&(n.disabled=!0);return}let r=Fe();if(r===null){e.textContent=`開始日は終了日以前の日付を指定してください。`,t.disabled=!0,n&&(n.disabled=!0);return}let i=r.filter(e=>e.status===`回収済み`).length,a=r.filter(e=>e.danger).length;e.textContent=`出力対象：${r.length}件 ／ 回収済み：${i}件 ／ 未回収：${r.length-i}件 ／ 危険物の疑い：${a}件`,t.disabled=r.length===0,n&&(n.disabled=r.length===0)}function Ie(e){let t=e.length,n=e.filter(e=>e.status===`回収済み`).length,r=t-n,i=t>0?(n/t*100).toFixed(1):null,a=e.filter(e=>e.danger),o=a.filter(e=>e.status===`回収済み`).length,s=new Map,c=new Map,l=new Map;return e.forEach(e=>{[...new Set(String(e.type||`ごみ投稿`).split(/[、,，]/).map(e=>e.trim()).filter(Boolean))].forEach(e=>{s.set(e,(s.get(e)||0)+1)});let t=Ne(e.postedAt)||`日時不明`;c.has(t)||c.set(t,{date:t,total:0,collected:0,uncollected:0});let n=c.get(t);if(n.total++,e.status===`回収済み`){n.collected++;let t=e.collectorName||`担当者不明`;l.set(t,(l.get(t)||0)+1)}else n.uncollected++}),{total:t,collected:n,uncollected:r,collectionRate:i,dangerTotal:a.length,dangerCollected:o,dangerUncollected:a.length-o,types:Array.from(s,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count),daily:Array.from(c.values()).sort((e,t)=>e.date.localeCompare(t.date)),collectors:Array.from(l,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count)}}function F(e,t){return`
    <table>
      <thead><tr>${e.map(e=>`<th>${M(String(e??``))}</th>`).join(``)}</tr></thead>
      <tbody>${t.length?t.map(e=>`
        <tr>
          ${e.map(e=>`<td>${M(String(e??``))}</td>`).join(``)}
        </tr>
      `).join(``):`<tr><td colspan="${e.length}">該当データなし</td></tr>`}</tbody>
    </table>
  `}function Le(){let e=Fe();if(e===null||e.length===0){D(`報告書の出力条件を確認してください`);return}let t=Ie(e),n=Pe(),r=`${n.start||`指定なし`} ～ ${n.end||`指定なし`}`,i=n.status===`all`?`すべて`:n.status===`uncollected`?`未回収`:`回収済み`,a=n.danger===`danger`?`危険物の疑いあり`:`すべて`,o=t.collectionRate===null?`算出不可`:`${t.collectionRate}%`,s=Math.max(1,...t.types.map(e=>e.count)),c=t.types.map(e=>`
    <div class="chart-row">
      <div class="chart-label">
        ${M(e.name)}
      </div>
      <div class="chart-track">
        <div class="chart-bar"
          style="width:${e.count/s*100}%">
        </div>
      </div>
      <div class="chart-count">${e.count}件</div>
    </div>
  `).join(``),l=window.open(``,`_blank`,`width=1000,height=850`);if(!l){D(`ポップアップを許可してください`);return}l.opener=null;let ee=Ee(new Date);l.document.write(`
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
          対象期間：${M(r)}<br>
          回収状況：${M(i)}<br>
          危険物条件：${M(a)}<br>
          作成日時：${M(ee)}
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

        ${F([`項目`,`件数`],[[`危険物の疑いがある投稿`,t.dangerTotal],[`回収済み`,t.dangerCollected],[`未回収`,t.dangerUncollected]])}

        <h2>3. ごみの種類別投稿件数</h2>

        ${c||`<p>該当データなし</p>`}

        ${F([`ごみの種類`,`投稿件数`],t.types.map(e=>[e.name,e.count]))}

        <h2>4. 日別投稿・回収状況</h2>

        ${F([`投稿日`,`投稿件数`,`回収済み`,`未回収`],t.daily.map(e=>[e.date,e.total,e.collected,e.uncollected]))}

        <h2>5. 回収担当者別集計</h2>

        ${F([`担当者`,`回収済み件数`],t.collectors.map(e=>[e.name,e.count]))}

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
  `),l.document.close(),l.document.getElementById(`print-report`).addEventListener(`click`,()=>{l.print()}),l.document.getElementById(`close-report`).addEventListener(`click`,()=>{l.close()})}w(`#create-report-btn`).addEventListener(`click`,Le);function Re(e){let t=String(e??``);return typeof e!=`number`&&(/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(t)||/^[\t\r\n]/.test(t))&&(t=`'`+t),`"${t.replaceAll(`"`,`""`)}"`}function ze(e,t,n){let r=[e,...t].map(e=>e.map(Re).join(`,`)).join(`\r
`),i=new Blob([`﻿`+r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}w(`#export-btn`).addEventListener(`click`,()=>{let e=Fe();if(e===null){D(`期間の指定を確認してください`);return}if(e.length===0){D(`出力対象の投稿がありません`);return}let t=[`投稿ID`,`投稿日時`,`場所`,`緯度`,`経度`,`ごみ情報`,`危険物の疑い`,`コメント`,`優先度`,`回収状況`,`回収者`,`回収日時`],n=e.map(e=>[e.dbPostId,e.date,e.place,e.latitude??``,e.longitude??``,e.type,e.danger?`あり`:`記録なし`,e.comment,e.priority,e.status,e.collectorName||``,e.collectedAt||``]),r=Pe();ze(t,n,`kaigan_reports_${r.start||`all`}_${r.end||`all`}.csv`),D(`${n.length}件のCSVを書き出しました`)}),[`export-start-date`,`export-end-date`,`export-status`,`export-danger`].forEach(e=>{document.getElementById(e).addEventListener(`change`,P)}),w(`#today-label`).textContent=new Date().toLocaleDateString(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,weekday:`short`}),je(),Te(),me(),I();async function I(e=!0){let t=++Me;N=`loading`,P(),console.log(`[Data Connect] 投稿取得を開始`);try{let n=await r(d);if(t!==Me)return;let i=n.data?.garbagePosts;if(!Array.isArray(i))throw Error(`Invalid report data`);console.log(`[Data Connect] 取得件数:`,i.length),S.splice(0,S.length,...i.map((e,t)=>{let n=e.collectionStatus===`回収済み`;return{id:t+1,dbPostId:e.postId,date:Ee(e.postedAt),place:`${Number(e.latitude).toFixed(5)}, ${Number(e.longitude).toFixed(5)}`,type:e.aiResult||`ごみ投稿`,comment:e.comment||``,priority:e.hazardous?`高`:`中`,status:n?`回収済み`:`未対応`,collectionStatus:e.collectionStatus,collectorName:e.collector?.displayName||(n?`管理者`:``),collectedAt:Ee(e.collectedAt),collectedAtRaw:e.collectedAt,postedAt:e.postedAt,danger:!!e.hazardous,age:e.user?.displayName||`投稿者不明`,icon:e.hazardous?`⚠`:`🗑️`,photoUrl:e.photoUrl,latitude:e.latitude,longitude:e.longitude}})),N=`ready`,He(),je(),x(),R&&K(),e&&D(`実際の投稿を ${i.length} 件読み込みました`)}catch(n){if(t!==Me)return;N=`error`,P(),console.error(`[Data Connect] 投稿取得エラー:`,n),e&&D(`投稿データを読み込めませんでした。`)}}var R=null,z=null,B=null,V=null,H=null,U=null,W=null,Be=!1;function Ve(e){if(e==null||e===``)return null;if(e instanceof Date){let t=e.getTime();return Number.isFinite(t)?t:null}if(typeof e.toDate==`function`){let t=e.toDate(),n=t instanceof Date?t.getTime():NaN;return Number.isFinite(n)?n:null}if(typeof e==`object`&&e.seconds!==void 0){let t=Number(e.seconds)*1e3+Number(e.nanoseconds||0)/1e6;return Number.isFinite(t)?t:null}if(typeof e==`number`){let t=e<1e11?e*1e3:e;return Number.isFinite(t)?t:null}let t=new Date(e).getTime();return Number.isFinite(t)?t:null}function G(e){return new Date(e).toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`})}function He(){let e=document.getElementById(`cleaning-time-slider`);if(!e)return;let t=Date.now(),n=S.map(e=>Ve(e.postedAt)).filter(e=>e!==null);U=n.length?Math.min(...n):t,W=t;let r=Number(e.value),i=Be&&Number.isFinite(r)?Math.min(W,Math.max(U,r)):W;e.min=String(U),e.max=String(W),e.step=`1`,e.value=String(i);let a=document.getElementById(`cleaning-time-start-label`),o=document.getElementById(`cleaning-time-end-label`);a&&(a.textContent=n.length?G(U):`有効な投稿なし`),o&&(o.textContent=G(W)),Be=!0}function K(){if(!R||!z||!B||!V)return;z.clearLayers(),B.clearLayers(),V.clearLayers();let e=document.getElementById(`cleaning-time-slider`),t=document.getElementById(`cleaning-time-label`),n=document.getElementById(`cleaning-count-label`),r=document.getElementById(`cleaning-map-status`);Be||He();let i=e?Number(e.value):Date.now();if(t&&(t.textContent=Number.isFinite(i)?G(i):`時刻を取得できません`),!g){r&&(r.textContent=`海岸区域データを読み込んでいます...`);return}let a=S.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude),r=Ve(e.postedAt),a=Ve(e.collectedAtRaw);return!Number.isFinite(t)||!Number.isFinite(n)||t<-90||t>90||n<-180||n>180||r===null||r>i||a!==null&&i>=a?!1:de(t,n)});n&&(n.textContent=`選択時点の未回収投稿: ${a.length}件`);let o=new Map;a.forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude),r=`${Math.floor(n/.0022)}_${Math.floor(t/.0018)}`;o.has(r)||o.set(r,{count:0,sumLat:0,sumLng:0});let i=o.get(r);i.count++,i.sumLat+=t,i.sumLng+=n});let s=1;o.forEach(e=>{let t=e.count>=3;L.circle([e.sumLat/e.count,e.sumLng/e.count],{radius:160,color:t?`#dc2626`:`#eab308`,fillColor:t?`#ef4444`:`#facc15`,fillOpacity:t?.6:.55,weight:2}).bindPopup(`<strong>推奨清掃ゾーン #${s++}</strong><br>未回収ごみ：${e.count}件`).addTo(z)});let c=L.divIcon({className:``,html:`<div style="width:36px;height:36px;background:#ef4444;color:white;border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3);font-size:18px;">⚠️</div>`,iconSize:[36,36],iconAnchor:[18,18]}),l=L.divIcon({className:``,html:`<div style="width:34px;height:34px;background:#ffffff;border:3px solid #f97316;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25);font-size:18px;">🗑️</div>`,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});a.forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);ce(e)?(L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).addTo(B),L.marker([t,n],{icon:c,zIndexOffset:1e3}).bindPopup(b(e,!0)).addTo(V)):L.marker([t,n],{icon:l}).bindPopup(b(e,!1)).addTo(V)}),r&&(r.textContent=`表示中（${G(i)}）：海岸区域・未回収投稿 ${a.length}件・清掃推奨エリア ${o.size}か所`)}function Ue(){if(!document.getElementById(`cleaning-map`)||!window.L)return;if(R){R.invalidateSize(),K();return}R=L.map(`cleaning-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(R),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(R),z=L.layerGroup().addTo(R),B=L.layerGroup().addTo(R),V=L.layerGroup().addTo(R),g?(L.geoJSON(g,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(R),K()):fetch(`./coastal_zones.geojson?v=2`).then(e=>e.ok?e.json():null).then(e=>{e&&e.type===`FeatureCollection`&&Array.isArray(e.features)&&(g=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(R)),K()}).catch(()=>K());let e=document.getElementById(`cleaning-time-slider`),t=document.getElementById(`cleaning-play-btn`);e&&e.addEventListener(`input`,()=>{H&&(clearInterval(H),H=null,t&&(t.textContent=`▶ 再生`)),K()}),t&&e&&t.addEventListener(`click`,()=>{if(H){clearInterval(H),H=null,t.textContent=`▶ 再生`;return}let n=Number(e.min),r=Number(e.max),i=r-n;if(!Number.isFinite(i)||i<=0){K();return}Number(e.value)>=r&&(e.value=String(n)),K(),t.textContent=`⏸ 停止`;let a=Math.max(1,Math.ceil(i/100));H=setInterval(()=>{let n=Math.min(r,Number(e.value)+a);e.value=String(n),K(),n>=r&&(clearInterval(H),H=null,t.textContent=`▶ 再生`)},500)}),setTimeout(()=>{R&&(R.invalidateSize(),K())},250)}var We=()=>ne(f),Ge=()=>ee(f),Ke=e=>l(f,e),qe=e=>c(f,e),Je=e=>te(f,e),Ye=e=>s(f,e),Xe=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],Ze=[`気象・海象情報`,`ボランティア募集`,`危険物情報`,`その他`],q=e=>document.querySelector(e),J=[],Qe=[],$e=!1,Y=null;function X(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function et(e){let t=String(e??``).trim();if(/^data:image\/(?:jpeg|png|gif|webp);base64,[a-z0-9+/]+=*$/i.test(t))return t;try{let e=new URL(t);return[`http:`,`https:`].includes(e.protocol)?e.href:``}catch{return``}}function Z(e,t=!1){let n=q(`#announcement-status`);n||(n=document.createElement(`p`),n.id=`announcement-status`,n.setAttribute(`role`,`status`),q(`#notice-form`)?.after(n)),n.textContent=e,n.style.color=t?`#c62828`:``}function Q(e){if(!e)return`日時未設定`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`)}function tt(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}T${n(t.getHours())}:${n(t.getMinutes())}`}function nt(e){if(!e)return null;let t=new Date(e);return Number.isNaN(t.getTime())?null:t.toISOString()}function $(){let e=q(`#notice-category`)?.value,t=q(`#notice-external-url-wrap`),n=q(`#notice-source-post-wrap`);if(t&&(t.hidden=e!==`ボランティア募集`),e===`ボランティア募集`){let e=q(`#notice-external-url`);e&&!e.value.trim()&&(e.value=`https://www.bikazaidan.or.jp/bcuform_zuiji/`)}n&&(n.hidden=e!==`危険物情報`),rt()}function rt(){let e=q(`#notice-source-post`),t=q(`#notice-source-preview`);if(!e||!t)return;let n=e.value,r=Qe.find(e=>e.postId===n),i=e.selectedOptions[0]?.dataset.photo||r?.photoUrl||``,a=et(String(i).trim());t.onerror=()=>{t.removeAttribute(`src`),t.hidden=!0,console.warn(`危険物投稿の画像を読み込めませんでした:`,n)},a?(t.src=a,t.alt=`選択した危険物投稿の写真`,t.hidden=!1):(t.removeAttribute(`src`),t.hidden=!0)}async function it(){Qe=[...(await Ge()).data?.garbagePosts??[]];let e=q(`#notice-source-post`);if(e){e.innerHTML=`<option value="">危険物の投稿を選択してください</option>`;for(let t of Qe){let n=document.createElement(`option`);n.value=t.postId,n.textContent=`${Q(t.postedAt)} / ${t.postId}`,n.dataset.photo=t.photoUrl??``,e.appendChild(n)}rt()}}function at(){let e=q(`#notice-list`);e&&(e.innerHTML=J.length===0?`<p>登録済みのお知らせはありません。</p>`:J.map(e=>{let t=et(e.externalUrl);return`
      <article class="notice-item" data-id="${X(e.announcementId)}">
        <small>登録日時：${X(Q(e.publishedAt))}</small>
        <div><span class="category-label">${X(e.announcementType)}</span></div>
        <strong>${X(e.title)}</strong>
        <p>${X(e.body)}</p>
        <p>公開開始：${X(Q(e.publishFrom))}</p>
        <p>公開終了：${X(Q(e.publishedUntil))}</p>
        <p>公開状態：${e.isPublished?`公開設定`:`非公開設定`}</p>
        ${t?`<p><a href="${X(t)}" target="_blank" rel="noopener noreferrer">関連サイト</a></p>`:``}
        ${e.sourcePostId?`<p>関連投稿ID：${X(e.sourcePostId)}</p>`:``}
        <div class="announcement-actions">
          <button type="button" data-action="edit">編集</button>
          <button type="button" data-action="delete">削除</button>
        </div>
      </article>
    `}).join(``))}async function ot(){Z(`お知らせを読み込んでいます。`),J=[...(await We()).data?.announcements??[]],J.sort((e,t)=>new Date(t.publishedAt??0)-new Date(e.publishedAt??0)),at(),Z(`お知らせを読み込みました。`)}function st(){let e=q(`#notice-category`).value,t=q(`#notice-external-url`).value.trim(),n=q(`#notice-source-post`),r=n?.selectedOptions[0];return{title:q(`#notice-title`).value.trim(),body:q(`#notice-body`).value.trim(),announcementType:e,publishFrom:nt(q(`#notice-publish-from`).value),publishedUntil:nt(q(`#notice-published-until`).value),externalUrl:e===`ボランティア募集`&&t||null,sourcePostId:e===`危険物情報`&&n.value||null,sourcePhotoUrl:e===`危険物情報`&&r?.dataset.photo||null}}function ct(e){if(!e.title||!e.body)throw Error(`タイトルと本文を入力してください。`);if(!Ze.includes(e.announcementType))throw Error(`カテゴリを選択し直してください。`);if(!e.publishFrom||!e.publishedUntil)throw Error(`公開開始日時と公開終了日時を入力してください。`);if(new Date(e.publishedUntil)<=new Date(e.publishFrom))throw Error(`公開終了日時は公開開始日時より後にしてください。`);if(e.announcementType===`ボランティア募集`&&(!e.externalUrl||!et(e.externalUrl)))throw Error(`有効なURL（httpまたはhttps）を入力してください。`);if(e.announcementType===`危険物情報`&&!e.sourcePostId)throw Error(`関連する危険物投稿を選択してください。`)}function lt(){let e=q(`#notice-form`);e?.reset(),Y=null;let t=e?.querySelector(`button[type="submit"]`);t&&(t.textContent=`登録`);let n=q(`#notice-cancel-edit`);n&&(n.hidden=!0),$(),Z(`入力内容をリセットしました。`)}function ut(e){Y=e.announcementId,q(`#notice-title`).value=e.title??``,q(`#notice-body`).value=e.body??``,q(`#notice-category`).value=e.announcementType??Ze[0],q(`#notice-publish-from`).value=tt(e.publishFrom),q(`#notice-published-until`).value=tt(e.publishedUntil),q(`#notice-is-published`).checked=!!e.isPublished,q(`#notice-external-url`).value=e.externalUrl??``;let t=q(`#notice-source-post`);if(t){let n=e.sourcePostId??``,r=[...t.options].find(e=>e.value===n);n&&!r&&(r=document.createElement(`option`),r.value=n,r.textContent=`既存の関連投稿：${n}`,r.dataset.photo=e.sourcePhotoUrl??``,t.appendChild(r)),t.value=n}$();let n=q(`#notice-form`)?.querySelector(`button[type="submit"]`);n&&(n.textContent=`更新`);let r=q(`#notice-cancel-edit`);r&&(r.hidden=!1),Z(`編集内容を入力し、更新ボタンを押してください。`),q(`#notice-form`)?.scrollIntoView({behavior:`smooth`,block:`start`})}async function dt(e){e.preventDefault(),e.stopImmediatePropagation();let t=q(`#notice-form`)?.querySelector(`button[type="submit"]`),n=!!Y,r=Y;try{let e=st();ct(e);let i=q(`#notice-is-published`).checked,a=n?J.find(e=>e.announcementId===r):null;if(n&&!a)throw Error(`編集対象のお知らせを確認できません。再読み込みしてください。`);t&&(t.disabled=!0),n?(Z(`お知らせを更新しています。`),await qe({announcementId:r,...e}),!!a.isPublished!==i&&(Z(`公開状態を更新しています。`),await Je({announcementId:r,isPublished:i}))):(Z(`お知らせを登録しています。`),await Ke({...e,isPublished:i})),lt(),await ot(),Z(n?`お知らせを更新しました。`:`お知らせを登録しました。`)}catch(e){console.error(`お知らせ保存エラー:`,e),Z(e.message||`お知らせを保存できませんでした。`,!0)}finally{t&&(t.disabled=!1)}}async function ft(e){let t=e.target.closest(`button[data-action]`);if(!t)return;let n=t.closest(`[data-id]`)?.dataset.id,r=J.find(e=>e.announcementId===n);if(r)try{if(t.dataset.action===`delete`){if(!confirm(`このお知らせを削除しますか？`))return;t.disabled=!0,await Ye({announcementId:n}),await ot(),Z(`お知らせを削除しました。`);return}t.dataset.action===`edit`&&ut(r)}catch(e){console.error(`お知らせ操作エラー:`,e),Z(e.message||`お知らせの操作に失敗しました。`,!0),t.disabled=!1}}function pt(){if($e)return;let e=q(`#notice-form`),t=q(`#notice-list`);!e||!t?console.error(`お知らせ画面のHTML要素が見つかりません。`):($e=!0,e.addEventListener(`submit`,dt,!0),t.addEventListener(`click`,ft),q(`#notice-category`)?.addEventListener(`change`,$),q(`#notice-source-post`)?.addEventListener(`change`,rt),q(`#notice-cancel-edit`)?.addEventListener(`click`,lt),$(),(async()=>{try{await it()}catch(e){console.error(`危険物投稿読み込みエラー:`,e),Z(`危険物投稿を読み込めませんでした。`,!0)}try{await ot()}catch(e){console.error(`お知らせ読み込みエラー:`,e),Z(`お知らせを読み込めませんでした。`,!0)}})())}o(u,e=>{e&&(Xe.includes(e.uid)?pt():Z(`管理者権限がありません。`,!0))});