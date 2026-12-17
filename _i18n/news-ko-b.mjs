export default {
  'dlss-4-5.html': {
    seoTitle: 'ANANTA DLSS 4.5 지원과 PC 사양 주의점: 업스케일링, 프레임 생성',
    metaDescription: 'ANANTA는 DLSS 4에서 4.5로 업데이트해 Super Resolution, Dynamic Multi Frame Generation, 레이 트레이싱을 예고했습니다. GPU 요구사항과 미확인 PC 스펙을 정리합니다.',
    h1: 'ANANTA DLSS 4.5 지원과 PC 그래픽 정보',
    lede: '2026년 8월 27일 공식 발표와 NVIDIA 자료를 바탕으로 기능, 하드웨어 주의점, 미공개 벤치마크를 정리합니다.',
    updatedLabel: '공개: 2026-08-27 · 가이드 업데이트: 2026-12-17',
    toc: [
      { id: 'answer', label: '핵심' },
      { id: 'announcement', label: '공식 발표' },
      { id: 'features', label: '기능 해설' },
      { id: 'hardware', label: 'GPU와 사양' },
      { id: 'settings', label: '설정 준비' },
      { id: 'sources', label: '출처' }
    ],
    body: `
<figure class="figure"><img src="../assets/news-dlss-street.jpg" alt="DLSS 4.5 발표에 사용된 ANANTA 거리 스크린샷" loading="lazy"><figcaption>ANANTA 공식 DLSS 4.5 안내 이미지입니다. 밀도 높은 도시 장면은 업스케일링과 프레임 생성의 활용이 예상되는 구간입니다.</figcaption></figure>
<h2 id="answer">DLSS 4.5 지원의 핵심</h2>
<p>ANANTA 공식 사이트는 <strong>2026년 8월 27일</strong> PC 버전이 기존에 발표된 DLSS 4에서 <strong>DLSS 4.5</strong>로 지원을 갱신한다고 밝혔습니다. 발표문에는 <strong>Super Resolution</strong>과 <strong>Dynamic Multi Frame Generation</strong>이 언급되며, 레이 트레이싱 효과가 있는 세계를 더 높은 프레임률과 화질로 제공한다고 설명합니다.</p>
<p>다만 ANANTA 전용 FPS 수치, 해상도 목표, GPU별 벤치마크, 최종 PC 사양은 함께 공개되지 않았습니다.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>항목</th><th>확인된 내용</th><th>주의점</th></tr></thead><tbody>
<tr><td><b>DLSS 버전</b></td><td>DLSS 4에서 4.5로 갱신.</td><td>최종 구현은 출시 빌드에서 바뀔 수 있습니다.</td></tr>
<tr><td><b>업스케일링</b></td><td>Super Resolution 포함.</td><td>품질 모드와 내부 해상도는 미공개입니다.</td></tr>
<tr><td><b>프레임 생성</b></td><td>Dynamic Multi Frame Generation 명시.</td><td>지원 GPU, 배율, 게임 내 스위치는 최종 클라이언트 확인 필요.</td></tr>
<tr><td><b>레이 트레이싱</b></td><td>레이 트레이싱 효과가 있는 세계로 설명.</td><td>반사, 그림자, 전역 조명 등 개별 효과는 나열되지 않았습니다.</td></tr>
</tbody></table></div>
<figure class="figure"><img src="../assets/news-dlss-skyline.jpg" alt="DLSS 4.5 안내의 ANANTA 도시 스카이라인" loading="lazy"><figcaption>같은 공식 안내에 포함된 도시 파노라마입니다. 광원과 건물 밀도가 GPU 부하를 높일 수 있습니다.</figcaption></figure>

<h2 id="announcement">공식 발표 문맥</h2>
<p>중국 공식 뉴스는 ANANTA를 도시형 오픈월드 RPG로 소개하고 중소부터 신계까지의 거리를 이동할 수 있다고 설명한 뒤, DLSS 4 지원에서 DLSS 4.5로 강화하고 초해상도와 동적 다중 프레임 생성을 포함한다고 전했습니다. NVIDIA의 Gamescom 정리 글도 ANANTA를 향후 DLSS 4.5 및 레이 트레이싱 지원 타이틀로 소개했습니다.</p>

<h2 id="features">세 가지 기술의 차이</h2>
<h3>Super Resolution</h3>
<p>출력 해상도보다 낮은 내부 해상도로 렌더링한 뒤 AI 모델로 고해상도 이미지를 재구성합니다. 건물, 교통, 군중, 반사가 많은 도시에서 GPU 부하를 줄이는 데 도움이 될 수 있지만 최종 선명도는 게임 구현과 품질 모드에 따라 달라집니다.</p>
<h3>Dynamic Multi Frame Generation</h3>
<p>일반 렌더링 프레임 사이에 생성 프레임을 추가하고 부하와 목표 리프레시율에 따라 배율을 조정하는 방식입니다. 표시 FPS가 올라가도 입력 지연이나 빠른 카메라 이동의 시각적 안정성이 항상 개선되는 것은 아닙니다.</p>
<h3>레이 트레이싱</h3>
<p>빛, 반사, 그림자 표현을 강화할 수 있지만 GPU 연산 비용도 증가합니다. ANANTA에서 어떤 효과와 프리셋을 제공할지, 각 설정의 부하가 어느 정도인지는 미발표입니다.</p>

<h2 id="hardware">GPU와 PC 사양의 기지·미지</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>주제</th><th>NVIDIA의 일반 설명</th><th>ANANTA 고유 상황</th></tr></thead><tbody>
<tr><td><b>Super Resolution</b></td><td>DLSS Super Resolution은 GeForce RTX GPU 기능으로 설명됩니다.</td><td>최소 GPU, VRAM, 권장 해상도 미확정.</td></tr>
<tr><td><b>Dynamic MFG</b></td><td>NVIDIA App의 Dynamic Multi Frame Generation 오버라이드는 RTX 50 시리즈 대상으로 안내됩니다.</td><td>게임 네이티브 구현의 지원 범위와 배율 미확인.</td></tr>
<tr><td><b>CPU·메모리·용량</b></td><td>도시 스트리밍과 CPU 성능도 함께 영향을 줍니다.</td><td>서드파티 사양표는 Steam과 공식 클라이언트의 최종 정보를 기다려야 합니다.</td></tr>
</tbody></table></div>
<p>자세한 내용은 <a href="../guides/pc-requirements.html">PC 사양 및 설정 가이드</a>에서 추적합니다.</p>

<h2 id="settings">출시 전 준비</h2>
<ol>
<li>이 발표만 보고 GPU를 구매하지 말고 최종 사양과 독립 벤치마크를 기다립니다.</li>
<li>정식 버전에서 DLSS를 끈 상태의 평균 FPS, 1% Low, 프레임 타임을 기록합니다.</li>
<li>해상도 스케일, DLSS 모드, 레이 트레이싱 단계, 군중 밀도, 프레임 생성을 한 번에 모두 바꾸지 않습니다.</li>
<li>FPS뿐 아니라 조작 지연과 카메라 이동의 부드러움을 비교합니다.</li>
<li>NVIDIA 드라이버와 NVIDIA App의 DLSS 모델 정보를 확인합니다.</li>
</ol>
<p>플랫폼과 일정은 <a href="../guides/release-date-platforms.html">출시 가이드</a>, 사전등록은 <a href="../guides/pre-registration.html">사전등록 가이드</a>를 참고하세요.</p>

<h2 id="sources">출처</h2>
<ul>
<li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">ANANTA 공식: DLSS 4.5 지원 추가</a></li>
<li><a href="https://www.nvidia.com/en-us/geforce/news/gamescom-2026-dlss-4-5-ray-reconstruction-release-announcements-trailers/" target="_blank" rel="noopener noreferrer">NVIDIA Gamescom 2026</a></li>
<li><a href="https://www.nvidia.com/en-us/geforce/news/nvidia-app-dlss-4-5-dynamic-multi-frame-generation-available-now/" target="_blank" rel="noopener noreferrer">NVIDIA DLSS 4.5 Dynamic MFG 설명</a></li>
<li><a href="https://store.steampowered.com/app/4814120/ANANTA/" target="_blank" rel="noopener noreferrer">Steam 스토어 페이지</a></li>
</ul>
`,
    faqTitle: 'DLSS 4.5 FAQ',
    faqSubtitle: '공식 기술 발표와 하드웨어의 일반 조건을 정리합니다.',
    faqs: [
      { q: 'ANANTA가 DLSS 4.5를 지원하나요?', a: '네. 2026년 8월 27일 공식 발표에서 Super Resolution과 Dynamic Multi Frame Generation을 포함한 DLSS 4.5로 갱신한다고 안내되었습니다.' },
      { q: 'FPS가 얼마나 오르나요?', a: 'ANANTA 고유 수치는 미발표입니다. GPU, 해상도, DLSS 모드, 레이 트레이싱 설정, CPU 성능에 따라 달라집니다.' },
      { q: 'Dynamic MFG는 어떤 GPU에서 되나요?', a: 'NVIDIA App 오버라이드는 RTX 50 시리즈 대상으로 설명됩니다. ANANTA 네이티브 구현 범위는 최종 발표를 기다려야 합니다.' },
      { q: '레이 트레이싱이 있나요?', a: '공식 발표는 레이 트레이싱 효과가 있는 세계를 설명하지만 개별 효과와 프리셋은 미공개입니다.' },
      { q: '웹의 PC 사양은 공식인가요?', a: '아니요. 서드파티 최소·권장표는 추정을 포함하므로 Steam과 공식 클라이언트의 최종 정보를 우선해야 합니다.' },
      { q: 'DLSS 4.5는 출시일에 바로 사용할 수 있나요?', a: 'NVIDIA는 향후 추가로 설명했습니다. 2027년 1월 15일 출시일에 모든 기능이 갖춰지는지는 개발사 안내가 필요합니다.' }
    ]
  },

  'official-character-roster.html': {
    seoTitle: 'ANANTA에 캐릭터 가챠가 있을까? 해금 방식과 과금 모델 해설',
    metaDescription: 'ANANTA 프로듀서는 플레이어블 캐릭터를 가챠 뒤에 두지 않는 방향을 설명했습니다. 스토리와 캐릭터 생활을 통한 획득, 스킨 과금, 미확인 무기·탈것 가챠를 정리합니다.',
    h1: 'ANANTA 캐릭터 가챠와 해금, 과금 방식 정리',
    lede: '2025년 9월 프로듀서 인터뷰를 바탕으로 캐릭터 획득과 코스튬 과금의 경계를 정리합니다.',
    updatedLabel: '가이드 업데이트: 2026-12-17 · 인터뷰 보도: 2025년 9월',
    toc: [
      { id: 'answer', label: '결론' },
      { id: 'why', label: '가챠를 피하는 이유' },
      { id: 'monetization', label: '과금 내용' },
      { id: 'cast', label: '기존 캐릭터' },
      { id: 'caveats', label: '미확인 사항' },
      { id: 'sources', label: '출처' }
    ],
    body: `
<figure class="figure"><img src="../assets/guide-gacha.webp" alt="ANANTA 캐릭터 해금과 과금 모델 설명 이미지" loading="lazy"><figcaption>캐릭터 획득과 코스튬 과금을 구분하기 위한 가이드 이미지입니다.</figcaption></figure>
<h2 id="answer">캐릭터 가챠는 계획되지 않았다는 설명</h2>
<p>프로듀서 Ash는 2025년 9월 인터뷰에서 플레이어블 캐릭터를 무작위 가챠 뒤에 두지 않는 방향을 설명했습니다. ANANTA의 중심이 “캐릭터의 삶을 체험하는 것”이며, 자유롭게 전환하며 각 캐릭터의 도시 생활을 즐기는 설계와 충돌하기 때문입니다.</p>
<p>다만 이는 출시 전 개발 방향에 대한 발언입니다. 해금 퀘스트, 호감도, 이후 운영 모델 변경까지 영원히 확정하는 것은 아닙니다.</p>
<div class="tblwrap"><table class="dt"><thead><tr><th>주제</th><th>인터뷰 내용</th><th>정식 버전 확인점</th></tr></thead><tbody>
<tr><td><b>캐릭터 획득</b></td><td>가챠가 아닌 방법, 스토리와 캐릭터 생활 관련 수단을 예시.</td><td>구체적 퀘스트, 호감도, 사이드 임무 조건.</td></tr>
<tr><td><b>기본 플레이</b></td><td>기본 게임플레이는 무료.</td><td>스토어 표시와 지역별 규칙.</td></tr>
<tr><td><b>코스튬</b></td><td>캐릭터 스킨과 기간 한정 콘텐츠가 과금 후보.</td><td>가격, 번들, 판매 기간.</td></tr>
<tr><td><b>주거·탈것</b></td><td>게임 내 재화로 사는 커스터마이즈와 별도 유료 콘텐츠를 구분.</td><td>모든 요소가 무료를 의미하지는 않습니다.</td></tr>
</tbody></table></div>

<h2 id="why">가챠와 충돌하는 이유</h2>
<p>Ash는 현실에서는 한 사람의 삶만 살 수 있지만 ANANTA에서는 캐릭터 수만큼 다른 삶을 체험할 수 있다고 설명했습니다. Automaton 영문 기사는 각 캐릭터의 역할, 도시의 일상, 시점 전환, 스토리 구분을 들며 무작위 획득이 이러한 플레이 방식을 방해한다는 개발 측 생각을 전했습니다.</p>
<p>가챠가 없다는 것이 모든 캐릭터가 처음부터 무조건 해금된다는 뜻은 아닙니다. 스토리 진행, 사이드 퀘스트, 평판, 호감도, 세력 임무 등 게임 내 조건은 남을 수 있습니다. 자세한 내용은 <a href="../guides/gacha-monetization.html">과금 및 가챠 해설 가이드</a>에서 추적합니다.</p>

<h2 id="monetization">캐릭터 외 과금 후보</h2>
<ul>
<li><strong>캐릭터 의상:</strong> 인터뷰에서 명확히 언급된 유료 코스튬.</li>
<li><strong>기간 한정 의상:</strong> 콜라보를 포함한 한정 상품 가능성이 있으나 구체적 제휴는 미확인.</li>
<li><strong>주거·탈것:</strong> 일반 커스터마이즈는 게임 내 재화, 특별 버전은 유료라는 구분이 보도되었습니다.</li>
<li><strong>배틀패스와 무기 가챠:</strong> 해당 인터뷰에서 확인되지 않았습니다.</li>
</ul>
<div class="note warn"><span class="ntitle">과금 추측 글 주의</span>“스킨 과금” 한 문장에서 탈것 가챠, 무기 가챠, 거래 가능 아이템, Pay-to-Win 강화까지 확정한 것처럼 설명하는 2차 글이 있습니다. 공식 상점 사양이 나오기 전까지는 추측으로 분리하세요.</div>

<h2 id="cast">가이드의 기존 캐릭터 페이지</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>캐릭터</th><th>공식 영상의 역할</th><th>페이지</th></tr></thead><tbody>
<tr><td><img src="../assets/captain.webp" alt="" loading="lazy" width="56" height="56"> <b>Captain</b></td><td>반혼돈국의 캡틴으로 묘사되는 중심 주인공. 남녀 외형이 공개되었습니다.</td><td><a href="../characters/captain.html">캡틴</a>·<a href="../characters/captain-female.html">여성 버전</a></td></tr>
<tr><td><img src="../assets/taffy.webp" alt="" loading="lazy" width="56" height="56"> <b>Taffy</b></td><td>Cat Express 바이크 배달과 연결되어 있습니다.</td><td><a href="../characters/taffy.html">Taffy</a></td></tr>
<tr><td><img src="../assets/richie.webp" alt="" loading="lazy" width="56" height="56"> <b>Richie</b></td><td>검문, 수색, 체포 등 경찰 활동이 묘사되었습니다.</td><td><a href="../characters/richie.html">Richie</a></td></tr>
<tr><td><img src="../assets/seymour.webp" alt="" loading="lazy" width="56" height="56"> <b>Seymour</b></td><td>감시와 정보 접근으로 임무를 지원합니다.</td><td><a href="../characters/seymour.html">Seymour</a></td></tr>
</tbody></table></div>
<p>다른 인물은 <a href="../characters.html">캐릭터 목록</a>을 참고하세요. 팬 제작 <a href="../tools.html">편성 도구</a>는 개념 검토용이며 공식 가챠나 티어표가 아닙니다.</p>

<h2 id="caveats">남은 불확실성</h2>
<ul>
<li>모든 캐릭터의 해금 순서와 필수 퀘스트.</li>
<li>호감도, 사이드 스토리, 평판 요구 여부.</li>
<li>스킨, 번들, 배틀패스의 가격과 일정.</li>
<li>출시 후 추가될 캐릭터의 획득 방식.</li>
</ul>

<h2 id="sources">출처</h2>
<ul>
<li><a href="https://automaton-media.com/en/news/locking-characters-behind-gacha-would-have-clashed-with-anantas-intended-playstyle-and-high-degree-of-freedom-producer-explains/" target="_blank" rel="noopener noreferrer">Automaton West 인터뷰 기사</a></li>
<li><a href="https://www.famitsu.com/article/202509/54007" target="_blank" rel="noopener noreferrer">Famitsu 개발자 인터뷰</a></li>
<li><a href="https://www.4gamer.net/games/731/G073164/20250927042/" target="_blank" rel="noopener noreferrer">4Gamer 인터뷰 보도</a></li>
<li><a href="https://www.anantagame.com/" target="_blank" rel="noopener noreferrer">ANANTA 공식 사이트</a></li>
</ul>
`,
    faqTitle: '가챠와 캐릭터 해금 FAQ',
    faqSubtitle: '프로듀서 발언을 바탕으로 정리하며 최종 과금 사양을 보장하지는 않습니다.',
    faqs: [
      { q: 'ANANTA에 캐릭터 가챠가 있나요?', a: 'Ash 프로듀서는 캐릭터를 가챠로 고정하지 않고 다른 방법으로 획득할 수 있도록 하는 방향을 설명했습니다.' },
      { q: '캐릭터는 어떻게 해금되나요?', a: '스토리와 캐릭터의 삶과 관련된 방법이 예시되었지만 구체적 퀘스트나 호감도 조건은 정식 버전을 기다려야 합니다.' },
      { q: '기본 무료인가요?', a: '네, 기본 게임플레이는 무료이며 코스튬과 기간 한정 콘텐츠가 과금 후보로 설명되었습니다.' },
      { q: '무엇에 과금할 수 있나요?', a: '캐릭터 스킨과 한정 의상, 특별 주거·탈것 콘텐츠 등이 보도되었습니다.' },
      { q: '무기나 탈것 가챠도 확인되었나요?', a: '아니요. 인용된 인터뷰에서는 확인되지 않았으며 공식 상점 정보를 기다려야 합니다.' },
      { q: '출시 후 과금 방식이 바뀔 수 있나요?', a: '가능성은 있습니다. 인터뷰는 개발 중 계획이며 라이브 운영에서 상품과 획득 방식이 조정될 수 있습니다.' }
    ]
  },

  'key-visual-city.html': {
    seoTitle: 'ANANTA 도시 정리: 신계(Nova)와 중소(Chongxiao), 키비주얼 해석',
    metaDescription: 'ANANTA 키비주얼과 공식 자료를 바탕으로 신계, 중소, 도시 탐험, 직업, 탈것, 지도 도구를 정리했습니다.',
    h1: 'ANANTA의 도시: 신계, 중소와 키비주얼 읽는 법',
    lede: '키비주얼을 지도나 티어표로 오해하지 않도록 공식에 나타난 두 도시와 탐험 요소를 정리합니다.',
    updatedLabel: '가이드 업데이트: 2026-12-17 · 2026년 공식 도시 자료 사용',
    toc: [
      { id: 'visual', label: '비주얼' },
      { id: 'cities', label: '두 도시' },
      { id: 'exploration', label: '탐험과 직업' },
      { id: 'tools', label: '지도와 도구' },
      { id: 'sources', label: '출처' }
    ],
    body: `
<figure class="figure"><img src="../assets/kv.webp" alt="ANANTA 주요 캐릭터와 도시를 담은 키비주얼" loading="lazy"><figcaption>ANANTA 키비주얼입니다. 세계관과 캐릭터 배치를 보여주는 홍보 이미지이며 지역 경계나 수집품 위치를 나타내는 공식 지도는 아닙니다.</figcaption></figure>
<h2 id="visual">키비주얼로 알 수 있는 것</h2>
<p>키비주얼에는 주요 캐릭터, 현대적인 도시 건축, 초자연적 위협, 탈것, 일상과 조직 활동의 대비가 담겨 있습니다. 미술 방향을 파악하는 자료로는 유용하지만 정확한 지도, 캐릭터 강함 순위, 모든 건물에 들어갈 수 있다는 증거는 아닙니다.</p>
<p>이 페이지는 원래 가이드 업데이트 기록이었지만 “이야기의 무대는 어느 도시인가”라는 질문에 답하는 도시 개요로 확장했습니다.</p>

<h2 id="cities">신계와 중소</h2>
<div class="tblwrap"><table class="dt"><thead><tr><th>도시</th><th>공식 표현</th><th>미공개 사항</th></tr></thead><tbody>
<tr><td><b>신계(Nova)</b></td><td>초기 영상에 등장한 현대 해안 대도시. 다운타운, 차량, 상점, ACD 이야기가 묘사됩니다.</td><td>최종 지역 수, 지도 규모, 입장 가능한 건물.</td></tr>
<tr><td><b>중소(Chongxiao)</b></td><td>2026년 출시일 주기에서 공개된 두 번째 주요 도시. 중국풍 건축, 오래된 거리, 차산 같은 환경을 포함합니다.</td><td>지역 이름, 해금 순서, 로딩 경계.</td></tr>
</tbody></table></div>
<figure class="figure"><img src="../assets/city-nova.webp" alt="ANANTA 신계 도시 이미지" loading="lazy"><figcaption>신계 도시 아트입니다. 초기 게임플레이에서 밀도 높은 도로, 교통, 상점, 탈것이 강조되었습니다.</figcaption></figure>
<figure class="figure"><img src="../assets/city-chongxiao-wide.webp" alt="중소의 넓은 도시 이미지" loading="lazy"><figcaption>중소 도시 아트입니다. 현대 해안 도시와 다른 역사적·자연적 경관을 가집니다.</figcaption></figure>
<p>공식 DLSS 안내는 중소에서 신계까지 활기찬 거리, 숨은 골목, 차산의 오래된 마을과 옛 골목을 이동한다고 설명합니다. 다만 한 장의 이미지로 모든 플레이 가능 지역을 나열할 수는 없습니다.</p>

<h2 id="exploration">도시 탐험과 캐릭터 직업</h2>
<ul>
<li><strong>배달:</strong> Taffy의 바이크와 Cat Express 업무로 교통을 뚫는 시간 제한 임무.</li>
<li><strong>경찰 활동:</strong> Richie의 검문, 수색, 추적, 체포.</li>
<li><strong>감시·정보:</strong> Seymour가 카메라와 정보 시스템에 접근하는 지원.</li>
<li><strong>탈것과 이동:</strong> 자동차와 바이크 등이 영상에 등장하지만 최종 탈것 목록과 조작은 정식 버전을 기다려야 합니다.</li>
</ul>
<p>시스템 세부 내용은 <a href="../guides/gameplay-systems.html">게임 시스템 해설</a>, 12월 영상은 <a href="overview-trailer.html">개요 트레일러 글</a>을 참고하세요.</p>

<h2 id="tools">지도, 탈것, 편성 도구</h2>
<p>검증된 마커가 준비된 뒤에는 <a href="../map.html">인터랙티브 맵</a>을 수집품, 상점, 임무 위치의 입구로 사용할 수 있습니다. 현재는 공식 확인 지점과 커뮤니티 제보를 구분하세요.</p>
<p><a href="../vehicles.html">탈것 도감</a>, <a href="../characters.html">캐릭터 페이지</a>, 로컬 저장 <a href="../tools.html">편성 도구</a>도 이용할 수 있습니다. 편성 도구의 속성과 상성 규칙은 팬 제작 개념이며 공식 데이터가 아닙니다.</p>

<h2 id="sources">출처</h2>
<ul>
<li><a href="https://ananta.163.com/news/official/20260827/41313_1312457.html" target="_blank" rel="noopener noreferrer">중소에서 신계를 설명하는 공식 DLSS 글</a></li>
<li><a href="https://www.gamespress.com/en-GB/ANANTA-the-Highly-Anticipated-Urban-Open-World-RPG-Announces-January-1" target="_blank" rel="noopener noreferrer">중소를 두 번째 도시로 소개한 Games Press 발표</a></li>
<li><a href="https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/" target="_blank" rel="noopener noreferrer">PlayStation.Blog 도시 활동 해설</a></li>
</ul>
`,
    faqTitle: '도시와 키비주얼 FAQ',
    faqSubtitle: '신계, 중소, 탐험 요소, 지도 정보의 확인 범위를 정리합니다.',
    faqs: [
      { q: '키비주얼에는 어떤 도시가 나오나요?', a: '공식 자료의 신계와 중소가 주요 무대입니다. 신계는 현대 해안 대도시, 중소는 중국풍 요소와 오래된 거리를 가진 두 번째 주요 도시입니다.' },
      { q: '키비주얼이 지도인가요?', a: '아니요. 홍보 아트이며 지역 경계나 수집품의 정확한 위치를 나타내지 않습니다.' },
      { q: '도시에서 무엇을 할 수 있나요?', a: '배달, 경찰 활동, 감시 및 정보 지원, 탈것 이동, 스토리 임무, 전투 등이 게임플레이 영상에서 소개되었습니다.' },
      { q: '중소는 오래된 마을인가요?', a: '오래된 거리와 차산 같은 환경을 포함하는 주요 도시로 묘사되며 단일 소규모 역사 지구는 아닙니다.' },
      { q: '정확한 지도 위치는 어디서 확인하나요?', a: '검증된 마커를 제공하는 이 사이트의 인터랙티브 맵과 공식 발표를 대조하세요. 미검증 제보 마커는 참고 정보입니다.' }
    ]
  }
};
