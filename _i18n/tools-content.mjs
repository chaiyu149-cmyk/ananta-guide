#!/usr/bin/env node
/* Build-time explanatory copy for interactive tools pages. */

const COPY = {
  en: `
<section class="catblock tools-guide" data-tools-longform="true">
  <div class="wrap">
    <div class="prose">
      <h2>How to use the ANANTA Squad Builder</h2>
      <p>The Squad Builder is a lightweight planning board for comparing four-agent lineups before ANANTA launches. It is designed for quick composition checks rather than account management: choose a deployment slot, assign one of the currently represented characters, then review role coverage, element distribution and the illustrative bonus panel.</p>
      <ol>
        <li><strong>Fill the four slots:</strong> select an empty position and choose an agent from the picker. The captain slot is marked separately, but the planner does not enforce a story-required leader.</li>
        <li><strong>Check coverage:</strong> the field-coverage row summarizes broad roles such as mobility, healing, control, recon and technical support. Empty categories are planning gaps, not proof that a team is unplayable.</li>
        <li><strong>Review the element profile:</strong> the bar and legend show the concept element counts in the current lineup. Pair-based and three-element bonuses are fan-made planning rules, not confirmed ANANTA combat mechanics.</li>
        <li><strong>Adjust and compare:</strong> click a filled slot to swap agents or use the remove control to clear it. The current deployment is saved automatically in this browser through local storage.</li>
      </ol>

      <h2>What this tool can and cannot predict</h2>
      <p>The builder is useful for organizing questions before launch: whether a draft team repeats the same role, whether it leaves healing or exploration utility uncovered, and which characters you may want to learn more about. It cannot calculate real damage, survival, clear speed, artifact-style loadouts, enemy resistances or acquisition cost because those systems have not been fully documented.</p>
      <ul>
        <li>Role tags are based on official profile descriptions and may be revised by patches, localization updates or final release balance.</li>
        <li>Element reactions and squad bonuses shown here are an illustrative fan ruleset. ANANTA has not published the complete reaction or resonance system represented by those cards.</li>
        <li>Saved teams remain on this device only. Clearing browser storage, using a different browser or changing devices removes the local lineup; no account or server sync is provided.</li>
      </ul>

      <h2>Continue planning with verified hub pages</h2>
      <p>For character background and official role descriptions, open the <a href="characters.html">ANANTA character database</a>. If you are deciding what to prepare before release, the <a href="guides/beginner-guide.html">beginner guide</a> collects launch-oriented basics, while the <a href="guides/release-date-platforms.html">release date and platforms guide</a> tracks confirmed store and schedule information. Test opportunities are tracked separately in the <a href="guides/beta-tests.html">beta and playtest guide</a>, and recent announcements are listed on the <a href="news.html">news page</a>.</p>

      <h3>Are the squad bonuses official?</h3>
      <p>No. The bonus names, triggers and numerical values are concept references for a fan-made planner. Treat them as discussion prompts until the game's actual squad, resonance or combat rules are available.</p>

      <h3>Do I need an account to save a lineup?</h3>
      <p>No. The squad is stored locally in your browser. The site does not ask for an ANANTA account, password or character roster, and it cannot recover a lineup after browser data is cleared.</p>

      <h3>Will more tools be added?</h3>
      <p>Additional calculators and trackers will be considered after launch when real systems, values and save data can be checked against the live game. Tools that depend on unconfirmed mechanics will remain clearly labeled as pre-release concepts.</p>
    </div>
  </div>
</section>`,

  'zh-Hant': `
<section class="catblock tools-guide" data-tools-longform="true">
  <div class="wrap">
    <div class="prose">
      <h2>如何使用 ANANTA 配隊建構器</h2>
      <p>配隊建構器是一個輕量的上線前陣容比較板面，用來快速檢查四名角色的配置，而不是帳號管理工具。選擇部署欄位、指派目前已收錄的角色後，即可查看職責覆蓋、屬性分布與概念加成面板。</p>
      <ol>
        <li><strong>填滿四個欄位：</strong>選擇空位並從角色選擇視窗指派成員。隊長欄位會另外標示，但工具不會強制套用劇情規定的隊長。</li>
        <li><strong>檢查職責覆蓋：</strong>戰地職能列會整理機動、治療、控制、偵察與技術支援等方向。出現空缺只代表規劃上可能缺少某類功能，不代表該隊伍一定無法遊玩。</li>
        <li><strong>查看屬性分布：</strong>屬性條與圖例會顯示目前隊伍的概念屬性數量。配對反應與三屬性加成皆為粉絲自製規則，並非已確認的 ANANTA 戰鬥機制。</li>
        <li><strong>調整並比較：</strong>點擊已填入的欄位可替換角色，也可以使用移除控制清空欄位。目前隊伍會透過瀏覽器本機儲存自動保存。</li>
      </ol>

      <h2>這個工具能判斷什麼、不能判斷什麼</h2>
      <p>它適合在上線前整理問題：隊伍是否重複同一類職責、是否缺少治療或探索功能，以及還需要深入了解哪些角色。由於完整裝備、敵人抗性、傷害公式、養成成本與取得方式尚未完全公開，工具不能計算真實傷害、生存能力、通關速度或畢業裝備強度。</p>
      <ul>
        <li>職責標籤來自官方角色介紹，可能因改版、本地化調整或上市前平衡而改變。</li>
        <li>畫面中的屬性反應與小隊加成是示意性的粉絲規則；ANANTA 尚未公布這些卡片所呈現的完整反應或共鳴系統。</li>
        <li>儲存的隊伍只保留在目前裝置的瀏覽器中。清除瀏覽器資料、更換瀏覽器或裝置後無法透過帳號或伺服器復原。</li>
      </ul>

      <h2>搭配站內指南繼續規劃</h2>
      <p>想確認角色背景與官方職責描述，可前往<a href="characters.html">ANANTA 角色資料庫</a>。若正在準備上市前需了解的基礎內容，可閱讀<a href="guides/beginner-guide.html">新手指南</a>；商店、平台與日期資訊則整理在<a href="guides/release-date-platforms.html">上市日期與平台指南</a>。測試與試玩機會可查看<a href="guides/beta-tests.html">Beta 與試玩追蹤指南</a>，最新公告則列於<a href="news.html">新聞頁</a>。</p>

      <h3>這些小隊加成是官方系統嗎？</h3>
      <p>不是。加成名稱、觸發條件與數值都是粉絲規劃器使用的概念參考。在官方公布實際的小隊、共鳴或戰鬥規則前，應將其視為討論用途。</p>

      <h3>儲存隊伍需要註冊帳號嗎？</h3>
      <p>不需要。隊伍資料只存放在你的瀏覽器本機，網站不會要求 ANANTA 帳號、密碼或角色清單，也無法在瀏覽器資料清除後幫你復原陣容。</p>

      <h3>之後會增加更多工具嗎？</h3>
      <p>等遊戲上市且實際系統、數值與存檔行為可以核對後，才會評估加入更多計算器或追蹤器。依賴未確認機制的工具會持續明確標示為上市前概念內容。</p>
    </div>
  </div>
</section>`
};

export function enhanceToolsContent(html, options = {}) {
  const code = typeof options.locale === 'string'
    ? options.locale
    : (options.locale?.code || 'en');
  const section = COPY[code];
  if (!section || html.includes('data-tools-longform="true"')) return html;

  if (/<section\b[^>]*class="[^"]*\btieband\b[^"]*"/i.test(html)) {
    return html.replace(/<section\b[^>]*class="[^"]*\btieband\b[^"]*"/i, `${section}\n$&`);
  }
  return html.replace(/<\/main>/i, `\n${section}\n</main>`);
}
