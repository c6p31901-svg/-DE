import"../../modulepreload-polyfill-P2Xu9kJm.js";import{D as e,a as t,c as n,d as r,f as i,h as a,p as o,s,u as c,w as l}from"../../index.esm-TqYZgMnY.js";import{a as u,c as ee,i as te,n as ne,s as re,t as ie}from"../../index.esm-CmljR29i.js";import{n as ae}from"../../index.esm-xPiFCbPO.js";import{i as oe,n as d,r as f,t as p}from"../../firebase-BsenIVCJ.js";var se=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],m=await new Promise(e=>{let t=l(d,n=>{t(),e(n)})});if(!m||!se.includes(m.uid))throw alert(`管理者権限がありません。`),await e(d),location.replace(`./login.html`),Error(`管理者権限がありません。`);var h=null;async function ce(){if(h)return h;console.log(`管理者UID:`,m.uid);let e=await c(f);console.log(`ListUsers取得結果:`,e),console.log(`ListUsersのdata:`,e.data),console.log(`ListUsersのusers:`,e.data?.users);let t=e.data?.users??[];console.log(`========== 管理者照合デバッグ ==========`),console.log(`Firebase UID:`,m.uid),console.log(`取得ユーザー数:`,t.length),t.forEach((e,t)=>{console.log(`ユーザー ${t+1}:`,{userId:e.userId,displayName:e.displayName,userType:e.userType,firebaseUid:e.firebaseUid})});let n=t.find(e=>e.firebaseUid===m.uid&&e.userType===`admin`);if(console.log(`照合対象ユーザー:`,n),!n?.userId)throw Error(`Firebase UIDに対応するDBユーザーが見つかりません。`);return h=n.userId,console.log(`DB管理者ユーザーを確認:`,h),h}document.getElementById(`logout-button`)?.addEventListener(`click`,async()=>{if(confirm(`ログアウトしますか？`))try{await e(d),location.replace(`./login.html`)}catch(e){console.error(`ログアウトエラー:`,e),alert(`ログアウトに失敗しました。`)}});var g=null,_=null,le=null,v=null,y=null,ue={id:`bunkyo`,name:`???? ???????`,bounds:[[35.3679,139.4108],[35.3717,139.4161]]},de=[`危険`,`注射器`,`針`,`ガラス`,`割れ`,`薬品`,`刃物`,`バッテリー`,`医療`];function fe(e){if(e.danger===!0)return!0;let t=`${e.comment||``} ${e.type||``}`;return de.some(e=>t.includes(e))}function pe(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s||1e-12)+o&&(r=!r)}return r}function me(e,t,n){if(!n||!n.length||!pe(e,t,n[0]))return!1;for(let r=1;r<n.length;r++)if(pe(e,t,n[r]))return!1;return!0}function he(e,t){let n=Number(e),r=Number(t),[[i,a],[o,s]]=ue.bounds;if(Number.isFinite(n)&&Number.isFinite(r)&&n>=i&&n<=o&&r>=a&&r<=s)return!0;if(!_||!Array.isArray(_.features))return!1;for(let n of _.features){let r=n?.geometry;if(r){if(r.type===`Polygon`&&me(t,e,r.coordinates))return!0;if(r.type===`MultiPolygon`){for(let n of r.coordinates)if(me(t,e,n))return!0}}}return!1}function ge(e){if(!e)return`日時不明`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}function _e(e){if(!e)return`日時不明`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`日時不明`;let n=Math.floor(Math.max(0,Date.now()-t.getTime())/6e4),r=Math.floor(n/60),i=Math.floor(r/24);return i>0?`${i}日${r%24}時間`:r>0?`${r}時間${n%60}分`:`${n}分`}function ve(e,t){let n=document.createElement(`div`);n.style.minWidth=`190px`,n.style.maxWidth=`250px`,n.style.color=`#0f172a`,e.postedAt||e.date;let r=t?`⚠️ 危険物投稿`:`ごみ投稿`,i=e.postedAt?ge(e.postedAt):e.date||`日時不明`,a=e.postedAt?_e(e.postedAt):`日時不明`;return n.innerHTML=`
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
  `,n}function ye(){if(!g||!le||!v||!y||(le.clearLayers(),v.clearLayers(),y.clearLayers(),!_))return;let e=b.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude);return Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180}).filter(e=>(e.collectionStatus||e.status)!==`回収済み`&&he(Number(e.latitude),Number(e.longitude))),t=new Map;e.forEach(e=>{let n=Number(e.latitude),r=Number(e.longitude),i=`${Math.floor(r/.0022)}_${Math.floor(n/.0018)}`;t.has(i)||t.set(i,{count:0,sumLat:0,sumLng:0});let a=t.get(i);a.count++,a.sumLat+=n,a.sumLng+=r});let n=1;t.forEach(e=>{let t=e.count,r=e.sumLat/t,i=e.sumLng/t,a=t>=3,o=a?`#ef4444`:`#facc15`,s=a?`#dc2626`:`#eab308`,c=a?`優先清掃エリア（ごみ多め）`:`清掃推奨エリア（ごみ少なめ）`;L.circle([r,i],{radius:160,color:s,fillColor:o,fillOpacity:a?.6:.55,weight:2}).bindPopup(`
        <strong>推奨清掃ゾーン #${n++}</strong><br>
        未回収ごみ：${t}件<br>
        ${c}
      `).addTo(le)}),e.filter(fe).forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).bindPopup(`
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
        `,iconSize:[36,36],iconAnchor:[18,18]});L.marker([t,n],{icon:r,zIndexOffset:1e3}).bindPopup(ve(e,!0)).addTo(y)});let r=L.divIcon({className:``,html:`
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
    `,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});e.forEach(e=>{fe(e)||L.marker([Number(e.latitude),Number(e.longitude)],{icon:r}).bindPopup(ve(e,!1)).addTo(y)});let i=document.getElementById(`post-map-status`);i&&(i.textContent=`地図表示中：海岸区域・未回収投稿 ${e.length}件・清掃推奨エリア ${t.size}か所`)}function be(){let e=document.getElementById(`post-map`),t=document.getElementById(`post-map-status`);!e||!window.L?t&&(t.textContent=`地図ライブラリを読み込めませんでした。`):g?(g.invalidateSize(),ye()):(g=L.map(`post-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(g),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(g),le=L.layerGroup().addTo(g),v=L.layerGroup().addTo(g),y=L.layerGroup().addTo(g),L.rectangle(ue.bounds,{color:`#06b6d4`,fillColor:`#0891b2`,fillOpacity:.25,weight:2}).bindPopup(`<strong>???? ???????</strong><br>??????????`).addTo(g),fetch(`./coastal_zones.geojson?v=2`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`海岸区域GeoJSONの形式が不正です。`);_=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(g),console.log(`[管理者地図] 海岸区域読み込み完了:`,e.features.length),ye(),z&&J()}).catch(e=>{console.error(`[管理者地図] 海岸区域GeoJSON読み込みエラー:`,e),t&&(t.textContent=`海岸区域データを読み込めませんでした。`)}),fetch(`../Untitled.geojson`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(e=>{if(!e||e.type!==`FeatureCollection`||!Array.isArray(e.features))throw Error(`ごみ置き場GeoJSONの形式が不正です。`);let t=L.divIcon({className:``,html:`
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
          `)}}).addTo(g),console.log(`[管理者地図] ごみ置き場読み込み完了:`,e.features.length)}).catch(e=>{console.warn(`[管理者地図] ごみ置き場GeoJSON読み込みエラー:`,e)}),setTimeout(()=>{g&&(g.invalidateSize(),ye())},300))}var b=[{id:1,date:`2026/10/12 09:42`,place:`藤沢市・海岸西側`,type:`注射器のような物`,comment:`砂浜に落ちている。直接触れていない。`,priority:`高`,status:`未対応`,danger:!0,age:`12分前`,icon:`⚠`},{id:2,date:`2026/10/12 09:18`,place:`茅ヶ崎市・中央付近`,type:`漂着プラスチック`,comment:`ペットボトルや包装材がまとまっている。`,priority:`中`,status:`未対応`,danger:!1,age:`36分前`,icon:`♻`},{id:3,date:`2026/10/12 08:55`,place:`平塚市・東側`,type:`ごみ袋の集積`,comment:`指定置き場に袋が4つあります。`,priority:`中`,status:`対応中`,danger:!1,age:`59分前`,icon:`▤`},{id:4,date:`2026/10/12 08:31`,place:`鎌倉市・海岸付近`,type:`毒性生物の疑い`,comment:`青い生物が複数打ち上がっている。`,priority:`高`,status:`未対応`,danger:!0,age:`1時間23分前`,icon:`⚠`},{id:5,date:`2026/10/11 16:20`,place:`逗子市・海岸中央`,type:`流木・大型ごみ`,comment:`人力での回収が難しそうです。`,priority:`中`,status:`未対応`,danger:!1,age:`昨日`,icon:`🪵`},{id:6,date:`2026/10/11 14:05`,place:`大磯町・西側`,type:`空き缶・包装材`,comment:`少量の散乱ごみです。`,priority:`低`,status:`回収済み`,danger:!1,age:`昨日`,icon:`♻`}],x=[],S=`loading`,C=null,xe=!1,Se=[{title:`危険な漂着生物に注意`,category:`安全情報`,body:`海岸に毒性のある生物が漂着している可能性があります。見つけても触れず、位置と写真を報告してください。`,date:`2026/10/12`},{title:`週末のビーチクリーン参加者募集`,category:`ボランティア募集`,body:`週末の清掃活動に参加できる方を募集しています。活動前に最新のお知らせをご確認ください。`,date:`2026/10/10`}],w=e=>document.querySelector(e),Ce=e=>[...document.querySelectorAll(e)],we=e=>e===`回収済み`?`done`:e===`対応中`?`progress`:`unresolved`,Te=e=>e===`高`?`high`:e===`中`?`medium`:`low`;function Ee(e){return`<span class="status-pill ${we(e)}">${M(e)}</span>`}function T(e){return`<span class="priority-pill ${Te(e)}">優先度 ${M(e)}</span>`}function E(e){let t=w(`#toast`);t&&(t.textContent=e,t.classList.add(`show`),clearTimeout(E.timer),E.timer=setTimeout(()=>{t.classList.remove(`show`)},2400))}function De(){w(`#stat-open`).textContent=b.filter(e=>e.status!==`回収済み`).length,w(`#stat-danger`).textContent=b.filter(e=>e.danger&&e.status!==`回収済み`).length,w(`#stat-bags`).textContent=x.filter(e=>e.status===`未回収`).length,w(`#stat-today`).textContent=b.filter(e=>!!e.dbPostId&&P(e.postedAt)===P(new Date)).length,w(`#nav-report-count`).textContent=b.filter(e=>e.status===`未対応`).length}var D=new Set,O=!1;function k(){let e=document.querySelector(`#selected-post-count`),t=document.querySelector(`#bulk-delete-posts`);if(!e||!t)return;let n=new Set(b.filter(e=>e.dbPostId).map(e=>String(e.dbPostId)));for(let e of D)n.has(e)||D.delete(e);e.textContent=`${D.size}件選択中`,t.disabled=O||D.size===0}function Oe(e,t=!1){let n=``;return e.dbPostId&&(n=e.collectionStatus===`回収済み`?`<button class="mini-btn" data-uncollect-post="${e.id}">未回収に戻す</button>`:`<button class="mini-btn" data-collect-post="${e.id}">回収済みにする</button>`),`
    <tr>
      <td>
        ${!t&&e.dbPostId?`<input type="checkbox" data-select-post="${M(e.dbPostId)}" ${D.has(String(e.dbPostId))?`checked`:``} aria-label="投稿を選択">`:``}
        ${M(e.date)}
      </td>
      <td>
        <span class="table-place">${M(e.place)}</span>
        <span class="table-sub">${e.dbPostId?`実際の投稿`:`デモ位置情報`}</span>
      </td>
      <td>
        <span class="table-tag">${M(e.icon)} ${M(e.type)}</span>
      </td>
      <td>${T(e.priority)}</td>
      <td>${Ee(e.status)}</td>
      <td>
        <button class="mini-btn" data-detail="${e.id}">詳細・対応</button>
        ${n}
        ${e.dbPostId?`<button class="mini-btn" data-delete-post="${e.id}">削除</button>`:``}
      </td>
    </tr>
  `}function ke(){w(`#recent-table`).innerHTML=b.slice(0,4).map(e=>Oe(e,!0)).join(``)}function A(){let e=w(`#report-search`).value.toLowerCase(),t=w(`#status-filter`).value,n=w(`#priority-filter`).value,r=b.filter(r=>`${r.place} ${r.type} ${r.comment}`.toLowerCase().includes(e)&&(t===`all`||r.status===t)&&(n===`all`||r.priority===n));w(`#reports-table`).innerHTML=r.length?r.map(e=>Oe(e)).join(``):`<tr><td colspan="6">該当する投稿はありません。</td></tr>`}function Ae(){let e=b.filter(e=>e.status!==`回収済み`).sort((e,t)=>({高:0,中:1,低:2})[e.priority]-{高:0,中:1,低:2}[t.priority]).slice(0,3);w(`#priority-list`).innerHTML=e.map(e=>`
    <div class="priority-item">
      <div class="priority-symbol ${e.danger?`danger`:`warn`}">
        ${e.danger?`!`:`●`}
      </div>
      <div class="priority-text">
        <strong>${M(e.type)}</strong>
        <small>${M(e.place)} ・ ${M(e.age)}</small>
      </div>
      ${T(e.priority)}
    </div>
  `).join(``)}function je(){let e=b.filter(e=>e.danger&&e.status!==`回収済み`);w(`#danger-cards`).innerHTML=e.length?e.map(e=>`
      <article class="danger-card">
        <div class="danger-card-top">
          ${T(e.priority)}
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
    `).join(``):`<div class="panel">現在、未対応の危険物投稿はありません。</div>`}function j(){let e=w(`#bags-groups`),t=w(`#bags-detail`),n=w(`#bags-table`);if(!x.length){e.innerHTML=`<div class="panel">${S===`loading`?`ごみ袋報告を読み込んでいます。`:S===`error`?`ごみ袋報告を読み込めませんでした。`:`ごみ袋の設置報告はありません。`}</div>`,t.classList.add(`hidden`),e.classList.remove(`hidden`),C=null;return}let r=new Map;x.forEach(e=>{r.has(e.groupKey)||r.set(e.groupKey,[]),r.get(e.groupKey).push(e)});let i=C?r.get(C):null;i?(e.classList.add(`hidden`),t.classList.remove(`hidden`),w(`#bags-detail-title`).textContent=i[0].place,w(`#bags-detail-count`).textContent=`${i.length}件の設置報告`,n.innerHTML=i.map(e=>`
    <tr>
      <td>${M(e.date)}</td>
      <td><span class="table-place">${M(e.place)}</span></td>
      <td>
        <a href="${M(e.photoUrl)}" target="_blank" rel="noopener noreferrer">
          <img
            src="${M(e.photoUrl)}"
            alt="ごみ袋設置報告の写真"
            loading="lazy"
            style="width:88px;height:66px;object-fit:cover;border-radius:6px;"
          >
        </a>
        ${e.note?`<div class="table-sub">${M(e.note)}</div>`:``}
      </td>
      <td>${M(e.reporter)}</td>
      <td>${Ee(e.status===`回収済み`?`回収済み`:`未回収`)}</td>
      <td>
        <button
          class="mini-btn"
          data-bag="${M(e.garbagePlaceId)}"
          data-next="${e.status===`回収済み`?`未回収`:`回収済み`}"
        >${e.status===`回収済み`?`未回収に戻す`:`回収済みにする`}</button>
      </td>
    </tr>
  `).join(``)):(C=null,t.classList.add(`hidden`),e.classList.remove(`hidden`),e.innerHTML=Array.from(r.entries()).map(([e,t])=>{let n=t[0],r=t.filter(e=>e.status!==`回収済み`).length,i=t.length-r;return`
        <article class="bag-place-card">
          <div class="bag-place-card-main">
            <div class="bag-place-card-title">${M(n.place)}</div>
            <div class="bag-place-card-date">最新の報告：${M(n.date)}</div>
          </div>
          <div class="bag-place-card-info">
            <span class="bag-place-count">${t.length}件</span>
            <span class="bag-place-uncollected">未回収 ${r}件</span>
            <span class="bag-place-collected">回収済み ${i}件</span>
          </div>
          <div class="bag-place-card-actions">
            <button type="button"
              class="bag-place-card-open"
              data-bag-group="${M(e)}">
              詳細を見る →
            </button>
            <button type="button"
              class="bag-place-card-collect"
              data-bag-group-collect="${M(e)}"
              ${r===0?`disabled`:``}>
              ${r===0?`すべて回収済み`:`未回収 ${r}件をまとめて回収`}
            </button>
          </div>
        </article>
      `}).join(``))}async function Me(e=!1){S=`loading`,j();try{let t=(await s(f)).data?.garbagePlaces;if(!Array.isArray(t))throw Error(`Invalid garbage place data`);x=t.map(e=>({garbagePlaceId:e.garbagePlaceId,groupKey:`${Number(e.designatedLatitude).toFixed(6)},${Number(e.designatedLongitude).toFixed(6)}`,date:Ie(e.placeAt),place:e.placeName||e.address||`指定置き場 (${Number(e.designatedLatitude).toFixed(5)}, ${Number(e.designatedLongitude).toFixed(5)})`,photoUrl:e.photoUrl,note:e.note||``,reporter:e.placer?.displayName||`投稿者不明`,status:e.collectionStatus,placeAtRaw:e.placeAt})).sort((e,t)=>new Date(t.placeAtRaw).getTime()-new Date(e.placeAtRaw).getTime()),S=`ready`,j(),De(),console.log(`[Data Connect] ごみ袋報告取得件数:`,x.length),e&&E(`ごみ袋報告を ${x.length} 件読み込みました。`)}catch(t){S=`error`,x=[],j(),De(),console.error(`[Data Connect] ごみ袋報告取得エラー:`,t),e&&E(`ごみ袋報告を読み込めませんでした。`)}}async function Ne(e,t){if(!m||!se.includes(m.uid)){E(`管理者権限がありません。`);return}let n=t===`回収済み`;if((n||t===`未回収`)&&confirm(n?`このごみ袋報告を回収済みにしますか？`:`このごみ袋報告を未回収に戻しますか？`))try{n?await r(f,{garbagePlaceId:e}):await i(f,{garbagePlaceId:e}),await Me(!1),E(n?`ごみ袋報告を回収済みに更新しました。`:`ごみ袋報告を未回収に戻しました。`)}catch(e){console.error(`[Data Connect] ごみ袋回収状態更新エラー:`,e),E(`ごみ袋の回収状態を更新できませんでした。`)}}async function Pe(e){if(!m||!se.includes(m.uid)){E(`管理者権限がありません。`);return}if(xe)return;let t=x.filter(t=>t.groupKey===e&&t.status!==`回収済み`);if(t.length===0){E(`この置き場に未回収のごみ袋報告はありません。`);return}if(!confirm(`この置き場の未回収 ${t.length}件をまとめて回収済みにしますか？`))return;xe=!0,j();let n=0,i=0;try{for(let e of t)try{await r(f,{garbagePlaceId:e.garbagePlaceId}),n++}catch(t){console.error(`[Data Connect] ごみ袋一括回収エラー:`,e.garbagePlaceId,t),i++}await Me(!1),E(i===0?`${n}件のごみ袋報告を回収済みにしました。`:`${n}件を回収済みにしました。${i}件は更新できませんでした。`)}catch(e){console.error(`[Data Connect] ごみ袋一括回収処理エラー:`,e),E(`ごみ袋の回収状態を更新できませんでした。`)}finally{xe=!1,j()}}function Fe(){w(`#notice-list`).innerHTML=Se.map(e=>`
    <article class="notice-item">
      <small>${M(e.date)}</small>
      <div>
        <span class="category-label">${M(e.category)}</span>
      </div>
      <strong>${M(e.title)}</strong>
      <p>${M(e.body)}</p>
    </article>
  `).join(``)}function M(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Ie(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`})}async function Le(e){let t=w(`#ai-image-status`),n=w(`#ai-result-image`);if(t&&n)try{let r=await ae(oe,`getGarbageImage`)({postId:String(e).replace(/-/g,``),imageType:`result`});if(console.log(`AI判定画像の取得結果:`,{fields:Object.keys(r.data||{})}),!t.isConnected||!n.isConnected)return;let i=r.data?.imageUrl;if(!i){t.textContent=`AI判定画像がありません`;return}n.onload=()=>{n.style.display=`block`,t.textContent=`AI判定結果`},n.onerror=()=>{n.style.display=`none`,t.textContent=`AI判定画像を表示できませんでした`},n.src=i}catch(e){console.error(`AI判定画像取得エラー:`,e),t.isConnected&&(t.textContent=e.code===`functions/not-found`?`AI判定画像が保存されていません`:`AI判定画像を取得できませんでした`)}}function Re(e){let t=b.find(t=>t.id===Number(e));if(!t)return;let n=``;t.dbPostId&&(n=`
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
      <dd>${T(t.priority)}</dd>

      <dt>状態</dt>
      <dd>${Ee(t.status)}</dd>

      ${n}

      <dt>コメント</dt>
      <dd>${M(t.comment)}</dd>

      <dt>AI判定</dt>
      <dd>${t.danger?`危険物の疑い（要目視確認）`:`危険物判定なし`}</dd>
    </dl>

    <div class="dialog-actions">
      ${r}
    </div>
  `,w(`#detail-dialog`).showModal(),t.dbPostId&&Le(t.dbPostId)}function ze(e){Ce(`.view`).forEach(e=>e.classList.add(`hidden`));let t=w(`#${e}-view`);t&&t.classList.remove(`hidden`),Ce(`.nav-item`).forEach(t=>t.classList.toggle(`active`,t.dataset.view===e));let n={dashboard:`ダッシュボード`,reports:`ごみ投稿管理`,danger:`危険物確認`,bags:`ごみ袋回収管理`,notices:`お知らせ管理`,cleaning:`清掃計画`};w(`#page-title`).textContent=n[e]||`管理画面`,e===`reports`&&A(),e===`dashboard`&&g&&setTimeout(()=>g.invalidateSize(),80),e===`cleaning`&&setTimeout(()=>Qe(),80),window.scrollTo({top:0,behavior:`smooth`})}async function Be(e,t){if(!e?.dbPostId)E(`実際の投稿が見つかりません。`);else if(!m||!se.includes(m.uid))E(`管理者権限がありません。`);else if(confirm(t?`この投稿を回収済みにしますか？`:`この投稿を未回収に戻しますか？`))try{if(t){let t=await ce();await o(f,{postId:e.dbPostId,collectorId:t})}else await a(f,{postId:e.dbPostId});w(`#detail-dialog`).close(),await R(!1),E(t?`投稿を回収済みに更新しました。`:`投稿を未回収に戻しました。`)}catch(e){console.error(`回収状態更新エラー:`,e),E(t?`回収済みへの更新に失敗しました。`:`未回収への更新に失敗しました。`)}}document.addEventListener(`click`,async e=>{let n=e.target.closest(`[data-view]`);n&&ze(n.dataset.view);let r=e.target.closest(`[data-goto]`);r&&ze(r.dataset.goto);let i=e.target.closest(`[data-detail]`);i&&Re(i.dataset.detail);let a=e.target.closest(`[data-collect-post]`);if(a){await Be(b.find(e=>e.id===Number(a.dataset.collectPost)),!0);return}let o=e.target.closest(`[data-uncollect-post]`);if(o){await Be(b.find(e=>e.id===Number(o.dataset.uncollectPost)),!1);return}let s=e.target.closest(`[data-delete-post]`);if(s){let e=b.find(e=>e.id===Number(s.dataset.deletePost));if(!e||!e.dbPostId){E(`削除対象の投稿が見つかりません。`);return}if(!confirm(`この投稿を削除しますか？関連する通知も削除されます。`))return;try{await t(f,{postId:e.dbPostId}),await R(!1),E(`投稿を削除しました。`)}catch(e){console.error(`投稿削除エラー:`,e),E(`投稿の削除に失敗しました。`)}return}let c=e.target.closest(`[data-status]`);if(c){let e=b.find(e=>e.id===Number(c.dataset.status));e&&!e.dbPostId&&(e.status=c.dataset.next,w(`#detail-dialog`).close(),Ve(),E(`投稿 #${e.id} を「${e.status}」に更新しました`));return}let l=e.target.closest(`[data-bag-group-collect]`);if(l){await Pe(l.dataset.bagGroupCollect);return}let u=e.target.closest(`[data-bag-group]`);if(u){C=u.dataset.bagGroup,j();return}if(e.target.closest(`[data-bags-back]`)){C=null,j();return}let ee=e.target.closest(`[data-bag]`);ee&&await Ne(ee.dataset.bag,ee.dataset.next)}),document.addEventListener(`change`,e=>{let t=e.target.closest(`[data-select-post]`);if(!t)return;let n=String(t.dataset.selectPost);t.checked?D.add(n):D.delete(n),k()}),document.querySelector(`#clear-post-selection`)?.addEventListener(`click`,()=>{D.clear(),A(),k()}),document.querySelector(`#bulk-delete-posts`)?.addEventListener(`click`,async()=>{if(O)return;let e=b.filter(e=>e.dbPostId&&D.has(String(e.dbPostId)));if(e.length===0){E(`削除対象の投稿がありません。`);return}if(!confirm(`選択した${e.length}件の投稿を削除しますか？\nこの操作は取り消せません。`))return;O=!0,k();let n=0,r=0;try{for(let i of e)try{await t(f,{postId:i.dbPostId}),D.delete(String(i.dbPostId)),n++}catch(e){console.error(`一括削除エラー:`,i.dbPostId,e),r++}await R(!1),alert(`一括削除が終了しました。\n成功：${n}件\n失敗：${r}件`)}catch(e){console.error(`一覧の再読み込みエラー:`,e),alert(`一覧の更新に失敗しました。\n成功：${n}件\n失敗：${r}件`)}finally{O=!1,k()}}),w(`#report-search`).addEventListener(`input`,A),w(`#status-filter`).addEventListener(`change`,A),w(`#priority-filter`).addEventListener(`change`,A);function Ve(){De(),ke(),A(),Ae(),je(),j(),F()}w(`#notice-form`).addEventListener(`submit`,e=>{e.preventDefault(),Se.unshift({title:w(`#notice-title`).value.trim(),category:w(`#notice-category`).value,body:w(`#notice-body`).value.trim(),date:new Date().toLocaleDateString(`ja-JP`)}),Fe(),e.target.reset(),E(`お知らせをデモ画面に追加しました`)});var N=`loading`,He=0;function P(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=new Intl.DateTimeFormat(`ja-JP`,{timeZone:`Asia/Tokyo`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),r=e=>n.find(t=>t.type===e)?.value||``;return`${r(`year`)}-${r(`month`)}-${r(`day`)}`}function Ue(){return{start:w(`#export-start-date`).value,end:w(`#export-end-date`).value,status:w(`#export-status`).value,danger:w(`#export-danger`).value}}function We(){if(N!==`ready`)return null;let e=Ue();return e.start&&e.end&&e.start>e.end?null:b.filter(t=>{if(!t.dbPostId)return!1;let n=P(t.postedAt);return!((e.start||e.end)&&!n||e.start&&n<e.start||e.end&&n>e.end||e.status===`uncollected`&&t.status===`回収済み`||e.status===`回収済み`&&t.status!==`回収済み`||e.danger===`danger`&&!t.danger)})}function F(){let e=w(`#export-summary`),t=w(`#export-btn`),n=w(`#create-report-btn`);if(!e||!t)return;if(N!==`ready`){e.textContent=N===`loading`?`投稿データを読み込んでいます...`:`投稿データの取得に失敗しました。画面を再読み込みしてください。`,t.disabled=!0,n&&(n.disabled=!0);return}let r=We();if(r===null){e.textContent=`開始日は終了日以前の日付を指定してください。`,t.disabled=!0,n&&(n.disabled=!0);return}let i=r.filter(e=>e.status===`回収済み`).length,a=r.filter(e=>e.danger).length;e.textContent=`出力対象：${r.length}件 ／ 回収済み：${i}件 ／ 未回収：${r.length-i}件 ／ 危険物の疑い：${a}件`,t.disabled=r.length===0,n&&(n.disabled=r.length===0)}function Ge(e){let t=e.length,n=e.filter(e=>e.status===`回収済み`).length,r=t-n,i=t>0?(n/t*100).toFixed(1):null,a=e.filter(e=>e.danger),o=a.filter(e=>e.status===`回収済み`).length,s=new Map,c=new Map,l=new Map;return e.forEach(e=>{[...new Set(String(e.type||`ごみ投稿`).split(/[、,，]/).map(e=>e.trim()).filter(Boolean))].forEach(e=>{s.set(e,(s.get(e)||0)+1)});let t=P(e.postedAt)||`日時不明`;c.has(t)||c.set(t,{date:t,total:0,collected:0,uncollected:0});let n=c.get(t);if(n.total++,e.status===`回収済み`){n.collected++;let t=e.collectorName||`担当者不明`;l.set(t,(l.get(t)||0)+1)}else n.uncollected++}),{total:t,collected:n,uncollected:r,collectionRate:i,dangerTotal:a.length,dangerCollected:o,dangerUncollected:a.length-o,types:Array.from(s,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count),daily:Array.from(c.values()).sort((e,t)=>e.date.localeCompare(t.date)),collectors:Array.from(l,([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count)}}function I(e,t){return`
    <table>
      <thead><tr>${e.map(e=>`<th>${M(String(e??``))}</th>`).join(``)}</tr></thead>
      <tbody>${t.length?t.map(e=>`
        <tr>
          ${e.map(e=>`<td>${M(String(e??``))}</td>`).join(``)}
        </tr>
      `).join(``):`<tr><td colspan="${e.length}">該当データなし</td></tr>`}</tbody>
    </table>
  `}function Ke(){let e=We();if(e===null||e.length===0){E(`報告書の出力条件を確認してください`);return}let t=Ge(e),n=Ue(),r=`${n.start||`指定なし`} ～ ${n.end||`指定なし`}`,i=n.status===`all`?`すべて`:n.status===`uncollected`?`未回収`:`回収済み`,a=n.danger===`danger`?`危険物の疑いあり`:`すべて`,o=t.collectionRate===null?`算出不可`:`${t.collectionRate}%`,s=Math.max(1,...t.types.map(e=>e.count)),c=t.types.map(e=>`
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
  `).join(``),l=window.open(``,`_blank`,`width=1000,height=850`);if(!l){E(`ポップアップを許可してください`);return}l.opener=null;let u=Ie(new Date);l.document.write(`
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
          作成日時：${M(u)}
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

        ${I([`項目`,`件数`],[[`危険物の疑いがある投稿`,t.dangerTotal],[`回収済み`,t.dangerCollected],[`未回収`,t.dangerUncollected]])}

        <h2>3. ごみの種類別投稿件数</h2>

        ${c||`<p>該当データなし</p>`}

        ${I([`ごみの種類`,`投稿件数`],t.types.map(e=>[e.name,e.count]))}

        <h2>4. 日別投稿・回収状況</h2>

        ${I([`投稿日`,`投稿件数`,`回収済み`,`未回収`],t.daily.map(e=>[e.date,e.total,e.collected,e.uncollected]))}

        <h2>5. 回収担当者別集計</h2>

        ${I([`担当者`,`回収済み件数`],t.collectors.map(e=>[e.name,e.count]))}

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
  `),l.document.close(),l.document.getElementById(`print-report`).addEventListener(`click`,()=>{l.print()}),l.document.getElementById(`close-report`).addEventListener(`click`,()=>{l.close()})}w(`#create-report-btn`).addEventListener(`click`,Ke);function qe(e){let t=String(e??``);return typeof e!=`number`&&(/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(t)||/^[\t\r\n]/.test(t))&&(t=`'`+t),`"${t.replaceAll(`"`,`""`)}"`}function Je(e,t,n){let r=[e,...t].map(e=>e.map(qe).join(`,`)).join(`\r
`),i=new Blob([`﻿`+r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}w(`#export-btn`).addEventListener(`click`,()=>{let e=We();if(e===null){E(`期間の指定を確認してください`);return}if(e.length===0){E(`出力対象の投稿がありません`);return}let t=[`投稿ID`,`投稿日時`,`場所`,`緯度`,`経度`,`ごみ情報`,`危険物の疑い`,`コメント`,`優先度`,`回収状況`,`回収者`,`回収日時`],n=e.map(e=>[e.dbPostId,e.date,e.place,e.latitude??``,e.longitude??``,e.type,e.danger?`あり`:`記録なし`,e.comment,e.priority,e.status,e.collectorName||``,e.collectedAt||``]),r=Ue();Je(t,n,`kaigan_reports_${r.start||`all`}_${r.end||`all`}.csv`),E(`${n.length}件のCSVを書き出しました`)}),[`export-start-date`,`export-end-date`,`export-status`,`export-danger`].forEach(e=>{document.getElementById(e).addEventListener(`change`,F)}),w(`#today-label`).textContent=new Date().toLocaleDateString(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,weekday:`short`}),Ve(),Fe(),be(),R(),Me();async function R(e=!0){let t=++He;N=`loading`,F(),console.log(`[Data Connect] 投稿取得を開始`);try{let r=await n(f);if(t!==He)return;let i=r.data?.garbagePosts;if(!Array.isArray(i))throw Error(`Invalid report data`);console.log(`[Data Connect] 取得件数:`,i.length),b.splice(0,b.length,...i.map((e,t)=>{let n=e.collectionStatus===`回収済み`;return{id:t+1,dbPostId:e.postId,date:Ie(e.postedAt),place:`${Number(e.latitude).toFixed(5)}, ${Number(e.longitude).toFixed(5)}`,type:e.aiResult||`ごみ投稿`,comment:e.comment||``,priority:e.hazardous?`高`:`中`,status:n?`回収済み`:`未対応`,collectionStatus:e.collectionStatus,collectorName:e.collector?.displayName||(n?`管理者`:``),collectedAt:Ie(e.collectedAt),collectedAtRaw:e.collectedAt,postedAt:e.postedAt,danger:!!e.hazardous,age:e.user?.displayName||`投稿者不明`,icon:e.hazardous?`⚠`:`🗑️`,photoUrl:e.photoUrl,latitude:e.latitude,longitude:e.longitude}})),N=`ready`,Ze(),Ve(),ye(),z&&J(),e&&E(`実際の投稿を ${i.length} 件読み込みました`)}catch(n){if(t!==He)return;N=`error`,F(),console.error(`[Data Connect] 投稿取得エラー:`,n),e&&E(`投稿データを読み込めませんでした。`)}}var z=null,B=null,V=null,H=null,U=null,W=null,G=null,Ye=null,Xe=!1;function K(e){if(e==null||e===``)return null;if(e instanceof Date){let t=e.getTime();return Number.isFinite(t)?t:null}if(typeof e.toDate==`function`){let t=e.toDate(),n=t instanceof Date?t.getTime():NaN;return Number.isFinite(n)?n:null}if(typeof e==`object`&&e.seconds!==void 0){let t=Number(e.seconds)*1e3+Number(e.nanoseconds||0)/1e6;return Number.isFinite(t)?t:null}if(typeof e==`number`){let t=e<1e11?e*1e3:e;return Number.isFinite(t)?t:null}let t=new Date(e).getTime();return Number.isFinite(t)?t:null}function q(e){return new Date(e).toLocaleString(`ja-JP`,{timeZone:`Asia/Tokyo`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`})}function Ze(){let e=document.getElementById(`cleaning-time-slider`);if(!e)return;let t=Date.now(),n=b.map(e=>K(e.postedAt)).filter(e=>e!==null),r=b.filter(e=>e.collectionStatus!==`回収済み`&&K(e.collectedAtRaw)===null).map(e=>K(e.postedAt)).filter(e=>e!==null);Ye=r.length?Math.min(...r):n.length?Math.min(...n):t,G=t;let i=document.getElementById(`cleaning-time-range`),a=i?i.value:`all`,o=Number(a);W=a===`all`?Ye:t-o*24*60*60*1e3;let s=Number(e.value),c=Xe&&Number.isFinite(s)?Math.min(G,Math.max(W,s)):G;e.min=String(W),e.max=String(G),e.step=`1`,e.value=String(c);let l=document.getElementById(`cleaning-time-start-label`),u=document.getElementById(`cleaning-time-end-label`);l&&(l.textContent=a===`all`&&r.length===0?`未回収投稿なし`:q(W)),u&&(u.textContent=q(G)),Xe=!0}function J(){if(!z||!B||!V||!H)return;B.clearLayers(),V.clearLayers(),H.clearLayers();let e=document.getElementById(`cleaning-time-slider`),t=document.getElementById(`cleaning-time-label`),n=document.getElementById(`cleaning-count-label`),r=document.getElementById(`cleaning-map-status`);Xe||Ze();let i=e?Number(e.value):Date.now();if(t&&(t.textContent=Number.isFinite(i)?q(i):`時刻を取得できません`),!_){r&&(r.textContent=`海岸区域データを読み込んでいます...`);return}let a=b.filter(e=>{let t=Number(e.latitude),n=Number(e.longitude),r=K(e.postedAt),a=K(e.collectedAtRaw);return!Number.isFinite(t)||!Number.isFinite(n)||t<-90||t>90||n<-180||n>180||r===null||r>i||a!==null&&i>=a?!1:he(t,n)});n&&(n.textContent=`選択時点の未回収投稿: ${a.length}件`);let o=new Map;a.forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude),r=`${Math.floor(n/.0022)}_${Math.floor(t/.0018)}`;o.has(r)||o.set(r,{count:0,sumLat:0,sumLng:0});let i=o.get(r);i.count++,i.sumLat+=t,i.sumLng+=n});let s=1;o.forEach(e=>{let t=e.count>=3;L.circle([e.sumLat/e.count,e.sumLng/e.count],{radius:160,color:t?`#dc2626`:`#eab308`,fillColor:t?`#ef4444`:`#facc15`,fillOpacity:t?.6:.55,weight:2}).bindPopup(`<strong>推奨清掃ゾーン #${s++}</strong><br>未回収ごみ：${e.count}件`).addTo(B)});let c=L.divIcon({className:``,html:`<div style="width:36px;height:36px;background:#ef4444;color:white;border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3);font-size:18px;">⚠️</div>`,iconSize:[36,36],iconAnchor:[18,18]}),l=L.divIcon({className:``,html:`<div style="width:34px;height:34px;background:#ffffff;border:3px solid #f97316;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25);font-size:18px;">🗑️</div>`,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-17]});a.forEach(e=>{let t=Number(e.latitude),n=Number(e.longitude);fe(e)?(L.circle([t,n],{radius:85,color:`#9333ea`,fillColor:`#a855f7`,fillOpacity:.65,weight:2}).addTo(V),L.marker([t,n],{icon:c,zIndexOffset:1e3}).bindPopup(ve(e,!0)).addTo(H)):L.marker([t,n],{icon:l}).bindPopup(ve(e,!1)).addTo(H)}),r&&(r.textContent=`表示中（${q(i)}）：海岸区域・未回収投稿 ${a.length}件・清掃推奨エリア ${o.size}か所`)}function Qe(){if(!document.getElementById(`cleaning-map`)||!window.L)return;if(z){z.invalidateSize(),J();return}z=L.map(`cleaning-map`,{zoomControl:!1}).setView([35.3168,139.3985],14),L.control.zoom({position:`bottomright`}).addTo(z),L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg`,{minZoom:10,maxZoom:20,maxNativeZoom:18,attribution:`地理院タイル`}).addTo(z),B=L.layerGroup().addTo(z),V=L.layerGroup().addTo(z),H=L.layerGroup().addTo(z),L.rectangle(ue.bounds,{color:`#06b6d4`,fillColor:`#0891b2`,fillOpacity:.25,weight:2}).bindPopup(`<strong>???? ???????</strong><br>??????????`).addTo(z),_?(L.geoJSON(_,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(z),J()):fetch(`./coastal_zones.geojson?v=2`).then(e=>e.ok?e.json():null).then(e=>{e&&e.type===`FeatureCollection`&&Array.isArray(e.features)&&(_=e,L.geoJSON(e,{style:()=>({color:`#0891b2`,weight:1,fillColor:`#06b6d4`,fillOpacity:.25})}).addTo(z)),J()}).catch(()=>J());let e=document.getElementById(`cleaning-time-slider`),t=document.getElementById(`cleaning-play-btn`);e&&e.addEventListener(`input`,()=>{U&&(clearInterval(U),U=null,t&&(t.textContent=`▶ 再生`)),J()});let n=document.getElementById(`cleaning-time-range`);n&&e&&n.addEventListener(`change`,()=>{U&&(clearInterval(U),U=null,t&&(t.textContent=`▶ 再生`)),Ze(),J()}),t&&e&&t.addEventListener(`click`,()=>{if(U){clearInterval(U),U=null,t.textContent=`▶ 再生`;return}let n=Number(e.min),r=Number(e.max),i=r-n;if(!Number.isFinite(i)||i<=0){J();return}Number(e.value)>=r&&(e.value=String(n)),J(),t.textContent=`⏸ 停止`;let a=Math.max(1,Math.ceil(i/100));U=setInterval(()=>{let n=Math.min(r,Number(e.value)+a);e.value=String(n),J(),n>=r&&(clearInterval(U),U=null,t.textContent=`▶ 再生`)},500)}),setTimeout(()=>{z&&(z.invalidateSize(),J())},250)}var $e=()=>ie(p),et=()=>ne(p),tt=e=>te(p,e),nt=e=>ee(p,e),rt=e=>re(p,e),it=e=>u(p,e),at=[`hRlJwg9MjVcKsGm4ugvb37oxRlt2`,`uRg1XoqhezLs4zu70SynLuBfUpD2`],Y=[`気象・海象情報`,`ボランティア募集`,`危険物情報`,`その他`],X=e=>document.querySelector(e),Z=[],ot=Y[0],st=[],ct=!1,lt=null;function Q(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function ut(e){let t=String(e??``).trim();if(/^data:image\/(?:jpeg|png|gif|webp);base64,[a-z0-9+/]+=*$/i.test(t))return t;try{let e=new URL(t);return[`http:`,`https:`].includes(e.protocol)?e.href:``}catch{return``}}function $(e,t=!1){let n=X(`#announcement-status`);n||(n=document.createElement(`p`),n.id=`announcement-status`,n.setAttribute(`role`,`status`),X(`#notice-form`)?.after(n)),n.textContent=e,n.style.color=t?`#c62828`:``}function dt(e){if(!e)return`日時未設定`;let t=new Date(e);return Number.isNaN(t.getTime())?`日時不明`:t.toLocaleString(`ja-JP`)}function ft(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}T${n(t.getHours())}:${n(t.getMinutes())}`}function pt(e){if(!e)return null;let t=new Date(e);return Number.isNaN(t.getTime())?null:t.toISOString()}function mt(){let e=X(`#notice-category`)?.value,t=X(`#notice-external-url-wrap`),n=X(`#notice-source-post-wrap`);if(t&&(t.hidden=e!==`ボランティア募集`),e===`ボランティア募集`){let e=X(`#notice-external-url`);e&&!e.value.trim()&&(e.value=`https://www.bikazaidan.or.jp/bcuform_zuiji/`)}n&&(n.hidden=e!==`危険物情報`),ht()}function ht(){let e=X(`#notice-source-post`),t=X(`#notice-source-preview`);if(!e||!t)return;let n=e.value,r=st.find(e=>e.postId===n),i=e.selectedOptions[0]?.dataset.photo||r?.photoUrl||``,a=ut(String(i).trim());t.onerror=()=>{t.removeAttribute(`src`),t.hidden=!0,console.warn(`危険物投稿の画像を読み込めませんでした:`,n)},a?(t.src=a,t.alt=`選択した危険物投稿の写真`,t.hidden=!1):(t.removeAttribute(`src`),t.hidden=!0)}async function gt(){st=[...(await et()).data?.garbagePosts??[]];let e=X(`#notice-source-post`);if(e){e.innerHTML=`<option value="">危険物の投稿を選択してください</option>`;for(let t of st){let n=document.createElement(`option`);n.value=t.postId,n.textContent=`${dt(t.postedAt)} / ${t.postId}`,n.dataset.photo=t.photoUrl??``,e.appendChild(n)}ht()}}function _t(){let e=X(`#notice-list`);if(!e)return;let t=X(`#notice-category-tabs`);if(t&&t.querySelectorAll(`[data-category]`).forEach(e=>{let t=e.dataset.category===ot;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))}),Z.length===0){e.innerHTML=`<p>登録済みのお知らせはありません。</p>`;return}let n=Z.filter(e=>e.announcementType===ot);e.innerHTML=n.length===0?`<p>「${Q(ot)}」のお知らせはありません。</p>`:n.map(e=>{let t=ut(e.externalUrl);return`
      <article class="notice-item" data-id="${Q(e.announcementId)}">
        <small>登録日時：${Q(dt(e.publishedAt))}</small>
        <div><span class="category-label">${Q(e.announcementType)}</span></div>
        <strong>${Q(e.title)}</strong>
        <p>${Q(e.body)}</p>
        <p>公開開始：${Q(dt(e.publishFrom))}</p>
        <p>公開終了：${Q(dt(e.publishedUntil))}</p>
        <p>公開状態：${e.isPublished?`公開設定`:`非公開設定`}</p>
        ${t?`<p><a href="${Q(t)}" target="_blank" rel="noopener noreferrer">関連サイト</a></p>`:``}
        ${e.sourcePostId?`<p>関連投稿ID：${Q(e.sourcePostId)}</p>`:``}
        <div class="announcement-actions">
          <button type="button" data-action="edit">編集</button>
          <button type="button" data-action="delete">削除</button>
        </div>
      </article>
    `}).join(``)}async function vt(){$(`お知らせを読み込んでいます。`),Z=[...(await $e()).data?.announcements??[]],Z.sort((e,t)=>new Date(t.publishedAt??0)-new Date(e.publishedAt??0)),_t(),$(`お知らせを読み込みました。`)}function yt(){let e=X(`#notice-category`).value,t=X(`#notice-external-url`).value.trim(),n=X(`#notice-source-post`),r=n?.selectedOptions[0];return{title:X(`#notice-title`).value.trim(),body:X(`#notice-body`).value.trim(),announcementType:e,publishFrom:pt(X(`#notice-publish-from`).value),publishedUntil:pt(X(`#notice-published-until`).value),externalUrl:e===`ボランティア募集`&&t||null,sourcePostId:e===`危険物情報`&&n.value||null,sourcePhotoUrl:e===`危険物情報`&&r?.dataset.photo||null}}function bt(e){if(!e.title||!e.body)throw Error(`タイトルと本文を入力してください。`);if(!Y.includes(e.announcementType))throw Error(`カテゴリを選択し直してください。`);if(!e.publishFrom||!e.publishedUntil)throw Error(`公開開始日時と公開終了日時を入力してください。`);if(new Date(e.publishedUntil)<=new Date(e.publishFrom))throw Error(`公開終了日時は公開開始日時より後にしてください。`);if(e.announcementType===`ボランティア募集`&&(!e.externalUrl||!ut(e.externalUrl)))throw Error(`有効なURL（httpまたはhttps）を入力してください。`);if(e.announcementType===`危険物情報`&&!e.sourcePostId)throw Error(`関連する危険物投稿を選択してください。`)}function xt(){let e=X(`#notice-form`);e?.reset(),lt=null;let t=e?.querySelector(`button[type="submit"]`);t&&(t.textContent=`登録`);let n=X(`#notice-cancel-edit`);n&&(n.hidden=!0),mt(),$(`入力内容をリセットしました。`)}function St(e){lt=e.announcementId,X(`#notice-title`).value=e.title??``,X(`#notice-body`).value=e.body??``,X(`#notice-category`).value=e.announcementType??Y[0],X(`#notice-publish-from`).value=ft(e.publishFrom),X(`#notice-published-until`).value=ft(e.publishedUntil),X(`#notice-is-published`).checked=!!e.isPublished,X(`#notice-external-url`).value=e.externalUrl??``;let t=X(`#notice-source-post`);if(t){let n=e.sourcePostId??``,r=[...t.options].find(e=>e.value===n);n&&!r&&(r=document.createElement(`option`),r.value=n,r.textContent=`既存の関連投稿：${n}`,r.dataset.photo=e.sourcePhotoUrl??``,t.appendChild(r)),t.value=n}mt();let n=X(`#notice-form`)?.querySelector(`button[type="submit"]`);n&&(n.textContent=`更新`);let r=X(`#notice-cancel-edit`);r&&(r.hidden=!1),$(`編集内容を入力し、更新ボタンを押してください。`),X(`#notice-form`)?.scrollIntoView({behavior:`smooth`,block:`start`})}async function Ct(e){e.preventDefault(),e.stopImmediatePropagation();let t=X(`#notice-form`)?.querySelector(`button[type="submit"]`),n=!!lt,r=lt;try{let e=yt();bt(e);let i=X(`#notice-is-published`).checked,a=n?Z.find(e=>e.announcementId===r):null;if(n&&!a)throw Error(`編集対象のお知らせを確認できません。再読み込みしてください。`);t&&(t.disabled=!0),n?($(`お知らせを更新しています。`),await nt({announcementId:r,...e}),!!a.isPublished!==i&&($(`公開状態を更新しています。`),await rt({announcementId:r,isPublished:i}))):($(`お知らせを登録しています。`),await tt({...e,isPublished:i})),xt(),await vt(),$(n?`お知らせを更新しました。`:`お知らせを登録しました。`)}catch(e){console.error(`お知らせ保存エラー:`,e),$(e.message||`お知らせを保存できませんでした。`,!0)}finally{t&&(t.disabled=!1)}}async function wt(e){let t=e.target.closest(`button[data-action]`);if(!t)return;let n=t.closest(`[data-id]`)?.dataset.id,r=Z.find(e=>e.announcementId===n);if(r)try{if(t.dataset.action===`delete`){if(!confirm(`このお知らせを削除しますか？`))return;t.disabled=!0,await it({announcementId:n}),await vt(),$(`お知らせを削除しました。`);return}t.dataset.action===`edit`&&St(r)}catch(e){console.error(`お知らせ操作エラー:`,e),$(e.message||`お知らせの操作に失敗しました。`,!0),t.disabled=!1}}function Tt(){if(ct)return;let e=X(`#notice-form`),t=X(`#notice-list`);!e||!t?console.error(`お知らせ画面のHTML要素が見つかりません。`):(ct=!0,e.addEventListener(`submit`,Ct,!0),t.addEventListener(`click`,wt),X(`#notice-category-tabs`)?.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-category]`);t&&Y.includes(t.dataset.category)&&(ot=t.dataset.category,_t())}),X(`#notice-category`)?.addEventListener(`change`,mt),X(`#notice-source-post`)?.addEventListener(`change`,ht),X(`#notice-cancel-edit`)?.addEventListener(`click`,xt),mt(),(async()=>{try{await gt()}catch(e){console.error(`危険物投稿読み込みエラー:`,e),$(`危険物投稿を読み込めませんでした。`,!0)}try{await vt()}catch(e){console.error(`お知らせ読み込みエラー:`,e),$(`お知らせを読み込めませんでした。`,!0)}})())}l(d,e=>{e&&(at.includes(e.uid)?Tt():$(`管理者権限がありません。`,!0))});