export default {
  'dlss-4-5.html': {
    seoTitle: 'ANANTA DLSS 4.5対応とPC要件の注意点｜超解像・フレーム生成',
    metaDescription: 'ANANTAはDLSS 4から4.5へ更新し、Super ResolutionとDynamic Multi Frame Generation、レイトレーシングを予定。GPU要件と未確認のPCスペックを解説。',
    h1: 'ANANTAのDLSS 4.5対応とPCグラフィック情報',
    lede: '2026年8月27日の公式発表とNVIDIA資料をもとに、機能内容、ハードウェアの注意点、未公開のベンチマークを整理します。',
    updatedLabel: '公開：2026-08-27 · ガイド更新：2026-12-17',
    toc: [
      { id: 'answer', label: '要点' },
      { id: 'announcement', label: '公式発表' },
      { id: 'features', label: '機能解説' },
      { id: 'hardware', label: 'GPUと要件' },
      { id: 'settings', label: '設定準備' },
      { id: 'sources', label: '出典' }
    ],
    body: `
<figure class="figure"><img src="../assets/news-dlss-street.jpg" alt="DLSS 4.5発表に使われたANANTAの街並みスクリーンショット" loading="lazy"><figcaption>ANANTA公式のDLSS 4.5告知画像。高密度な都市シーンは超解像やフレーム生成の活用が想定される場面です。</figcaption></figure>
<h2 id="answer">DLSS 4.5対応の要点</h2>
<p>ANANTA公式サイトは<strong>2026年8月27日</strong>、PC版が以前発表されたDLSS 4から<strong>DLSS 4.5</strong>へ対応を更新すると発表しました。発表文には<strong>Super Resolution</strong>と<strong>Dynamic Multi Frame Generation</strong>が挙げられ、レイトレーシング効果を持つ世界をより高フレームレートと高画質で描画すると説明されています。</p>
<p>ただし、ANANTA専用のFPS値、解像度ターゲット、GPU別ベンチマーク、最終PC要件は同時に公開されていません。</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>項目</th><th>確認できた内容</th><th>注意点</th></tr></thead><tbody>
<tr><td><b>DLSS版数</b></td><td>DLSS 4から4.5へ更新。</td><td>最終実装は発売ビルドで変わる可能性があります。</td></tr>
<tr><td><b>超解像</b></td><td>Super Resolutionを含む。</td><td>品質モードや内部解像度は未公開です。</td></tr>
<tr><td><b>フレーム生成</b></td><td>Dynamic Multi Frame Generationと明記。</td><td>対応GPU、倍率、ゲーム内スイッチは最終クライアントで確認が必要。</td></tr>
<tr><td><b>レイトレーシング</b></td><td>レイトレーシング効果のある世界と説明。</td><td>反射・影・大域照明など個別効果は列挙されていません。</td></tr>
</tbody></table></div>
<figure class="figure"><img src="../assets/news-dlss-skyline.jpg" alt="DLSS 4.5告知のANANTA都市スカイライン" loading="lazy"><figcaption>同じ公式告知に含まれる都市パノラマ。光と建物密度がGPU負荷を高める可能性があります。</figcaption></figure>

<h2 id="announcement">公式発表の文言</h2>
<p>中国公式ニュースは、ANANTAが都市型オープンワールドRPGであり、ChongxiaoからNovaまでの街を移動することを紹介した後、DLSS 4対応からDLSS 4.5へ強化し、超解像とダイナミック・マルチフレーム生成を含めると説明しています。NVIDIAのGamescom記事も将来のDLSS 4.5とレイトレーシング対応としてANANTAを掲載しました。</p>

<h2 id="features">3つの技術の違い</h2>
<h3>Super Resolution</h3>
<p>出力解像度より低い内部解像度で描画し、AIモデルで高解像度へ再構築します。建物、交通、群衆、反射が多い都市でのGPU負荷軽減が期待されますが、最終的な鮮明さはゲーム実装と品質モードに依存します。</p>
<h3>Dynamic Multi Frame Generation</h3>
<p>通常描画フレームの間に生成フレームを追加し、負荷や目標リフレッシュレートに応じて倍率を調整する仕組みです。表示FPSが上がっても、操作遅延や高速カメラ移動の見え方が常に改善するとは限りません。</p>
<h3>レイトレーシング</h3>
<p>光、反射、影の表現を強化できますが、GPU計算コストも増えます。ANANTAでどの効果を選べるか、各プリセットの負荷がどの程度かは未発表です。</p>

<h2 id="hardware">GPUとPC要件の既知・未知</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>テーマ</th><th>NVIDIAの一般的説明</th><th>ANANTA固有の状況</th></tr></thead><tbody>
<tr><td><b>Super Resolution</b></td><td>DLSS Super ResolutionはGeForce RTX GPU向け機能として説明されています。</td><td>最低GPU、VRAM、推奨解像度は未確定。</td></tr>
<tr><td><b>Dynamic MFG</b></td><td>NVIDIA AppのDynamic Multi Frame GenerationオーバーライドはRTX 50シリーズ向けと案内されています。</td><td>ゲームネイティブ実装の対応範囲や倍率は未確認。</td></tr>
<tr><td><b>CPU・メモリ・容量</b></td><td>DLSSとは別に都市ストリーミングやCPU性能が影響します。</td><td>サードパーティ製スペック表はSteamや公式クライアントの最終情報待ちです。</td></tr>
</tbody></table></div>
<p>詳細は<a href="../guides/pc-requirements.html">PC要件・設定ガイド</a>で追跡します。</p>

<h2 id="settings">リリース前の準備</h2>
<ol>
<li>この発表だけでGPUを購入せず、最終要件と独立ベンチマークを待つ。</li>
<li>製品版でDLSS無効時の平均FPS、1% Low、フレームタイムを記録する。</li>
<li>解像度スケール、DLSSモード、レイトレベル、群衆密度、フレーム生成を一度に変えない。</li>
<li>FPSだけでなく操作遅延とカメラ移動時の滑らかさを比較する。</li>
<li>NVIDIAドライバとNVIDIA AppのDLSSモデル情報を確認する。</li>
</ol>
<p>プラットフォームと日程は<a href="../guides/release-date-platforms.html">リリースガイド</a>、事前登録は<a href="../guides/pre-registration.html">事前登録ガイド</a>を参照してください。</p>

<h2 id="sources">出典</h2>
<ul>
<li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">ANANTA公式：DLSS 4.5対応追加</a></li>
<li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026</a></li>
<li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">NVIDIA DLSS 4.5 Dynamic MFG解説</a></li>
<li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steamストアページ</a></li>
</ul>
`,
    faqTitle: 'DLSS 4.5 FAQ',
    faqSubtitle: '公式技術発表とハードウェアの一般的条件を整理します。',
    faqs: [
      { q: 'ANANTAはDLSS 4.5に対応しますか？', a: 'はい。2026年8月27日の公式発表でSuper ResolutionとDynamic Multi Frame Generationを含むDLSS 4.5へ更新すると案内されました。' },
      { q: 'FPSはどれくらい上がりますか？', a: 'ANANTA固有の数値は未発表です。GPU、解像度、DLSSモード、レイトレ設定、CPU性能によって変わります。' },
      { q: 'Dynamic MFGはどのGPUで使えますか？', a: 'NVIDIA AppのオーバーライドはRTX 50シリーズ向けと説明されています。ANANTAのネイティブ実装範囲は最終発表を待つ必要があります。' },
      { q: 'レイトレーシングはありますか？', a: '公式発表はレイトレーシング効果のある世界を説明していますが、個別効果とプリセットは未公開です。' },
      { q: 'ネットのPC要件は公式ですか？', a: 'いいえ。サードパーティの最小・推奨表は推測を含むため、Steamや公式クライアントの最終情報を優先してください。' },
      { q: 'DLSS 4.5は発売日に使えますか？', a: 'NVIDIAは将来の追加として説明しています。2027年1月15日の発売日に全機能が揃うかは開発元の案内が必要です。' }
    ]
  },

  'official-character-roster.html': {
    seoTitle: 'ANANTAにキャラガチャはある？キャラ解放と課金モデルを解説',
    metaDescription: 'ANANTAプロデューサーはキャラクターをガチャで固定しない方針を説明。ストーリーやキャラクター生活での取得、スキン課金、未確認の武器・乗り物ガチャを整理。',
    h1: 'ANANTAにキャラガチャはある？解放方法と課金の話',
    lede: '2025年9月のプロデューサーインタビューをもとに、キャラクター取得とコスメ課金の境界を整理します。',
    updatedLabel: 'ガイド更新：2026-12-17 · インタビュー報道：2025年9月',
    toc: [
      { id: 'answer', label: '結論' },
      { id: 'why', label: 'ガチャを避ける理由' },
      { id: 'monetization', label: '課金内容' },
      { id: 'cast', label: '既存キャラ' },
      { id: 'caveats', label: '未確認事項' },
      { id: 'sources', label: '出典' }
    ],
    body: `
<figure class="figure"><img src="../assets/guide-gacha.webp" alt="ANANTAのキャラクター解放と課金モデル解説画像" loading="lazy"><figcaption>キャラクター取得とコスメ課金を分けて整理するためのガイド画像です。</figcaption></figure>
<h2 id="answer">キャラクターガチャは想定されていない</h2>
<p>プロデューサーのAsh氏は2025年9月のインタビューで、プレイアブルキャラクターをランダムなガチャの後ろに置かない方針を説明しました。ANANTAの中心が「キャラクターの人生を体験する」ことであり、自由に切り替えて各キャラの都市生活を楽しむ設計と衝突するためです。</p>
<p>ただし、これは発売前の開発方針に関する発言です。解放クエスト、好感度、その後の運営モデル変更まで永遠に確定するものではありません。</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>テーマ</th><th>インタビュー内容</th><th>製品版での確認点</th></tr></thead><tbody>
<tr><td><b>キャラ取得</b></td><td>ガチャ以外の方法、ストーリーやキャラ生活に関連する手段を想定。</td><td>具体的なクエスト、好感度、サイド任務条件。</td></tr>
<tr><td><b>基本プレイ</b></td><td>基本ゲームプレイは無料。</td><td>ストア表示と地域別ルール。</td></tr>
<tr><td><b>コスメ</b></td><td>キャラスキンや期間限定コンテンツが課金候補。</td><td>価格、バンドル、販売期間。</td></tr>
<tr><td><b>住居・乗り物</b></td><td>ゲーム内通貨で買えるカスタマイズと、特別な有料コンテンツを区別。</td><td>すべてが無料とは限らない点。</td></tr>
</tbody></table></div>

<h2 id="why">なぜガチャと衝突するのか</h2>
<p>Ash氏は、現実では一人の人生しか体験できないが、ANANTAではキャラクターの数だけ異なる人生を体験できると説明しました。Automatonの英語記事は、各キャラの役割、都市での日常、視点切り替え、ストーリー区分を挙げ、ランダム排出がこの遊び方を妨げるという開発側の考えを伝えています。</p>
<p>ガチャがないことは、全キャラが最初から無条件で解放されることと同義ではありません。ストーリー進行、サイドクエスト、評判、好感度、派閥任務などのゲーム内条件は残る可能性があります。詳細は<a href="../guides/gacha-monetization.html">課金・ガチャ解説ガイド</a>でも追跡します。</p>

<h2 id="monetization">キャラ以外の課金候補</h2>
<ul>
<li><strong>キャラクター衣装：</strong>インタビューで明確に挙げられた有料コスメ。</li>
<li><strong>期間限定イベント衣装：</strong>コラボを含む限定品の可能性がありますが、具体的な案件は未確認。</li>
<li><strong>住居・乗り物：</strong>通常カスタマイズはゲーム内通貨、特別版は有料という区分が報じられました。</li>
<li><strong>バトルパスや武器ガチャ：</strong>このインタビューでは確認されていません。</li>
</ul>
<div class="note warn"><span class="ntitle">課金の推測記事に注意</span>「スキン課金」の一言から、乗り物ガチャ、武器ガチャ、トレード可能アイテム、Pay-to-Win強化まで確定したとする第三者記事もありますが、公式のショップ仕様が出るまでは推測として扱ってください。</div>

<h2 id="cast">本ガイドの既存キャラページ</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>キャラ</th><th>公式映像での役割</th><th>ページ</th></tr></thead><tbody>
<tr><td><img src="../assets/captain.webp" alt="" loading="lazy" width="56" height="56"> <b>Captain</b></td><td>反混沌局の隊長として描かれる中心主人公。男女の外見が公開。</td><td><a href="../characters/captain.html">隊長</a>・<a href="../characters/captain-female.html">女性版</a></td></tr>
<tr><td><img src="../assets/taffy.webp" alt="" loading="lazy" width="56" height="56"> <b>Taffy</b></td><td>Cat Expressのバイク配送と関連付けられています。</td><td><a href="../characters/taffy.html">Taffy</a></td></tr>
<tr><td><img src="../assets/richie.webp" alt="" loading="lazy" width="56" height="56"> <b>Richie</b></td><td>職務質問、捜索、逮捕などの警察活動が描写されました。</td><td><a href="../characters/richie.html">Richie</a></td></tr>
<tr><td><img src="../assets/seymour.webp" alt="" loading="lazy" width="56" height="56"> <b>Seymour</b></td><td>監視や情報アクセスで任務を支援します。</td><td><a href="../characters/seymour.html">Seymour</a></td></tr>
</tbody></table></div>
<p>その他の人物は<a href="../characters.html">キャラクター一覧</a>を参照してください。ファン制作の<a href="../tools.html">編成ツール</a>は概念検討用で、公式のガチャやティア表ではありません。</p>

<h2 id="caveats">残された不明点</h2>
<ul>
<li>全キャラの解放順と必須クエスト。</li>
<li>好感度・サイドストーリー・評判の必要性。</li>
<li>スキン、バンドル、バトルパスの価格と日程。</li>
<li>ローンチ後に追加されるキャラの取得方法。</li>
</ul>

<h2 id="sources">出典</h2>
<ul>
<li><a href="https://automaton-media.com/en/news/locking-characters-behind-gacha-would-have-clashed-with-anantas-intended-playstyle-and-high-degree-of-freedom-producer-explains/" target="_blank" rel="noopener noreferrer">Automaton Westのインタビュー記事</a></li>
<li><a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">ファミ通の開発者インタビュー</a></li>
<li><a href="https://www.4gamer.net/games/731/G073164/20250927042/" target="_blank" rel="noopener noreferrer">4Gamerのインタビュー報道</a></li>
<li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">ANANTA公式サイト</a></li>
</ul>
`,
    faqTitle: 'ガチャとキャラ解放FAQ',
    faqSubtitle: 'プロデューサー発言に基づく整理であり、最終課金仕様を保証するものではありません。',
    faqs: [
      { q: 'ANANTAにキャラガチャはありますか？', a: 'Ashプロデューサーは、キャラクターをガチャで固定せず、別の方法で取得できるようにする方針を説明しました。' },
      { q: 'キャラはどう解放されますか？', a: 'ストーリーやキャラクターの生活に関連する内容が想定されていますが、具体的なクエストや好感度条件は製品版待ちです。' },
      { q: '基本無料ですか？', a: 'はい、基本ゲームプレイは無料と説明され、コスメや期間限定コンテンツが課金候補とされました。' },
      { q: '何に課金できるのですか？', a: 'キャラスキンや限定衣装、特別な住居・乗り物コンテンツなどが報じられています。' },
      { q: '武器や乗り物のガチャも確認されていますか？', a: 'いいえ、引用したインタビューでは確認されていません。公式ショップ情報を待つ必要があります。' },
      { q: '発売後に課金方式は変わる可能性がありますか？', a: '可能性はあります。インタビューは開発中の計画であり、ライブ運営で商品や取得方法が調整される場合があります。' }
    ]
  },

  'key-visual-city.html': {
    seoTitle: 'ANANTAの都市まとめ｜Nova（新啓）とChongxiao（重霄）、キービジュアル',
    metaDescription: 'ANANTAのキービジュアルと公式資料から、Nova（新啓）、Chongxiao（重霄）、都市探索、職業、乗り物、マップツールを整理。',
    h1: 'ANANTAの都市：Nova、Chongxiaoとキービジュアルの読み方',
    lede: 'キービジュアルを地図やティア表と誤解しないために、公式に示された2つの都市と探索要素を整理します。',
    updatedLabel: 'ガイド更新：2026-12-17 · 2026年公式告知の都市資料を使用',
    toc: [
      { id: 'visual', label: 'ビジュアル' },
      { id: 'cities', label: '2つの都市' },
      { id: 'exploration', label: '探索と職業' },
      { id: 'tools', label: 'マップとツール' },
      { id: 'sources', label: '出典' }
    ],
    body: `
<figure class="figure"><img src="../assets/kv.webp" alt="ANANTAの主要キャラクターと都市を描いたキービジュアル" loading="lazy"><figcaption>ANANTAのキービジュアル。世界観とキャラ配置を示す宣伝画像であり、地区境界や収集物位置を示す公式マップではありません。</figcaption></figure>
<h2 id="visual">キービジュアルから分かること</h2>
<p>キービジュアルには主要キャラクター、近代的な都市建築、超常的な脅威、乗り物、日常と組織活動の対比が集約されています。美術の方向性を把握する資料としては有用ですが、正確なマップ、キャラ強さランキング、すべての建物が探索可能である証拠ではありません。</p>
<p>このページは元々ガイド更新記録でしたが、「物語の舞台はどの都市か」という疑問に答える都市概要へ拡張しました。</p>

<h2 id="cities">NovaとChongxiao</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>都市</th><th>公式表現</th><th>未公開事項</th></tr></thead><tbody>
<tr><td><b>Nova（新啓）</b></td><td>初期映像に登場した近代的な沿岸都市。ダウンタウン、車両、店舗、ACDの物語が描かれます。</td><td>最終的な地区数、マップ規模、入れる建物。</td></tr>
<tr><td><b>Chongxiao（重霄）</b></td><td>2026年の発売日周期で公開された第2の主要都市。中国風建築、古い街並み、茶山のような環境が含まれます。</td><td>地区名、解放順、ロード境界。</td></tr>
</tbody></table></div>
<figure class="figure"><img src="../assets/city-nova.webp" alt="ANANTAのNova都市ビジュアル" loading="lazy"><figcaption>Novaの都市アート。初期のゲームプレイでは高密度な道路、交通、店舗、乗り物が強調されました。</figcaption></figure>
<figure class="figure"><img src="../assets/city-chongxiao-wide.webp" alt="Chongxiaoの幅広い都市ビジュアル" loading="lazy"><figcaption>Chongxiaoの都市アート。近代的な沿岸都市とは異なる歴史的・自然的な景観を持ちます。</figcaption></figure>
<p>公式DLSS告知は、ChongxiaoからNovaまで、にぎやかな街頭、隠れた路地、茶山の古い町、古い路地を移動すると説明しています。ただし、1枚の画像からすべてのプレイ可能地区を列挙できるわけではありません。</p>

<h2 id="exploration">都市探索とキャラの職業</h2>
<ul>
<li><strong>配送：</strong>TaffyのバイクとCat Expressの仕事で交通を抜ける時間制の任務。</li>
<li><strong>警察活動：</strong>Richieの職務質問、捜索、追跡、逮捕。</li>
<li><strong>監視・情報：</strong>Seymourがカメラや情報システムにアクセスする支援。</li>
<li><strong>乗り物と街の移動：</strong>車やバイクなどが映像に登場しますが、最終的な乗り物一覧と操作は製品版待ちです。</li>
</ul>
<p>システムの詳細は<a href="../guides/gameplay-systems.html">ゲームシステム解説</a>、12月映像は<a href="overview-trailer.html">概要トレイラー記事</a>を参照してください。</p>

<h2 id="tools">マップ・乗り物・編成ツール</h2>
<p>検証済みマーカーが揃った後は<a href="../map.html">インタラクティブマップ</a>を収集物・店舗・任務位置の入口として使えます。現時点では公式確認地点とコミュニティ投稿を区別してください。</p>
<p><a href="../vehicles.html">乗り物図鑑</a>、<a href="../characters.html">キャラクターページ</a>、ローカル保存の<a href="../tools.html">編成ツール</a>も利用できます。編成ツールの属性・相性ルールはファン制作の概念であり、公式データではありません。</p>

<h2 id="sources">出典</h2>
<ul>
<li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">ChongxiaoからNovaを説明する公式DLSS記事</a></li>
<li><a href="https://www.gamespress.com/en-GB/ANANTA-the-Highly-Anticipated-Urban-Open-World-RPG-Announces-January-1" target="_blank" rel="noopener noreferrer">Chongxiaoを第2都市とするGames Press発表</a></li>
<li><a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">PlayStation.Blogの都市活動解説</a></li>
</ul>
`,
    faqTitle: '都市とキービジュアルFAQ',
    faqSubtitle: 'NovaとChongxiao、探索要素、マップ情報の確認済み範囲を整理します。',
    faqs: [
      { q: 'キービジュアルにはどの都市が描かれていますか？', a: '公式資料のNovaとChongxiaoが主な舞台です。Novaは近代的な沿岸都市、Chongxiaoは中国風の要素と古い街並みを持つ第2の主要都市です。' },
      { q: 'キービジュアルはマップですか？', a: 'いいえ、宣伝用アートであり、地区境界や収集物の正確な位置を示すものではありません。' },
      { q: '都市では何ができますか？', a: '配送、警察活動、監視・情報支援、乗り物移動、ストーリー任務、戦闘などがゲームプレイ映像で紹介されました。' },
      { q: 'Chongxiaoは古い町ですか？', a: '古い街並みや茶山のような環境を含む主要都市として描かれており、単一の小さな歴史地区ではありません。' },
      { q: '正確なマップ位置はどこで確認できますか？', a: '検証済みマーカーを備えた当サイトのインタラクティブマップと公式発表を照合してください。未検証の投稿マーカーは参考情報です。' }
    ]
  }
};
