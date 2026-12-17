#!/usr/bin/env node
/* Build-time explanatory copy for interactive tools pages. */

import deTool from './tools-de.mjs';
import frTool from './tools-fr.mjs';
import esTool from './tools-es.mjs';
import ptTool from './tools-pt.mjs';

const COPY = {
  'pt-BR': ptTool,
  es: esTool,
  fr: frTool,
  de: deTool,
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
</section>`,

  ja: `
<section class="catblock tools-guide" data-tools-longform="true">
  <div class="wrap">
    <div class="prose">
      <h2>ANANTA編成ビルダーの使い方</h2>
      <p>編成ビルダーは、リリース前に4人のラインナップを素早く比較するための軽量な計画ボードです。アカウント管理ではなく、配置スロットを選び、現在登録されているキャラクターを割り当てて、役割範囲、属性分布、概念ボーナスを確認する用途に使います。</p>
      <ol>
        <li><strong>4つのスロットを埋める：</strong>空き位置を選び、ピッカーからキャラクターを選択します。隊長スロットは別表示されますが、物語上の隊長を強制するものではありません。</li>
        <li><strong>役割を確認する：</strong>機動、治療、制御、偵察、技術支援などの大まかな分類を表示します。空いている分類は計画上の弱みであり、その編成が必ずクリア不能という意味ではありません。</li>
        <li><strong>属性分布を見る：</strong>バーと凡例は現在の概念属性数を示します。組み合わせボーナスや3属性ボーナスはファン制作のルールであり、公式の戦闘メカニズムではありません。</li>
        <li><strong>調整して比較する：</strong>入力済みスロットをクリックして交換するか、削除操作で空にできます。現在の編成はブラウザのローカルストレージに自動保存されます。</li>
      </ol>

      <h2>予測できることとできないこと</h2>
      <p>リリース前に「同じ役割が重複していないか」「治療や探索支援が不足していないか」「どのキャラを詳しく調べるべきか」を整理するのに役立ちます。ただし、ダメージ、生存性、クリア速度、装備ビルド、敵耐性、取得コストを計算するものではありません。これらのシステムはまだ完全に公開されていません。</p>
      <ul>
        <li>役割タグは公式プロフィールに基づき、パッチやローカライズ、最終バランスで変更される可能性があります。</li>
        <li>属性反応と小隊ボーナスは説明用のファンルールです。ANANTAが完全な共鳴・反応システムを公開したわけではありません。</li>
        <li>保存データはこの端末のブラウザだけに残ります。ブラウザデータの削除、別ブラウザ、端末変更後の復元やサーバー同期はありません。</li>
      </ul>

      <h2>関連ガイドで情報を補う</h2>
      <p>キャラクターの背景や公式の役割は<a href="characters.html">キャラクターデータベース</a>を確認してください。リリース前の基礎を知るには<a href="guides/beginner-guide.html">初心者ガイド</a>、日程とプラットフォームは<a href="guides/release-date-platforms.html">リリース日ガイド</a>、テスト情報は<a href="guides/beta-tests.html">β・プレイテスト追跡</a>、最新発表は<a href="news.html">ニュース一覧</a>を参照してください。</p>

      <h3>小隊ボーナスは公式ですか？</h3>
      <p>いいえ。ボーナス名、発動条件、数値はファン制作の計画ツール用の概念です。公式の小隊・共鳴・戦闘ルールが公開されるまで、議論用の参考として扱ってください。</p>

      <h3>保存にアカウントは必要ですか？</h3>
      <p>必要ありません。編成はブラウザ内にローカル保存されます。ANANTAのアカウント、パスワード、所持キャラ一覧の入力は求めません。</p>

      <h3>今後ツールは増えますか？</h3>
      <p>リリース後に実際のシステム、数値、セーブデータを確認できる段階で、計算機や追跡ツールの追加を検討します。未確認の仕組みに依存するツールは、引き続きリリース前の概念コンテンツとして明記します。</p>
    </div>
  </div>
</section>`,

  ko: `
<section class="catblock tools-guide" data-tools-longform="true">
  <div class="wrap">
    <div class="prose">
      <h2>ANANTA 편성 빌더 사용 방법</h2>
      <p>편성 빌더는 출시 전 4인 라인업을 빠르게 비교하기 위한 가벼운 계획 보드입니다. 계정 관리 도구가 아니라 배치 슬롯을 선택하고 현재 등록된 캐릭터를 배정한 뒤 역할 범위, 속성 분포, 개념 보너스 패널을 확인하는 용도입니다.</p>
      <ol>
        <li><strong>네 슬롯을 채우세요:</strong>빈 위치를 선택하고 캐릭터 선택창에서 요원을 고릅니다. 캡틴 슬롯은 별도 표시되지만 스토리상 리더를 강제하지는 않습니다.</li>
        <li><strong>역할 범위를 확인하세요:</strong>기동, 치료, 제어, 정찰, 기술 지원 같은 넓은 분류를 보여줍니다. 빈 분류는 계획상 공백일 뿐 해당 팀이 플레이 불가능하다는 증거는 아닙니다.</li>
        <li><strong>속성 분포를 검토하세요:</strong>막대와 범례는 현재 조합의 개념 속성 수를 나타냅니다. 짝 기반 보너스와 3속성 보너스는 팬 제작 규칙이며 확인된 ANANTA 전투 메커니즘이 아닙니다.</li>
        <li><strong>조정하고 비교하세요:</strong>채워진 슬롯을 클릭해 교체하거나 제거 컨트롤로 비울 수 있습니다. 현재 배치는 이 브라우저의 로컬 스토리지에 자동 저장됩니다.</li>
      </ol>

      <h2>이 도구가 예측할 수 있는 것과 없는 것</h2>
      <p>출시 전에 같은 역할이 반복되는지, 치료나 탐험 유틸리티가 비어 있지 않은지, 어떤 캐릭터를 더 알아봐야 하는지 정리하는 데 유용합니다. 다만 실제 피해량, 생존성, 클리어 속도, 장비 빌드, 적 저항, 획득 비용을 계산할 수는 없습니다. 해당 시스템이 아직 완전히 문서화되지 않았기 때문입니다.</p>
      <ul>
        <li>역할 태그는 공식 프로필 설명을 기반으로 하며 패치, 현지화, 최종 밸런스에서 수정될 수 있습니다.</li>
        <li>여기 표시되는 속성 반응과 분대 보너스는 설명용 팬 규칙입니다. ANANTA는 해당 카드가 나타내는 완전한 반응 또는 공명 시스템을 공개하지 않았습니다.</li>
        <li>저장된 팀은 이 기기에만 남습니다. 브라우저 저장 공간을 지우거나 다른 브라우저·기기를 사용하면 로컬 편성이 사라지며 계정이나 서버 동기화는 제공되지 않습니다.</li>
      </ul>

      <h2>검증된 허브 페이지로 계속 계획하기</h2>
      <p>캐릭터 배경과 공식 역할 설명은 <a href="characters.html">ANANTA 캐릭터 데이터베이스</a>에서 확인하세요. 출시 전 준비 사항은 <a href="guides/beginner-guide.html">초보자 가이드</a>, 확정된 스토어와 일정 정보는 <a href="guides/release-date-platforms.html">출시일 및 플랫폼 가이드</a>에서 모았습니다. 테스트 기회는 <a href="guides/beta-tests.html">베타 및 플레이테스트 가이드</a>, 최근 발표는 <a href="news.html">뉴스 페이지</a>에서 추적할 수 있습니다.</p>

      <h3>분대 보너스는 공식인가요?</h3>
      <p>아니요. 보너스 이름, 발동 조건, 수치는 팬 제작 계획 도구의 개념 참고값입니다. 실제 분대, 공명 또는 전투 규칙이 공개될 때까지 토론용으로 사용하세요.</p>

      <h3>편성을 저장하려면 계정이 필요한가요?</h3>
      <p>아니요. 분대는 브라우저에 로컬 저장됩니다. 사이트는 ANANTA 계정, 비밀번호, 캐릭터 목록을 요구하지 않으며 브라우저 데이터 삭제 후 편성을 복구할 수도 없습니다.</p>

      <h3>도구가 더 추가되나요?</h3>
      <p>출시 후 실제 시스템, 수치, 저장 데이터를 라이브 게임과 대조할 수 있을 때 추가 계산기와 추적기를 검토하겠습니다. 미확인 메커니즘에 의존하는 도구는 계속 출시 전 개념으로 명확히 표시됩니다.</p>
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
