export default {
  seo: {
    'release-date-platforms': {
      title: 'ANANTAのリリース時間・事前DL・容量 — ANANTA Guide Hub',
      description: 'ANANTAは2027年1月15日発売。現在のストア表示時間、事前ダウンロード、必要容量、PC/PS5/モバイル情報とFAQをまとめます。',
      ogTitle: 'ANANTA リリース時間・事前ダウンロード・容量トラッカー',
      ogDescription: '1月15日の発売日、ストア時間、プリロードと容量の未確定項目、プラットフォーム状況。'
    },
    'pc-requirements': {
      title: 'ANANTA PC要件・設定・Steam Deck — ANANTA Guide Hub',
      description: 'TapTapやテスト情報の参考スペック、SteamのTBD項目、DLSS 4.5、コントローラー、Steam Deck対応状況を整理。',
      ogTitle: 'ANANTA PC要件・設定・互換性まとめ',
      ogDescription: '参考スペック、Steamの未確定項目、DLSS 4.5、コントローラーとSteam Deckの状況。'
    },
    'crossplay-cross-save': {
      title: 'ANANTAのクロスセーブ・クロスプレイ・連携 — ANANTA Guide Hub',
      description: 'ANANTAのクロスプログレッション、クロスプレイ、アカウント連携、PS5/PC/モバイルの購入権について確認済み情報と未発表事項を整理。',
      ogTitle: 'ANANTA クロスセーブ・クロスプレイ・アカウント追跡',
      ogDescription: 'Steamのクロスプラットフォーム機能表示とセーブ共有を分け、PSN連携や購入共有の状況を解説。'
    },
    codes: {
      title: 'ANANTA 交換コード・リリース報酬・交換方法 — ANANTA Guide Hub',
      description: 'ANANTAのコード、事前登録報酬、交換手順を追跡。交換機能が開く前のコード情報は未検証として扱います。',
      ogTitle: 'ANANTA 交換コードとリリース報酬ガイド',
      ogDescription: '検証状態を分けたコード情報、事前登録報酬、交換の流れ。'
    }
  },
  toc: {
    releaseTime: '解放時間と事前DL',
    releaseFaq: 'リリースFAQ',
    evidence: '証拠と状況',
    crossFaq: 'クロスFAQ',
    verification: '検証方針'
  },
  watchPc: '最終的なSteamのPCスペックとプリロード情報。<a href="pc-requirements.html">PC要件ガイド</a>の参考表も確認してください。',
  codeUnverified: '未検証',
  codeNote: '第三者チャンネルで報告されているコードです。ゲーム内の交換機能が利用可能になるまで実際の交換は確認できず、有効な公式コードとは断言できません。',
  prereg: '以下のマイルストーン表は、これまで報告されたキャンペーン目標を整理したものです。地域ごとに合計人数、報酬、期限が異なる場合があるため、最新情報は公式の事前登録ページで確認してください。',
  release: `
<section class="catblock launch-refresh" data-launch-refresh="release-time">
  <div class="wrap"><div class="prose">
    <h2 id="launch-time">リリース時間・プリロード・容量の状況</h2>
    <div class="note warn"><span class="ntitle">ストア表示時間とサーバー開始時間は別です</span>2026年12月19日時点で、PlayStation Storeページは2027年1月15日02:00 UTCと表示していました。他のストアや地域ページでは別のローカル時間が表示される可能性があり、最終的なサーバー解放時刻はまだ発表されていません。以下は現在のPlayStation表示を変換した表で、確定した解放アナウンスではありません。</div>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>タイムゾーン</th><th>02:00 UTCの変換</th></tr></thead>
      <tbody>
        <tr><td><strong>ロサンゼルス</strong></td><td>1月14日 18:00 PST</td></tr>
        <tr><td><strong>ニューヨーク</strong></td><td>1月14日 21:00 EST</td></tr>
        <tr><td><strong>ロンドン</strong></td><td>1月15日 02:00 GMT</td></tr>
        <tr><td><strong>ベルリン／パリ</strong></td><td>1月15日 03:00 CET</td></tr>
        <tr><td><strong>北京</strong></td><td>1月15日 10:00 CST</td></tr>
        <tr><td><strong>東京／ソウル</strong></td><td>1月15日 11:00 JST/KST</td></tr>
        <tr><td><strong>シドニー</strong></td><td>1月15日 13:00 AEDT</td></tr>
      </tbody>
    </table></div>
    <h3 id="preload">プリロードとインストール容量</h3>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>プラットフォーム</th><th>プリロード状況</th><th>ダウンロード／容量</th></tr></thead>
      <tbody>
        <tr><td><strong>Steam／公式PCランチャー</strong></td><td>確認したSteamページにプリロード日はありません。</td><td>SteamのCPU・GPU欄はTBDです。第三者/TapTapの参考情報では40 GB最小、100 GB推奨とされ、初日パッチ用の空きも必要です。</td></tr>
        <tr><td><strong>PS5</strong></td><td>PlayStationページにプリロード時間は未記載です。</td><td>基本プレイは無料で、有料の補給パックは任意です。PS5 Pro強化とオンライン必須が表示されていますが、最終容量は未発表です。</td></tr>
        <tr><td><strong>iPhone／iPad</strong></td><td>地域によりApp Storeの予約状況が異なります。</td><td>App Store に表示されるのは初期アプリパッケージの場合があり、初回起動後の追加データや更新で最終的な容量は増える可能性があります。iOS の最終容量は公式に確認されていません。</td></tr>
        <tr><td><strong>Android</strong></td><td>対応地域で事前登録が可能ですが、プリロードは未確認です。</td><td>最終的な端末要件、Androidバージョン、容量は公開されていません。</td></tr>
      </tbody>
    </table></div>
    <p>ハードウェアと設定は<a href="pc-requirements.html">PC要件・設定ガイド</a>、アカウントとセーブは<a href="crossplay-cross-save.html">クロスセーブ追跡</a>、報酬は<a href="../codes.html">コードページ</a>を確認してください。</p>
    <p class="launch-sources"><strong>主な情報源：</strong> <a href="https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498" target="_blank" rel="noopener noreferrer">PlayStation Store</a> · <a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a> · <a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">公式サイト</a></p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap"><div class="sec-head rv"><div><h2>リリース時間FAQ</h2><p>ストアのデフォルト時間、公式開始時間、未確認のプリロード予測を分けて解説します。</p></div></div>
    <div class="answers">
      <div class="ans rv"><h3>ANANTAは何時に解放されますか？</h3><p>確認したPlayStation Storeは2027年1月15日02:00 UTCと表示していましたが、最終的なサーバー開始時間は別に発表されていません。Steamやモバイルストアでは地域により異なる表示になる可能性があります。</p></div>
      <div class="ans rv"><h3>プリロードはいつ始まりますか？</h3><p>ANANTA公式のプリロード日は発表されていません。他のNetEaseタイトルの傾向からの予測は、本作の確定情報ではありません。</p></div>
      <div class="ans rv"><h3>ダウンロード容量はどれくらいですか？</h3><p>PC、PS5、Androidの最終容量は未確認です。iOSの数値は初期ストアパッケージで、PCの参考表は40〜100 GBの空き容量を示しており、初日更新で増える可能性があります。</p></div>
      <div class="ans rv"><h3>1月15日に世界同時リリースですか？</h3><p>公式資料はPC、PS5、iOS、Androidの世界同日発売を示していますが、タイムゾーンによって米州のストア日付は1月14日になる場合があります。</p></div>
      <div class="ans rv"><h3>PS5の予約補給パックは必要ですか？</h3><p>不要です。基本ゲームは無料でダウンロードでき、有料パックや課金アイテムは任意です。ゲームへのアクセスやキャラクター解放を意味しません。</p></div>
    </div>
  </div>
</section>`,
  pc: `
<section class="catblock launch-refresh" data-launch-refresh="pc-launch-checklist">
  <div class="wrap"><div class="prose">
    <h2 id="launch-week-check">発売週の互換性チェック</h2>
    <p>既存のスペック表は参考値であり、最終ベンチマークではありません。ハードウェア更新やSteam Deck対応を判断する前に、以下の状況を確認してください。</p>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>項目</th><th>2026年12月19日の状況</th><th>発売時の確認点</th></tr></thead>
      <tbody>
        <tr><td><strong>最終Steam要件</strong></td><td>Steamは64-bit Windows 10/11を表示し、CPUとGPUはTBDのままです。</td><td>発売日のSteam要件、ドライバー情報、実際のパッチ容量。</td></tr>
        <tr><td><strong>TapTap／テスト要件</strong></td><td>GTX 1060・16GB・40GB最小、RTX 3080・32GB・100GB推奨とする参考情報が流通しています。</td><td>最終グローバル版での一致やSSD必須表記の有無。</td></tr>
        <tr><td><strong>DLSSとレイトレーシング</strong></td><td>gamescomの公式情報でDLSS 4.5とレイトレーシング表現が挙げられました。</td><td>対応GPU、フレーム生成倍率、NVIDIA App上書きが必要な機能範囲。</td></tr>
        <tr><td><strong>コントローラー</strong></td><td>Steamは部分的なコントローラー対応、Xbox、USB接続のDualShock/DualSenseを表示しています。</td><td>ワイヤレス、ボタン表示、振動、アダプティブトリガー、モバイル対応。</td></tr>
        <tr><td><strong>Steam Deck／Linux</strong></td><td>Steam Deck評価やネイティブLinux版は未確認です。</td><td>Proton、アンチチート、容量、Valveの互換性評価。</td></tr>
      </tbody>
    </table></div>
    <p>解放とプリロードは<a href="release-date-platforms.html">リリース時間トラッカー</a>、アカウント移行は<a href="crossplay-cross-save.html">クロスセーブガイド</a>を確認してください。</p>
    <p class="launch-sources"><strong>主な情報源：</strong> <a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a> · <a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA DLSS 4.5発表</a></p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap"><div class="sec-head rv"><div><h2>PC要件FAQ</h2><p>発売前に検索されやすいハードウェア、DLSS、Steam Deckの疑問。</p></div></div>
    <div class="answers">
      <div class="ans rv"><h3>このPCスペックは最終要件ですか？</h3><p>いいえ。Steamの項目は不完全で、TapTapやテスト時代の数値は参考目標です。初日パッチ、ドライバー、画質設定により実際の性能は変わります。</p></div>
      <div class="ans rv"><h3>SSDは必須ですか？</h3><p>確認した参考リストにはSSD/HDDの明確な指定がありません。都市のストリーミングではSSDが実用的ですが、公式表記が出るまで必須とは断言できません。</p></div>
      <div class="ans rv"><h3>GTX 1060でDLSS 4.5を使えますか？</h3><p>NVIDIAはDLSS Super ResolutionをRTX機能として説明しているため、GTX 1060でのDLSS利用は期待できません。フレーム生成にも追加要件があります。</p></div>
      <div class="ans rv"><h3>Steam Deckでプレイできますか？</h3><p>Valveの互換性評価はまだありません。SteamはWindowsのみを表示しており、Protonやアンチチートの状況を発売時に確認する必要があります。</p></div>
      <div class="ans rv"><h3>最初に調整すべき設定は？</h3><p>まず安定した基準値を測り、アップスケーリング、影、群衆密度、描画距離、反射、フレーム生成を1つずつ比較してください。最終クライアントでのFPS検証前に断定はできません。</p></div>
    </div>
  </div>
</section>`,
  cross: `
<section class="catblock launch-refresh" data-launch-refresh="evidence-matrix">
  <div class="wrap"><div class="prose">
    <h2 id="evidence">発売前の証拠整理</h2>
    <div class="tblwrap"><table class="dt">
      <thead><tr><th>機能</th><th>現在の証拠</th><th>確定に必要なもの</th></tr></thead>
      <tbody>
        <tr><td><strong>クロスセーブ／進行共有</strong></td><td>PC、PS5、iOS、Androidでセーブやキャラクター収集を共有する明確な公式声明は未確認です。</td><td>公式アカウント連携FAQ、発売時ログイン画面、移行ページ、ストア発表。</td></tr>
        <tr><td><strong>クロスプレイ</strong></td><td>SteamにCross-Platform Multiplayer表示がありますが、対応組み合わせ、モード、発売時の有無は不明です。</td><td>マッチメイキング設定、公式マルチプレイ文書、プラットフォーム比較。</td></tr>
        <tr><td><strong>PS5アカウント連携</strong></td><td>PSNの規則はPC/モバイルと異なる可能性がありますが、ANANTA専用の連携手順は未発表です。</td><td>PSN接続、解除、地域、セーブ所有権を説明する公式ガイド。</td></tr>
        <tr><td><strong>購入アイテムと通貨</strong></td><td>プラットフォームのウォレットや権利規則は分かれる場合があり、購入共有は未確認です。</td><td>購入共有、返金、プラットフォーム別権利に関する公式規約。</td></tr>
      </tbody>
    </table></div>
    <div class="note warn"><span class="ntitle">ストアのマルチプレイ表示はセーブ移行ではありません</span>オンライン機能の表示だけでは、ストーリー進行、キャラクター、スキン、有料通貨の移動は証明されません。</div>
    <p>プラットフォーム選択前に<a href="release-date-platforms.html">リリーストラッカー</a>、地域・機種制限の可能性がある報酬は<a href="../codes.html">コードページ</a>を確認してください。</p>
    <p class="launch-sources"><strong>主な情報源：</strong> <a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam</a> · <a href="https://store.playstation.com/en-us/product/HP7588-PPSA18051_00-0779737801174498" target="_blank" rel="noopener noreferrer">PlayStation Store</a></p>
  </div></div>
</section>
<section id="faq-preview" class="catblock seo-faq" data-launch-refresh="faq">
  <div class="wrap"><div class="sec-head rv"><div><h2>クロスセーブとクロスプレイFAQ</h2><p>発売前に残されたアカウント上の疑問。</p></div></div>
    <div class="answers">
      <div class="ans rv"><h3>クロスセーブは確定していますか？</h3><p>今回確認した範囲では、明確な公式声明はありません。アカウント連携や発売クライアントで確認できるまで、PC、PS5、モバイルの進行が同期するとは想定しないでください。</p></div>
      <div class="ans rv"><h3>Steamのクロスプラットフォーム表示はセーブ共有を意味しますか？</h3><p>いいえ。マルチプレイ機能の表示であり、セーブ、キャラクター、購入品、アカウント進行の共有を示すものではありません。</p></div>
      <div class="ans rv"><h3>PS5の進行をPCやモバイルに移せますか？</h3><p>未確認です。コンソールアカウントとプラットフォーム購入規則には、追加の連携や権利制限がある可能性があります。</p></div>
      <div class="ans rv"><h3>クロスセーブ発表前の準備は？</h3><p>長期的に使えるメールアドレスでアカウントを作成し、誤った地域アカウントの重複を避け、安定してプレイできるプラットフォームを主軸にしてください。購入共有が明確になるまで、プラットフォーム限定の有料通貨には慎重になりましょう。</p></div>
    </div>
  </div>
</section>`,
  codes: `
<section class="catblock launch-refresh" id="verification-policy" data-launch-refresh="codes-policy">
  <div class="wrap"><div class="prose">
    <h2>コード検証方針</h2>
    <div class="note warn"><span class="ntitle">発売前のゲーム内検証はできません</span>2026年12月19日時点で、公開される発売クライアントに交換機能はありません。第三者ページのコードや報酬は、「利用可能」と書かれていても公式確認済みとは限らず、公式発表または実際のゲーム内交換が成功するまで報酬追跡情報として扱います。</div>
    <p>コードが「検証済み」になるのは、ライブゲームで正常に交換できた場合、またはANANTA公式チャンネルで公開された場合です。期限切れ、地域制限、使用済み、プラットフォーム制限で失敗することもあります。</p>
    <p>リリース時間とプリロードは<a href="guides/release-date-platforms.html">リリーストラッカー</a>、事前登録の安全な手順は<a href="guides/pre-registration.html">事前登録ガイド</a>を確認してください。</p>
  </div></div>
</section>`
};
