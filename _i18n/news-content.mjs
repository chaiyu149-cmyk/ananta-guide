#!/usr/bin/env node
/* Localized long-form enrichment for news detail pages. */

import path from 'node:path';
import overviewCopy from './news-overview-content.mjs';
import dlssCopy from './news-dlss-content.mjs';
import batchCopy from './news-batch-content.mjs';
import jaCopyA from './news-ja-a.mjs';
import jaCopyB from './news-ja-b.mjs';
import koCopyA from './news-ko-a.mjs';
import koCopyB from './news-ko-b.mjs';
import deCopyA from './news-de-a.mjs';
import deCopyB from './news-de-b.mjs';
import frCopyA from './news-fr-a.mjs';
import frCopyB from './news-fr-b.mjs';
import esCopyA from './news-es-a.mjs';
import esCopyB from './news-es-b.mjs';
import ptCopyA from './news-pt-a.mjs';
import ptCopyB from './news-pt-b.mjs';

export const NEWS_DATES = {
  'shanghai-playtest.html': {
    datePublished: '2026-12-08',
    dateModified: '2026-12-17'
  },
  'overview-trailer.html': {
    datePublished: '2026-12-08',
    dateModified: '2026-12-17'
  },
  'global-launch-date.html': {
    datePublished: '2026-08-26',
    dateModified: '2026-12-17'
  },
  'gamescom-2026.html': {
    datePublished: '2026-08-27',
    dateModified: '2026-12-17'
  },
  'dlss-4-5.html': {
    datePublished: '2026-08-27',
    dateModified: '2026-12-17'
  },
  'official-character-roster.html': {
    datePublished: '2026-12-13',
    dateModified: '2026-12-17'
  },
  'key-visual-city.html': {
    datePublished: '2026-12-13',
    dateModified: '2026-12-17'
  }
};

const COPY = {
  en: {
    'shanghai-playtest.html': {
      updatedLabel: 'Published 08 Dec 2026 · Guide update 17 Dec 2026',
      toc: [
        { id: 'facts', label: 'Event facts' },
        { id: 'timeline', label: 'Registration timeline' },
        { id: 'how-to-apply', label: 'How to register' },
        { id: 'what-to-expect', label: 'What to expect' },
        { id: 'not-a-beta', label: 'Is this a global beta?' },
        { id: 'next-steps', label: 'What non-attendees can do' },
        { id: 'sources', label: 'Sources' }
      ],
      body: `
<figure class="figure">
  <img src="../assets/news-shanghai-playtest.jpg" alt="Official ANANTA Shanghai offline playtest recruitment visual" loading="lazy" width="1600" height="900">
  <figcaption>Official recruitment visual for the Shanghai offline playtest. The event is invitation-based and is not an open downloadable beta.</figcaption>
</figure>

<h2 id="facts">Shanghai playtest at a glance</h2>
<p>NetEase and Naked Rain opened recruitment for a small offline ANANTA playtest in Shanghai on <strong>8 December 2026</strong>. The official announcement gives the test dates as <strong>8–9 January 2027</strong>, one week before the planned global launch on 15 January 2027.</p>
<p>The late timing makes this event useful as a final real-device and on-site validation session, but it should not be treated as evidence that a worldwide beta, demo or preload has started. Entry is limited, invitation-based and tied to the official recruitment questionnaire.</p>

<div class="tblwrap">
  <table class="dt">
    <thead>
      <tr><th>Item</th><th>Official information</th><th>How to read it</th></tr>
    </thead>
    <tbody>
      <tr><td><b>Registration window</b></td><td>8–18 December 2026</td><td>Submitting the questionnaire does not guarantee an invitation.</td></tr>
      <tr><td><b>Questionnaire length</b></td><td>About 4–6 minutes</td><td>Contact details should be checked before submission because selected players are notified by SMS or email.</td></tr>
      <tr><td><b>Playtest dates</b></td><td>8–9 January 2027</td><td>The final session, check-in time and schedule are determined by the invitation and on-site arrangement.</td></tr>
      <tr><td><b>Location</b></td><td>Shanghai, China</td><td>The exact venue was not included in the public recruitment announcement.</td></tr>
      <tr><td><b>Platforms and build content</b></td><td>To be confirmed in the invitation and on site</td><td>The announcement says the playable content and supported platforms are subject to the final event arrangement.</td></tr>
      <tr><td><b>Footage rule</b></td><td>Materials recorded at the venue may only be published after the 15 January 2027 embargo lift</td><td>Do not assume that attendees can freely stream, record or post impressions during the event.</td></tr>
    </tbody>
  </table>
</div>

<h2 id="timeline">Registration and event timeline</h2>
<ol>
  <li><strong>8 December 2026:</strong> the official Shanghai playtest recruitment page and questionnaire opened.</li>
  <li><strong>18 December 2026:</strong> recruitment was scheduled to close.</li>
  <li><strong>After recruitment closes:</strong> selected applicants receive notifications by SMS and email. The official page does not specify a public selection date or guarantee that every applicant receives a result message.</li>
  <li><strong>8–9 January 2027:</strong> the offline test is scheduled to take place in Shanghai.</li>
  <li><strong>15 January 2027:</strong> ANANTA is currently scheduled for global release; on-site recorded material remains under embargo until that date according to the event notice.</li>
</ol>
<p>For the wider release schedule, store availability and platform list, see the continuously updated <a href="../guides/release-date-platforms.html">release date and platforms guide</a>.</p>

<h2 id="how-to-apply">How to apply for the Shanghai test</h2>
<p>The official process described by NetEase is straightforward:</p>
<ol>
  <li>Open the <a href="https://ananta.163.com/recruit/" target="_blank" rel="noopener noreferrer">official recruitment questionnaire</a>.</li>
  <li>Complete the form with accurate contact information. The estimated completion time is 4–6 minutes.</li>
  <li>Wait for selection after the registration period. If selected, follow the SMS or email instructions for the exact venue, identity check, session time and permitted equipment.</li>
</ol>
<div class="note warn">
  <span class="ntitle">Avoid fake “beta keys”</span>
  The Shanghai event is an offline recruitment process. Do not pay third-party sellers for a guaranteed invitation, test client, activation code or account. Until NetEase or Naked Rain publishes a global test programme, unknown “ANANTA beta download” links should be treated as unverified.
</div>

<h2 id="what-to-expect">What attendees should expect</h2>
<p>The official notice deliberately keeps several event details flexible. The playable content, supported platforms, daily schedule and check-in rules are all subject to the final invitation and on-site instructions. The build is still a pre-release version, so performance, interface text, character balance, missions and technical stability may differ from the launch version.</p>
<ul>
  <li><strong>It is a controlled venue test:</strong> travel, accommodation, identification and check-in are the applicant’s responsibility unless the invitation states otherwise.</li>
  <li><strong>Recording is restricted:</strong> photos, video or other captured material may not be published before the stated embargo date.</li>
  <li><strong>Hands-on impressions may be limited:</strong> attendees should follow the organiser’s rules about streaming, photography, social media posts and NDA terms.</li>
  <li><strong>The January date is close to launch:</strong> a late build can still receive fixes, so event feedback should not be interpreted as the final day-one state.</li>
</ul>
<p>The timing also lines up with the December overview trailer and renewed pre-launch coverage. For a breakdown of that video, including the female Captain presentation, see the <a href="overview-trailer.html">overview trailer news summary</a>.</p>

<h2 id="not-a-beta">Is the Shanghai event a global beta?</h2>
<p>No global beta, open beta or worldwide demo had been announced through this recruitment page. The Shanghai event is a region-specific, in-person test with limited capacity. It is separate from ordinary global pre-registration and from store wishlisting.</p>
<p>Players outside Shanghai should not confuse three different programmes:</p>
<div class="tblwrap">
  <table class="dt">
    <thead><tr><th>Programme</th><th>Who it is for</th><th>Current status from this announcement</th></tr></thead>
    <tbody>
      <tr><td><b>Shanghai offline playtest</b></td><td>Selected applicants able to attend in person</td><td>Recruitment opened for an 8–9 January 2027 event.</td></tr>
      <tr><td><b>Global pre-registration</b></td><td>Players following official mobile, PC and console channels</td><td>Continues separately; it is not an invitation to Shanghai.</td></tr>
      <tr><td><b>Global open beta or demo</b></td><td>Potentially a broader audience</td><td>Not announced by this page.</td></tr>
    </tbody>
  </table>
</div>
<p>Our <a href="../guides/beta-tests.html">beta and playtest tracker</a> separates officially announced tests from community reports and will be updated if a broader client test is confirmed.</p>

<h2 id="next-steps">What non-attendees can do before launch</h2>
<ul>
  <li>Keep the official website, store pages and <a href="../guides/pre-registration.html">pre-registration guide</a> as the primary sources for rewards and platform availability.</li>
  <li>Use the wait to understand the confirmed cast and roles in the <a href="../characters.html">character database</a>; pre-release kits may still change.</li>
  <li>Plan day-one resources with the <a href="../guides/beginner-guide.html">beginner guide</a>, but avoid treating unconfirmed leak schedules as launch features.</li>
  <li>Try the local-only <a href="../tools.html">squad planning tool</a> if you want to compare concept team compositions; its elemental rules are fan-made and are not official ANANTA combat systems.</li>
  <li>Review the <a href="global-launch-date.html">15 January 2027 launch-date announcement</a> for the global platform overview.</li>
</ul>

<h2 id="sources">Official sources and verification</h2>
<p>This article was checked against the following public pages:</p>
<ul>
  <li><a href="https://ananta.163.com/news/activity/20261208/41315_1322250.html" target="_blank" rel="noopener noreferrer">Official ANANTA China announcement: Shanghai playtest recruitment opens</a>, 8 December 2026.</li>
  <li><a href="https://ananta.163.com/recruit/" target="_blank" rel="noopener noreferrer">Official Shanghai playtest recruitment questionnaire</a>.</li>
  <li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">Global ANANTA official website</a> for launch and platform information.</li>
</ul>
<div class="note">
  <span class="ntitle">Editorial note</span>
  Venue details, supported platforms, session times and notification delivery can change in the final invitation. This page distinguishes the official event notice from analysis and will be updated if NetEase, Naked Rain or the official recruitment page publishes additional details.
</div>
`,
      faqTitle: 'Shanghai playtest FAQ',
      faqSubtitle: 'Answers based on the official December 2026 recruitment notice.',
      faqs: [
        {
          q: 'When is the ANANTA Shanghai playtest?',
          a: 'The official announcement schedules the offline Shanghai event for 8–9 January 2027. Exact session times and check-in arrangements are provided through the final invitation.'
        },
        {
          q: 'How do I register for the Shanghai playtest?',
          a: 'Open the official recruitment page, complete the questionnaire and submit accurate contact details. The form is estimated to take 4–6 minutes; submission does not guarantee selection.'
        },
        {
          q: 'Is the Shanghai playtest a global beta?',
          a: 'No. It is a limited in-person event in Shanghai. The recruitment notice does not announce a global beta, open beta, downloadable client or worldwide demo.'
        },
        {
          q: 'When will selected players be notified?',
          a: 'The official notice says selected applicants will be contacted by SMS and email after recruitment closes. It does not provide a separate public announcement date for the selection results.'
        },
        {
          q: 'Can attendees publish gameplay or photos immediately?',
          a: 'No. According to the event notice, material recorded at the venue may only be released after the 15 January 2027 embargo lift. Attendees must also follow the final invitation and on-site rules.'
        },
        {
          q: 'Which platforms will be playable at the event?',
          a: 'The public announcement says the experience content and open platforms are subject to the final invitation and on-site arrangement. It does not confirm a specific platform list for the Shanghai venue.'
        }
      ]
    }
  },

  'zh-Hant': {
    'shanghai-playtest.html': {
      updatedLabel: '發布：2026-12-08 · 指南更新：2026-12-17',
      toc: [
        { id: 'facts', label: '活動資訊' },
        { id: 'timeline', label: '報名時程' },
        { id: 'how-to-apply', label: '報名方式' },
        { id: 'what-to-expect', label: '現場預期' },
        { id: 'not-a-beta', label: '是不是全球 Beta？' },
        { id: 'next-steps', label: '無法參加的玩家怎麼做' },
        { id: 'sources', label: '資料來源' }
      ],
      body: `
<figure class="figure">
  <img src="../assets/news-shanghai-playtest.jpg" alt="ANANTA 上海線下試玩招募官方視覺" loading="lazy" width="1600" height="900">
  <figcaption>上海線下試玩招募官方視覺。活動採邀請與名額制，並非開放下載的全球 Beta。</figcaption>
</figure>

<h2 id="facts">上海線下試玩重點整理</h2>
<p>網易與 Naked Rain 於 <strong>2026 年 12 月 8 日</strong>開放上海小型線下試玩招募。官方公告列出的試玩日期為 <strong>2027 年 1 月 8 日至 1 月 9 日</strong>，距離當時預定的 1 月 15 日全球上市約一週。</p>
<p>這個時間點使活動帶有最終版本驗證與現場回饋性質，但不能解讀成全球 Beta、公開試玩版或預載已經啟動。名額有限，入選資格與官方問卷及後續通知綁定。</p>

<div class="tblwrap">
  <table class="dt">
    <thead>
      <tr><th>項目</th><th>官方資訊</th><th>解讀方式</th></tr>
    </thead>
    <tbody>
      <tr><td><b>報名期間</b></td><td>2026 年 12 月 8 日至 12 月 18 日</td><td>填寫問卷不等於獲得邀請。</td></tr>
      <tr><td><b>問卷耗時</b></td><td>約 4–6 分鐘</td><td>送出前應確認手機與電子郵件正確，入選者將透過簡訊或郵件收到通知。</td></tr>
      <tr><td><b>試玩日期</b></td><td>2027 年 1 月 8 日至 1 月 9 日</td><td>實際場次、報到時間與日程以邀請函及現場安排為準。</td></tr>
      <tr><td><b>地點</b></td><td>中國上海</td><td>公開招募公告未公布詳細場館地址。</td></tr>
      <tr><td><b>平台與體驗內容</b></td><td>以最終邀請函及現場安排為準</td><td>官方說明實際開放內容與平台可能依活動情況調整。</td></tr>
      <tr><td><b>拍攝素材規則</b></td><td>現場拍攝素材需在 2027 年 1 月 15 日解禁後對外發布</td><td>不能預設參加者可在活動期間自由實況、直播或發布完整畫面。</td></tr>
    </tbody>
  </table>
</div>

<h2 id="timeline">報名與活動時間線</h2>
<ol>
  <li><strong>2026 年 12 月 8 日：</strong>上海線下試玩招募頁與官方問卷上線。</li>
  <li><strong>2026 年 12 月 18 日：</strong>招募預定截止。</li>
  <li><strong>截止後：</strong>官方將透過簡訊及郵件陸續通知獲選玩家；公告未指定統一放榜日，也未保證所有報名者都會收到未入選通知。</li>
  <li><strong>2027 年 1 月 8 日至 9 日：</strong>上海線下試玩活動預定舉行。</li>
  <li><strong>2027 年 1 月 15 日：</strong>ANANTA 目前預定全球上市；依活動公告，現場拍攝素材在此日期解禁前不得對外發布。</li>
</ol>
<p>更完整的全球上市日期、平台與商店資訊，可參考持續更新的<a href="../guides/release-date-platforms.html">上市日期與平台指南</a>。</p>

<h2 id="how-to-apply">如何報名上海試玩</h2>
<p>官方公布的報名流程並不複雜：</p>
<ol>
  <li>開啟<a href="https://ananta.163.com/recruit/" target="_blank" rel="noopener noreferrer">官方招募問卷</a>。</li>
  <li>如實填寫資料，並確認聯絡方式可用；問卷預計花費 4–6 分鐘。</li>
  <li>招募截止後等待通知。若獲選，需按照簡訊或郵件中的地址、報到時間、身分驗證與設備規定參加。</li>
</ol>
<div class="note warn">
  <span class="ntitle">警惕付費「Beta 資格」</span>
  上海活動是線下招募，不應向第三方賣家購買保證入選名額、測試客戶端、啟用碼或帳號。在網易或 Naked Rain 公布更廣泛的測試方案前，來路不明的「ANANTA Beta 下載」連結都應視為未經證實。
</div>

<h2 id="what-to-expect">現場參加者應注意什麼</h2>
<p>官方公告保留了多項活動細節的最終調整空間。實際可玩內容、開放平台、每日場次與報到規則，都以最終邀請函和現場工作人員指示為準。現場版本仍屬開發中版本，效能、介面文字、角色數值、任務流程與穩定性都可能與上市版本不同。</p>
<ul>
  <li><strong>屬於受控實體活動：</strong>除非邀請函另有說明，交通、住宿與身分證件需由參加者自行準備。</li>
  <li><strong>拍攝與發布受到限制：</strong>照片、影片或其他現場素材不得在指定解禁日前對外發布。</li>
  <li><strong>試玩回饋不等於最終評價：</strong>接近上市的版本仍可能在首日前後修正問題。</li>
  <li><strong>遵守現場 NDA 與直播規則：</strong>是否允許直播、攝影或發布社群貼文，應以邀請函及現場規範為準。</li>
</ul>
<p>這次招募也與 12 月的總覽預告片及上市前宣傳節奏相接。預告片內容與女性隊長畫面，可參考<a href="overview-trailer.html">總覽預告片新聞整理</a>。</p>

<h2 id="not-a-beta">上海活動是不是全球 Beta？</h2>
<p>不是。此招募頁公布的是限定地區、限定名額的上海實體試玩，並未同時宣布全球 Beta、公開 Beta 或全球試玩版。它與一般的全球預註冊、商店願望清單也是不同程序。</p>
<p>不在上海的玩家應區分以下三種方案：</p>
<div class="tblwrap">
  <table class="dt">
    <thead><tr><th>方案</th><th>對象</th><th>目前狀態</th></tr></thead>
    <tbody>
      <tr><td><b>上海線下試玩</b></td><td>能親自到場且獲選的申請者</td><td>2027 年 1 月 8–9 日活動，招募已開放。</td></tr>
      <tr><td><b>全球預註冊</b></td><td>關注官方手機、PC 與主機渠道的玩家</td><td>獨立進行，不等於上海活動邀請。</td></tr>
      <tr><td><b>全球公開 Beta 或試玩版</b></td><td>可能面向更廣泛玩家</td><td>本頁未宣布。</td></tr>
    </tbody>
  </table>
</div>
<p>我們的<a href="../guides/beta-tests.html">Beta 與試玩追蹤指南</a>會區分官方公布測試與社群傳聞；若之後出現更廣泛的客戶端測試，將再更新。</p>

<h2 id="next-steps">無法到場的玩家可以先做什麼</h2>
<ul>
  <li>以官方網站、商店頁面與<a href="../guides/pre-registration.html">預註冊指南</a>確認獎勵及平台資訊。</li>
  <li>透過<a href="../characters.html">角色資料庫</a>熟悉已公布角色，但留意上市前技能與定位仍可能調整。</li>
  <li>閱讀<a href="../guides/beginner-guide.html">新手指南</a>預備開局資源規劃，但不要把未經證實的泄露行程當成正式功能。</li>
  <li>使用僅儲存於本機瀏覽器的<a href="../tools.html">配隊規劃工具</a>比較概念陣容；其屬性與加成規則為粉絲自製，並非官方戰鬥系統。</li>
  <li>查看<a href="global-launch-date.html">2027 年 1 月 15 日全球上市日期公告整理</a>，了解目前公布的平台概況。</li>
</ul>

<h2 id="sources">官方來源與查證連結</h2>
<p>本頁依據以下公開資料整理：</p>
<ul>
  <li><a href="https://ananta.163.com/news/activity/20261208/41315_1322250.html" target="_blank" rel="noopener noreferrer">《無限大》官方公告：線下試玩會招募開啟</a>，2026 年 12 月 8 日。</li>
  <li><a href="https://ananta.163.com/recruit/" target="_blank" rel="noopener noreferrer">上海試玩官方招募問卷</a>。</li>
  <li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">ANANTA 全球官方網站</a>，用於核對上市與平台資訊。</li>
</ul>
<div class="note">
  <span class="ntitle">編輯說明</span>
  場館、開放平台、場次時間與通知方式仍可能依最終邀請函調整。本頁將官方公告事實與編輯分析分開呈現；若官方招募頁、邀請通知或全球渠道公布新細節，我們會同步更新。
</div>
`,
      faqTitle: '上海試玩常見問題',
      faqSubtitle: '根據 2026 年 12 月官方招募公告整理。',
      faqs: [
        {
          q: 'ANANTA 上海試玩是什麼時候？',
          a: '官方公告列出的線下活動日期為 2027 年 1 月 8 日至 1 月 9 日。實際場次與報到時間以最終邀請函為準。'
        },
        {
          q: '如何報名上海試玩？',
          a: '開啟官方招募頁面，填寫問卷並留下正確的聯絡資料。問卷預計需要 4–6 分鐘，但提交並不保證入選。'
        },
        {
          q: '上海試玩是全球 Beta 嗎？',
          a: '不是。它是上海限定的實體邀請活動；招募公告沒有同時宣布全球 Beta、公開 Beta、可下載客戶端或全球試玩版。'
        },
        {
          q: '入選後什麼時候會收到通知？',
          a: '官方表示招募截止後會透過簡訊及郵件陸續通知獲選玩家，但未指定統一通知日期。'
        },
        {
          q: '參加者可以立刻發布試玩畫面嗎？',
          a: '不行。依活動公告，現場拍攝的所有素材需在 2027 年 1 月 15 日解禁後才能對外發布，且仍須遵守邀請函與現場規範。'
        },
        {
          q: '現場可以玩到哪些平台版本？',
          a: '公開公告表示具體體驗內容與開放平台以最終邀請函及現場安排為準，因此目前不能據此認定特定平台一定開放。'
        }
      ]
    }
  }
};

COPY.ja = {};
COPY.ko = {};
COPY.de = {};
COPY.fr = {};
COPY.es = {};
COPY['pt-BR'] = {};

Object.assign(COPY.en, overviewCopy.en, dlssCopy.en, batchCopy.en);
Object.assign(COPY['zh-Hant'], overviewCopy['zh-Hant'], dlssCopy['zh-Hant'], batchCopy['zh-Hant']);
Object.assign(COPY.ja, jaCopyA, jaCopyB);
Object.assign(COPY.ko, koCopyA, koCopyB);
Object.assign(COPY.de, deCopyA, deCopyB);
Object.assign(COPY.fr, frCopyA, frCopyB);
Object.assign(COPY.es, esCopyA, esCopyB);
Object.assign(COPY['pt-BR'], ptCopyA, ptCopyB);

function faqSection(title, subtitle, faqs) {
  return `<section id="faq-preview" class="catblock seo-faq">
  <div class="wrap">
    <div class="sec-head rv"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div></div>
    <div class="answers">
      ${faqs.map((item) => `<div class="ans rv"><h3>${item.q}</h3><p>${item.a}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

function injectBeforeMainEnd(html, section) {
  if (/id="faq-preview"/i.test(html)) return html;
  return html.replace(/<\/main>/i, `\n${section}\n</main>`);
}

export function newsSlug(sourcePath) {
  return path.posix.basename(String(sourcePath || '').replace(/\\/g, '/'));
}

export function applyNewsMetaOverrides(meta, sourcePath, code = 'en') {
  if (!meta || !sourcePath?.startsWith('news/')) return meta;
  const copy = COPY[code]?.[newsSlug(sourcePath)];
  if (!copy) return meta;
  if (copy.seoTitle) {
    meta.title = copy.seoTitle;
    meta.ogTitle = copy.seoTitle;
  }
  if (copy.metaDescription) {
    meta.description = copy.metaDescription;
    meta.ogDescription = copy.metaDescription;
  }
  if (copy.h1) meta.headline = copy.h1;
  return meta;
}

export function enhanceNewsArticle(html, options = {}) {
  const { sourcePath = '', locale = { code: 'en' } } = options;
  if (!sourcePath.startsWith('news/')) return html;

  const code = typeof locale === 'string' ? locale : (locale?.code || 'en');
  const slug = newsSlug(sourcePath);
  const copy = COPY[code]?.[slug];
  if (!copy || html.includes('data-news-longform="true"')) return html;

  let next = html;

  if (copy.seoTitle) {
    next = next.replace(/<title>[\s\S]*?<\/title>/i, `<title>${copy.seoTitle}</title>`);
    next = next.replace(
      /(<meta\b[^>]*property="og:title"[^>]*content=")[^"]*(")/i,
      `$1${copy.seoTitle}$2`
    );
  }
  if (copy.metaDescription) {
    next = next.replace(
      /(<meta\b[^>]*name="description"[^>]*content=")[^"]*(")/i,
      `$1${copy.metaDescription}$2`
    );
    next = next.replace(
      /(<meta\b[^>]*property="og:description"[^>]*content=")[^"]*(")/i,
      `$1${copy.metaDescription}$2`
    );
  }
  if (copy.h1) {
    next = next.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, `<h1>${copy.h1}</h1>`);
  }
  if (copy.lede) {
    next = next.replace(/<p\b[^>]*class="[^"]*\blede\b[^"]*"[^>]*>[\s\S]*?<\/p>/i, `<p class="lede">${copy.lede}</p>`);
  }

  if (copy.toc?.length) {
    const toc = `<ul class="toc">${copy.toc.map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`).join('')}</ul>`;
    next = next.replace(
      /<(div|ul)\b[^>]*class="[^"]*\btoc\b[^"]*"[^>]*>[\s\S]*?<\/\1>/i,
      toc
    );
  }

  if (copy.updatedLabel) {
    next = next.replace(
      /<span\b[^>]*class="[^"]*\bwhen\b[^"]*"[^>]*>[\s\S]*?<\/span>/i,
      `<span class="when">${copy.updatedLabel}</span>`
    );
  }

  next = next.replace(
    /(<article\b[^>]*class="[^"]*\bprose\b[^"]*"[^>]*>\s*<div\b[^>]*class="[^"]*\bartmeta\b[^"]*"[^>]*>[\s\S]*?<\/div>)[\s\S]*?(<\/article>)/i,
    `$1\n<div data-news-longform="true">${copy.body}</div>\n$2`
  );

  if (copy.faqs?.length) {
    next = injectBeforeMainEnd(next, faqSection(copy.faqTitle, copy.faqSubtitle, copy.faqs));
  }

  return next;
}

export function applyNewsJsonLd(node, sourcePath) {
  if (!sourcePath.startsWith('news/') || !node || node['@type'] !== 'Article') return node;
  const dates = NEWS_DATES[newsSlug(sourcePath)];
  if (!dates) return node;
  node.datePublished = dates.datePublished;
  node.dateModified = dates.dateModified;
  node.author = node.author || {
    '@type': 'Organization',
    name: 'ANANTA Guide Hub'
  };
  node.publisher = node.publisher || {
    '@type': 'Organization',
    name: 'ANANTA Guide Hub',
    url: 'https://anantacompass.com/'
  };
  return node;
}
