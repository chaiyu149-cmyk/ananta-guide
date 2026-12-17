export default {
  en: {
    'dlss-4-5.html': {
      updatedLabel: 'Published 27 Aug 2026 · Guide update 17 Dec 2026',
      toc: [
        { id: 'answer', label: 'Quick answer' },
        { id: 'announcement', label: 'What was announced' },
        { id: 'features', label: 'DLSS features explained' },
        { id: 'hardware', label: 'GPU and PC requirements' },
        { id: 'settings', label: 'How to prepare settings' },
        { id: 'sources', label: 'Sources' }
      ],
      body: `
<figure class="figure">
  <img src="../assets/news-dlss-street.jpg" alt="ANANTA street scene with two characters and a flying vehicle, from the official DLSS 4.5 announcement" loading="lazy" width="1600" height="900">
  <figcaption>Official ANANTA image published with the DLSS 4.5 support announcement. Dense city scenes are one of the main use cases for upscaling and frame-generation options.</figcaption>
</figure>

<h2 id="answer">ANANTA DLSS 4.5 support at a glance</h2>
<p>The official ANANTA website confirmed on <strong>27 August 2026</strong> that the PC version will be upgraded from the previously announced DLSS 4 support to <strong>DLSS 4.5</strong>. The announcement names two major components: <strong>Super Resolution</strong> and <strong>Dynamic Multi Frame Generation</strong>, alongside ray-traced rendering.</p>
<p>This is a feature announcement, not a final performance benchmark. NetEase, Naked Rain and NVIDIA had not published ANANTA-specific frame rates, resolution targets, GPU scaling numbers or a complete PC specification table in the announcement reviewed for this update.</p>

<div class="tblwrap">
  <table class="dt">
    <thead><tr><th>Question</th><th>Confirmed information</th><th>Practical caveat</th></tr></thead>
    <tbody>
      <tr><td><b>DLSS version</b></td><td>ANANTA was previously confirmed for DLSS 4 and will be upgraded to DLSS 4.5.</td><td>The exact integration may continue to change before launch.</td></tr>
      <tr><td><b>Super Resolution</b></td><td>Listed in the official Chinese announcement and NVIDIA’s Gamescom summary.</td><td>Quality modes, input resolution and supported presets were not fully detailed.</td></tr>
      <tr><td><b>Frame generation</b></td><td>Dynamic Multi Frame Generation was named.</td><td>Hardware availability and in-game implementation rules must be checked in the final client.</td></tr>
      <tr><td><b>Ray tracing</b></td><td>The official text describes a ray-traced game world.</td><td>Specific effects, such as reflections, shadows or global illumination, were not itemized.</td></tr>
      <tr><td><b>Release timing</b></td><td>NVIDIA described the technology as coming “in the future”; ANANTA’s global launch is currently scheduled for 15 January 2027.</td><td>A feature could arrive at launch or in a later update unless the developer confirms otherwise.</td></tr>
    </tbody>
  </table>
</div>

<figure class="figure">
  <img src="../assets/news-dlss-skyline.jpg" alt="Sunlit ANANTA city skyline from the official DLSS 4.5 announcement" loading="lazy" width="1600" height="900">
  <figcaption>Official city panorama from the same announcement. Ray tracing and high-density architecture can increase GPU load in open-world traversal scenes.</figcaption>
</figure>

<h2 id="announcement">What the official announcement actually said</h2>
<p>The Chinese ANANTA news post introduces the game as an urban open-world RPG spanning districts from Chongxiao to Nova, then states that after previously confirming DLSS 4 support, the game will upgrade to <strong>DLSS 4.5</strong>. According to that post, DLSS 4.5 includes Super Resolution and Dynamic Multi Frame Generation, allowing the ray-traced world to render at higher frame rates and improved image quality.</p>
<p>NVIDIA’s Gamescom 2026 article independently listed ANANTA as a title that would add DLSS 4.5 and ray tracing. The wording matters: a vendor showcase confirms the planned technology partnership, but it does not prove that every DLSS mode, ray-tracing option or frame-generation multiplier will be available on day one.</p>

<h2 id="features">Super Resolution, frame generation and ray tracing explained</h2>
<h3>DLSS Super Resolution</h3>
<p>Super Resolution renders the game below the output resolution and uses an AI model to reconstruct the image for the selected display resolution. In a city game such as ANANTA, this can help when high-density buildings, traffic, crowds, reflections and weather effects reduce native-resolution performance.</p>
<p>NVIDIA says its DLSS 4.5 Super Resolution model uses a second-generation transformer architecture. The visible benefit depends on resolution, quality mode, scene motion, anti-aliasing implementation and the final game integration; a trailer or vendor slide cannot establish the exact image quality players will receive.</p>

<h3>Dynamic Multi Frame Generation</h3>
<p>Frame generation creates additional displayed frames between traditionally rendered frames. “Dynamic” generation adjusts the multiplier instead of always using a fixed 2x, 3x or higher setting, aiming to balance frame rate, image quality and responsiveness.</p>
<p>Generated frames do not replace the need for a responsive base simulation. Fast camera movement, UI-heavy menus, competitive timing and CPU-bound city streaming can still affect the feel of frame generation, so latency-related options should be evaluated in the final build rather than assuming higher FPS always means lower input delay.</p>

<h3>Ray tracing</h3>
<p>Ray-traced lighting, reflections or shadows can improve visual consistency in neon streets, wet surfaces and glass-heavy districts, but they also add GPU work. The official announcement confirms a ray-traced presentation in general terms, but does not provide a per-effect feature list or performance cost for ANANTA.</p>

<h2 id="hardware">GPU support and PC requirements: what is known and unknown</h2>
<div class="tblwrap">
  <table class="dt">
    <thead><tr><th>Topic</th><th>NVIDIA’s general DLSS guidance</th><th>ANANTA-specific status</th></tr></thead>
    <tbody>
      <tr><td><b>DLSS Super Resolution</b></td><td>NVIDIA describes DLSS Super Resolution as available for GeForce RTX GPUs.</td><td>Minimum GPU, VRAM and recommended resolution have not been officially finalized in the materials reviewed.</td></tr>
      <tr><td><b>Dynamic Multi Frame Generation</b></td><td>NVIDIA’s March 2026 NVIDIA App article described the Dynamic Multi Frame Generation override as an RTX 50 Series feature.</td><td>The game’s native implementation, supported multipliers and whether older RTX cards receive a fixed frame-generation option remain unconfirmed.</td></tr>
      <tr><td><b>Ray tracing</b></td><td>Ray-traced effects require compatible hardware acceleration; performance varies by effect and GPU class.</td><td>No official ANANTA ray-tracing preset table or benchmark was available in this announcement.</td></tr>
      <tr><td><b>CPU, RAM and storage</b></td><td>Not determined by DLSS.</td><td>Treat third-party minimum and recommended lists as unverified until NetEase, Naked Rain, Steam or the official PC launcher publishes final specifications.</td></tr>
    </tbody>
  </table>
</div>
<p>Our separate <a href="../guides/pc-requirements.html">ANANTA PC requirements and settings guide</a> tracks store listings and hardware estimates. It should not be treated as an official specification until the developer publishes final minimum and recommended configurations.</p>

<h2 id="settings">How to prepare before launch</h2>
<ol>
  <li><strong>Do not buy a GPU solely from this announcement.</strong> Wait for the final ANANTA system requirements, supported DLSS feature matrix and independent benchmarks.</li>
  <li><strong>Measure a baseline first.</strong> In the release build, record average FPS, 1% lows, frame time and input responsiveness with DLSS disabled before comparing quality modes.</li>
  <li><strong>Test one variable at a time.</strong> Compare resolution scale, DLSS mode, ray-tracing level, crowd density and frame generation separately; changing all options together makes stutter or blur hard to diagnose.</li>
  <li><strong>Watch latency, not only FPS.</strong> If frame generation raises displayed FPS but makes camera movement feel less responsive, compare it with a lower multiplier or native rendering.</li>
  <li><strong>Keep drivers updated.</strong> Use the NVIDIA App or NVIDIA driver release notes for DLSS model support, but avoid assuming a driver override exposes every game-native option.</li>
</ol>
<p>For launch-platform planning, see the <a href="../guides/release-date-platforms.html">release date and platforms guide</a>. For pre-download and account questions, use the <a href="../guides/pre-registration.html">pre-registration guide</a>.</p>

<h2 id="sources">Official sources</h2>
<ul>
  <li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">ANANTA official news: “ANANTA will add support for DLSS 4.5”</a>, 27 August 2026. Images in this article are from that official announcement.</li>
  <li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/#ananta-adding-dlss-4.5" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026 article: ANANTA Adding DLSS 4.5</a>.</li>
  <li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">NVIDIA: DLSS 4.5 Dynamic Multi Frame Generation and Super Resolution overview</a>.</li>
  <li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">ANANTA Steam store page</a> for final system requirements and launch status.</li>
</ul>
`,
      faqTitle: 'ANANTA DLSS 4.5 FAQ',
      faqSubtitle: 'What the official PC graphics announcement confirms and what still needs benchmark verification.',
      faqs: [
        {
          q: 'Will ANANTA support DLSS 4.5?',
          a: 'Yes. The official ANANTA announcement on 27 August 2026 said the game would be upgraded from DLSS 4 to DLSS 4.5, including Super Resolution and Dynamic Multi Frame Generation.'
        },
        {
          q: 'Does DLSS 4.5 guarantee higher FPS in ANANTA?',
          a: 'No specific FPS gain was announced. Improvements depend on GPU, resolution, DLSS mode, ray-tracing settings, CPU performance and the final game implementation.'
        },
        {
          q: 'Which GPUs support ANANTA Dynamic Multi Frame Generation?',
          a: 'The final ANANTA feature matrix was not published. NVIDIA described its Dynamic Multi Frame Generation app override as an RTX 50 Series feature, while DLSS Super Resolution supports GeForce RTX GPUs in NVIDIA’s general documentation.'
        },
        {
          q: 'Does ANANTA have ray tracing?',
          a: 'The official announcement says the ray-traced game world will be rendered with DLSS 4.5 support, but it did not itemize the exact ray-tracing effects or performance presets.'
        },
        {
          q: 'Are the listed ANANTA PC requirements official?',
          a: 'At the time of this update, third-party minimum and recommended lists should remain provisional. Final specifications should be checked on Steam, the official PC launcher or a later developer announcement.'
        },
        {
          q: 'Will DLSS 4.5 be available at launch?',
          a: 'NVIDIA described the integration as coming in the future. The 15 January 2027 launch date is scheduled, but the developer had not confirmed whether every DLSS 4.5 component would be available on day one.'
        }
      ]
    }
  },

  'zh-Hant': {
    'dlss-4-5.html': {
      updatedLabel: '發布：2026-08-27 · 指南更新：2026-12-17',
      toc: [
        { id: 'answer', label: '重點答案' },
        { id: 'announcement', label: '官方公告內容' },
        { id: 'features', label: 'DLSS 功能說明' },
        { id: 'hardware', label: '顯卡與電腦需求' },
        { id: 'settings', label: '設定準備方式' },
        { id: 'sources', label: '資料來源' }
      ],
      body: `
<figure class="figure">
  <img src="../assets/news-dlss-street.jpg" alt="ANANTA 官方 DLSS 4.5 公告中的城市街道畫面，兩名角色與飛行載具位於場景中" loading="lazy" width="1600" height="900">
  <figcaption>官方 DLSS 4.5 支援公告配圖。高密度城市街景是超解析度與畫格生成選項的主要應用場景之一。</figcaption>
</figure>

<h2 id="answer">ANANTA DLSS 4.5 支援重點</h2>
<p>ANANTA 官方網站於 <strong>2026 年 8 月 27 日</strong>確認，PC 版將從先前公布的 DLSS 4 支援升級為 <strong>DLSS 4.5</strong>。公告點名兩項重點：<strong>超解析度（Super Resolution）</strong>與<strong>動態多影格生成（Dynamic Multi Frame Generation）</strong>，並提到具備光線追蹤效果的遊戲世界。</p>
<p>這是一項技術合作與功能支援公告，不等於最終效能測試。截至本次更新，網易、Naked Rain 與 NVIDIA 尚未公布 ANANTA 專屬的幀率、解析度目標、顯卡擴展幅度或完整 PC 配備表。</p>

<div class="tblwrap">
  <table class="dt">
    <thead><tr><th>問題</th><th>已確認資訊</th><th>仍需保留的界線</th></tr></thead>
    <tbody>
      <tr><td><b>DLSS 版本</b></td><td>先前確認支援 DLSS 4，後續將升級為 DLSS 4.5。</td><td>實際整合方式可能在上市前繼續調整。</td></tr>
      <tr><td><b>超解析度</b></td><td>中國官方公告與 NVIDIA Gamescom 文章均列出 Super Resolution。</td><td>畫質模式、內部渲染解析度與模型預設尚未完整說明。</td></tr>
      <tr><td><b>畫格生成</b></td><td>公告點名 Dynamic Multi Frame Generation。</td><td>支援顯卡、倍率與遊戲內開關規則需以最終客戶端為準。</td></tr>
      <tr><td><b>光線追蹤</b></td><td>官方文字提到具備光線追蹤效果的遊戲世界。</td><td>尚未逐項列出反射、陰影、全域照明等具體效果。</td></tr>
      <tr><td><b>上線時程</b></td><td>NVIDIA 以「未來加入」描述該技術；ANANTA 目前預定 2027 年 1 月 15 日全球上市。</td><td>若開發商未另外確認，不能斷言所有功能一定在上市當天提供。</td></tr>
    </tbody>
  </table>
</div>

<figure class="figure">
  <img src="../assets/news-dlss-skyline.jpg" alt="ANANTA 官方 DLSS 4.5 公告中的城市天際線" loading="lazy" width="1600" height="900">
  <figcaption>同一則官方公告中的城市全景。高密度建築、光照與光追效果都可能提高開放世界移動時的 GPU 負載。</figcaption>
</figure>

<h2 id="announcement">官方公告實際說了什麼</h2>
<p>中國 ANANTA 新聞頁先介紹《無限大》是一款都市題材開放世界 RPG，玩家將從重霄到新啟，穿梭於繁華街頭與老城巷陌；隨後說明遊戲此前已確定支援 DLSS 4，如今將升級支援 <strong>DLSS 4.5</strong>，包含超解析度與動態多影格生成，讓具備光線追蹤效果的世界以更高幀率和更好畫質渲染。</p>
<p>NVIDIA 在 Gamescom 2026 文章中也將 ANANTA 列為未來加入 DLSS 4.5 與光線追蹤的作品。需要注意的是，廠商展示能證明技術合作方向，但不能證明每一種 DLSS 模式、光追選項或畫格生成倍率都會在上市當天完整開放。</p>

<h2 id="features">超解析度、畫格生成與光追的差異</h2>
<h3>DLSS 超解析度</h3>
<p>超解析度會以低於輸出解析度的內部畫面進行渲染，再透過 AI 模型重建為顯示器解析度。對於 ANANTA 這類建築密度高、交通與人群複雜、又有大量反射和天氣效果的都市開放世界，它可能有助於改善原生解析度下的效能壓力。</p>
<p>NVIDIA 表示 DLSS 4.5 超解析度採用第二代 transformer 模型。實際畫質仍取決於輸出解析度、畫質模式、場景運動、抗鋸齒實作以及遊戲整合品質，不能只憑發布會片段斷言最終銳利度或鬼影控制。</p>

<h3>動態多影格生成</h3>
<p>畫格生成會在傳統渲染幀之間插入額外生成的畫面。動態模式會依效能與目標更新率調整生成倍率，而不是固定使用 2 倍、3 倍或更高倍率，目標是在幀率、畫質與反應速度之間取得平衡。</p>
<p>生成幀不能完全取代基礎模擬幀。快速轉鏡、UI 密集選單、講求時機的戰鬥，以及 CPU 或串流造成的城市載入卡頓，仍可能影響操作手感；因此不能只看顯示幀率提高，就認定輸入延遲一定更低。</p>

<h3>光線追蹤</h3>
<p>光追光照、反射或陰影可能讓霓虹街道、雨後路面與玻璃建築更一致，但也會增加 GPU 計算負擔。目前官方只概括確認光線追蹤方向，尚未公布 ANANTA 具體啟用哪些光追效果，也沒有公布各選項的效能損耗。</p>

<h2 id="hardware">顯卡支援與 PC 配備的已知與未知</h2>
<div class="tblwrap">
  <table class="dt">
    <thead><tr><th>主題</th><th>NVIDIA 通用說明</th><th>ANANTA 專屬狀態</th></tr></thead>
    <tbody>
      <tr><td><b>DLSS 超解析度</b></td><td>NVIDIA 通用文件將 DLSS Super Resolution 列為 GeForce RTX GPU 支援功能。</td><td>最低 GPU、顯存與建議解析度尚未在本次資料中正式定案。</td></tr>
      <tr><td><b>動態多影格生成</b></td><td>NVIDIA 2026 年 3 月文章將 NVIDIA App 中的 Dynamic Multi Frame Generation 覆蓋功能描述為 RTX 50 系列功能。</td><td>遊戲原生實作、可用倍率，以及舊款 RTX 顯卡是否獲得固定畫格生成選項，仍未確認。</td></tr>
      <tr><td><b>光線追蹤</b></td><td>光追效果需要相容的硬體加速，效能會隨效果與顯卡等級變化。</td><td>尚無 ANANTA 官方光追預設表或獨立基準測試。</td></tr>
      <tr><td><b>CPU、記憶體與儲存空間</b></td><td>不由 DLSS 決定。</td><td>在網易、Naked Rain、Steam 或官方 PC 啟動器公布最終規格前，第三方整理的最低／建議配備都應視為未經證實。</td></tr>
    </tbody>
  </table>
</div>
<p>本站另設<a href="../guides/pc-requirements.html">ANANTA PC 配備與畫質設定指南</a>，會持續追蹤商店頁與硬體資訊；但在開發商公布正式最低與建議配備前，不應把第三方推測當成官方規格。</p>

<h2 id="settings">上市前可以怎麼準備</h2>
<ol>
  <li><strong>不要只憑這則公告升級顯卡。</strong>先等待最終系統需求、DLSS 功能支援矩陣與獨立效能測試。</li>
  <li><strong>先建立基準。</strong>上市版本中先關閉 DLSS，記錄平均 FPS、1% Low、幀時間與操作延遲，再比較各種畫質模式。</li>
  <li><strong>一次只改一個變數。</strong>分開測試解析度比例、DLSS 模式、光追等級、人群密度與畫格生成，避免多項設定同時變動而難以判斷卡頓或模糊來源。</li>
  <li><strong>同時觀察延遲與手感。</strong>若畫格生成提高顯示幀率，卻讓轉鏡或戰鬥操作感覺更拖，應與較低倍率或原生渲染比較。</li>
  <li><strong>保持驅動更新。</strong>可透過 NVIDIA App 或驅動程式版本說明确認 DLSS 模型支援，但不要假設驅動覆蓋選項一定等同遊戲原生功能。</li>
</ol>
<p>平台與上市安排可查看<a href="../guides/release-date-platforms.html">上市日期與平台指南</a>；預載、預註冊與帳號問題則參考<a href="../guides/pre-registration.html">預註冊指南</a>。</p>

<h2 id="sources">官方與技術來源</h2>
<ul>
  <li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">ANANTA 官方新聞：《無限大》將新增支援 DLSS 4.5</a>，2026 年 8 月 27 日。本文圖片來自該官方公告。</li>
  <li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/#ananta-adding-dlss-4.5" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026：ANANTA Adding DLSS 4.5</a>。</li>
  <li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">NVIDIA DLSS 4.5 動態多影格生成與超解析度說明</a>。</li>
  <li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">ANANTA Steam 商店頁</a>，用於確認最終系統需求與上市狀態。</li>
</ul>
`,
      faqTitle: 'ANANTA DLSS 4.5 常見問題',
      faqSubtitle: '整理官方畫質技術公告已確認的內容，以及仍需實機測試的部分。',
      faqs: [
        {
          q: 'ANANTA 會支援 DLSS 4.5 嗎？',
          a: '會。ANANTA 官方於 2026 年 8 月 27 日宣布，遊戲將從 DLSS 4 升級為 DLSS 4.5，包含超解析度與動態多影格生成。'
        },
        {
          q: 'DLSS 4.5 能保證 ANANTA 提高多少 FPS 嗎？',
          a: '公告沒有提供具體增幅。實際效果會隨顯卡、解析度、DLSS 模式、光追設定、CPU 效能與遊戲最佳化程度而變化。'
        },
        {
          q: '哪些顯卡可以使用動態多影格生成？',
          a: 'ANANTA 最終功能矩陣尚未公布。NVIDIA 將其 App 中的動態多影格生成覆蓋功能描述為 RTX 50 系列功能；一般 DLSS 超解析度則對應 GeForce RTX GPU。'
        },
        {
          q: 'ANANTA 會有光線追蹤嗎？',
          a: '官方公告提到具備光線追蹤效果的遊戲世界，但沒有逐項說明具體光追效果、開關或效能預設。'
        },
        {
          q: '網路上的 ANANTA PC 配備表是官方的嗎？',
          a: '在本次更新時，第三方整理的最低與建議配備仍應視為推測。最終規格應以 Steam、官方 PC 啟動器或後續開發商公告為準。'
        },
        {
          q: 'DLSS 4.5 會在上市當天推出嗎？',
          a: 'NVIDIA 以未來加入來描述該整合。雖然全球上市日期目前為 2027 年 1 月 15 日，但開發商尚未確認所有 DLSS 4.5 組件都會在首日提供。'
        }
      ]
    }
  }
};
