/*
 * ─────────────────────────────────────────────────────────────
 *  임미애 소개 페이지 · 내용 파일 (data.js)
 *  페이지에 보이는 모든 글은 이 파일에서 가져옵니다.
 *  고칠 때는 따옴표(" ") 안의 글자만 바꾸고, 쉼표(,)는 지우지 마세요.
 * ─────────────────────────────────────────────────────────────
 *
 *  ★ 새 이력 추가하는 방법 ★
 *   1) 아래 "history" 에서 해당 연도를 찾습니다.
 *   2) 그 연도의 items 목록 "맨 위"에 아래 형식으로 한 줄 추가합니다.
 *
 *      새 이력은 이 줄 형식으로 맨 위에 한 줄 추가 →  { period: "2025.03", title: "강의명", place: "기관명" },
 *
 *   · 여러 기관에서 같은 강의를 했다면 schools 를 붙입니다 (펼쳐보기 목록):
 *      { period: "2025.06~11", title: "강의명", place: "14개교", schools: ["○○중학교", "○○초등학교"] },
 *   · 새해(예: 2025년)의 첫 이력이라면 history 목록 맨 위에 새 연도를 만듭니다:
 *      { year: "2025", items: [
 *        { period: "2025.03", title: "강의명", place: "기관명" },
 *      ] },
 *   · 연도는 위에 있을수록 최신으로 보여 주고, 가장 최근 연도만 펼쳐지고 이전 연도는 접혀 있습니다.
 */

const SITE = {

  // ── 기본 소개 (첫 화면) ─────────────────────────────
  profile: {
    name: "임미애",
    title: "심리상담·교육 및 강의 전문가",
    intro: "집단·개인상담 · 예방교육 · 관계회복\n상담과 강의",
    photo: "profile.jpg",
    // 카카오톡 공유 미리보기 (og)
    ogTitle: "심리상담·교육 및 강의 전문가 임미애",
    ogDescription: "집단·개인상담 · 예방교육 · 관계회복 상담과 강의 · 강의 의뢰 안내",
    ogImage: "og_image.jpg",
  },

  // ── 소속·자격 ─────────────────────────────────────
  // 새 소속은 목록 맨 위에  "소속명",  형식으로 한 줄 추가
  affiliations: [
    "한국드라마심리상담협회 연구원",
    "상담심리연구소지으신그대로 수석연구원",
    "새움심리상담연구소 연구원",
    "양평교육지원청 Wee센터 위기학생 심리지원 객원상담사",
    "여주 소망교도소 교정상담사",
    "가평군청소년상담복지센터 청소년상담지도자",
    "여주시청소년상담복지센터 객원상담사",
    "이천시청소년상담복지센터 인터넷스마트폰과의존예방교육 강사",
    "양평군청소년상담복지센터 인터넷스마트폰과의존예방교육 강사",
    "여주시청소년상담복지센터 인터넷스마트폰과의존예방교육 강사",
    "대신지역아동센터 인성놀이 프로그램 전문강사",
  ],

  // ── 강의 전문 분야 ────────────────────────────────
  fields: {
    audiences: ["초등학생", "중·고등학생", "위기·학교밖 청소년", "지역아동센터·돌봄 아동", "학부모·가족", "교사", "청소년기관 종사자·지도자", "일반 성인"],
    topics: [
      "드라마퍼실리테이션을 활용한 심리상담 및 교육",
      "인터넷스마트폰중독예방교육",
      "회복적정의/회복적생활교육",
      "생명존중자살예방교육",
      "학교폭력예방교육",
      "비폭력대화",
      "인성교육",
      "품성계발",
      "자존감향상교육",
      "학교적응프로그램",
      "또래상담교육",
      "부모자녀관계향상프로그램",
      "부모교육",
      "교사교육",
      "지도자교육",
    ],
  },

  // ── 출강 이력 (연도별, 최신 연도가 맨 위) ─────────────
  history: [
    {
      year: "2024",
      items: [
        // ▼▼▼ 새 이력은 이 줄 형식으로 맨 위에 한 줄 추가 ▼▼▼
        { period: "2024.12", title: "인터넷스마트폰과의존예방교육", place: "양수중학교" },
        { period: "2024.11~12", title: "관계회복프로그램", place: "광주양벌초등학교" },
        { period: "2024.11", title: "학교밖캠프", place: "양평군청소년상담복지센터" },
        { period: "2024.11", title: "친한자부모교육", place: "여주시청소년상담복지센터" },
        { period: "2024.11", title: "생명존중자살예방교육", place: "이포고등학교" },
        { period: "2024.11", title: "친구와 함께하는 소통 탐험", place: "양주시청소년상담복지센터" },
        { period: "2024.11", title: "사이버성폭력과 딥페이크 이해하기", place: "강하드림톡" },
        { period: "2024.10~11", title: "소통과 협력 관계회복 프로그램", place: "광주초월초등학교" },
        { period: "2024.08~12", title: "평화교육 인성놀이", place: "다문초등학교 돌봄교실" },
        { period: "2024.09~11", title: "특별교육 부모자녀상담", place: "여주시청소년상담복지센터" },
        { period: "2024.09", title: "사랑의 교실", place: "여주시청소년상담복지센터" },
        { period: "2024.09~10", title: "두물마을 힐링스테이 가족상담", place: "경기도양평교육지원청" },
        { period: "2024.08~11", title: "집중심리클리닉 위기상담", place: "여주시청소년상담복지센터" },
        { period: "2024.08~11", title: "진로멘토링 프로그램", place: "경기도양평교육지원청" },
        { period: "2024.08", title: "학교폭력예방교육", place: "청운중학교" },
        { period: "2024.08", title: "학교적응 프로그램", place: "여주시청소년상담복지센터" },
        { period: "2024.06~11", title: "드라마퍼실리테이션 관계회복 프로그램", place: "용인삼가초등학교" },
        { period: "2024.06", title: "학교폭력예방교육", place: "양평동초등학교" },
        { period: "2024.06~11", title: "미디어 과의존 피해청소년 집단상담", place: "14개교", schools: [
          "세종중학교", "여주여자중학교", "이천중학교", "여주제일중학교", "가남초등학교",
          "여흥초등학교", "여주제일고등학교", "부발중학교", "다문초등학교", "광주광수중학교",
          "증포중학교", "효양중학교", "여주고등학교", "양일중학교",
        ] },
        { period: "2024.04", title: "또래상담자교육", place: "강하초등학교" },
        { period: "2024.04", title: "평화교육 인성놀이", place: "국경없는 청소년교실" },
        { period: "2024.04", title: "비폭력대화", place: "양서초등학교" },
        { period: "2024.02~12", title: "수용자 가족관계회복 상담", place: "여주소망교도소" },
        { period: "2024.02~12", title: "더불어 함께 자라는 평화교육 인성놀이", place: "대신지역아동센터" },
      ],
    },
  ],

  // ── 강의 의뢰 (연락처) ────────────────────────────
  // example: true 이면 버튼에 "예시" 표시가 붙습니다. 실제 연락처로 바꾼 뒤 false 로 바꾸세요.
  // 카카오톡 url 은 카카오톡 채널 주소(예: https://pf.kakao.com/_xxxxx) 또는 오픈채팅 주소를 넣으세요.
  contact: {
    phone:   { label: "전화",     value: "010-2336-0071",   example: false },
    sms:     { label: "문자",     value: "010-2336-0071",   example: false },
    email:   { label: "이메일",   value: "meae0721@hanmail.net", example: false },
    kakao:   { label: "카카오톡", value: "카카오톡 채널 주소", url: "", example: true },
    blog:    { label: "블로그",   value: "네이버 블로그", url: "https://m.blog.naver.com/meae0721", example: false },
  },

  /*
   * ★ 활동 사진 추가하는 방법 ★
   *  1) 사진 파일을 photos/ 폴더에 넣습니다. (가로·세로 중 긴 쪽 1200px 이하, JPG 권장)
   *     작은 미리보기(긴 쪽 약 400px)도 같은 이름으로 _thumb 을 붙여 넣으면 목록이 가벼워집니다.
   *  2) 아래 gallery 목록에 한 줄을 추가합니다.
   *     { src: "photos/activity_21.jpg", thumb: "photos/activity_21_thumb.jpg", caption: "활동 설명" },
   *  · caption 은 사진을 눌렀을 때 아래에 보이는 짧은 설명입니다.
   *  · 학생 얼굴이 나온 사진은 얼굴을 모자이크한 뒤 넣어 주세요.
   */
  gallery: [
    { src: "photos/activity_01.jpg", thumb: "photos/activity_01_thumb.jpg", caption: "놀이로 시작하는 초등 인성 교육 · 2025" },
    { src: "photos/activity_02.jpg", thumb: "photos/activity_02_thumb.jpg", caption: "놀이로 시작하는 초등 인성 교육 · 2025" },
    { src: "photos/activity_03.jpg", thumb: "photos/activity_03_thumb.jpg", caption: "관계향상프로그램 · 옥천초등학교 · 2025" },
    { src: "photos/activity_04.jpg", thumb: "photos/activity_04_thumb.jpg", caption: "관계향상프로그램 · 옥천초등학교 · 2025" },
    { src: "photos/activity_05.jpg", thumb: "photos/activity_05_thumb.jpg", caption: "관계향상프로그램 현수막 · 2025" },
    { src: "photos/activity_06.jpg", thumb: "photos/activity_06_thumb.jpg", caption: "관계향상프로그램 · 양평초등학교 & 지평초등학교 · 2025" },
    { src: "photos/activity_07.jpg", thumb: "photos/activity_07_thumb.jpg", caption: "관계향상프로그램 · 양평초등학교 & 지평초등학교 · 2025" },
    { src: "photos/activity_08.jpg", thumb: "photos/activity_08_thumb.jpg", caption: "학교폭력예방교육 「우정학교 만들기」 · 연라초등학교 · 2025" },
    { src: "photos/activity_09.jpg", thumb: "photos/activity_09_thumb.jpg", caption: "드라마퍼실리테이션 학교폭력예방교육 활동지 · 양평초등학교 · 2025" },
    { src: "photos/activity_10.jpg", thumb: "photos/activity_10_thumb.jpg", caption: "드라마퍼실리테이션 학교폭력예방교육 활동 결과물 · 양평초등학교 · 2025" },
    { src: "photos/activity_11.jpg", thumb: "photos/activity_11_thumb.jpg", caption: "사이버성폭력 및 아동학대 예방교육 · 남양주정약용펀그라운드 · 2024" },
    { src: "photos/activity_12.jpg", thumb: "photos/activity_12_thumb.jpg", caption: "사이버성폭력 및 아동학대 예방교육 · 남양주정약용펀그라운드 · 2024" },
    { src: "photos/activity_13.jpg", thumb: "photos/activity_13_thumb.jpg", caption: "인터넷·스마트폰 과의존 집단상담 · 광수중학교 · 2024" },
    { src: "photos/activity_14.jpg", thumb: "photos/activity_14_thumb.jpg", caption: "학교폭력예방교육 · 양평동초등학교 · 2024" },
    { src: "photos/activity_15.jpg", thumb: "photos/activity_15_thumb.jpg", caption: "드라마퍼실리테이션 관계회복 프로그램 활동 결과물 · 용인삼가초등학교 · 2024" },
    { src: "photos/activity_16.jpg", thumb: "photos/activity_16_thumb.jpg", caption: "평화교육 인성놀이 · 대신지역아동센터 · 2024" },
    { src: "photos/activity_17.jpg", thumb: "photos/activity_17_thumb.jpg", caption: "돌봄교실 인성놀이 · 다문초등학교 · 2024" },
    { src: "photos/activity_18.jpg", thumb: "photos/activity_18_thumb.jpg", caption: "솔리언 또래상담 교육 · 강하초등학교 · 2023" },
    { src: "photos/activity_19.jpg", thumb: "photos/activity_19_thumb.jpg", caption: "부모교육 · 가평북중학교 학부모회 · 2022" },
    { src: "photos/activity_20.jpg", thumb: "photos/activity_20_thumb.jpg", caption: "드라마퍼실리테이션 교사연수 · 위례중학교 · 2019" },
  ],
  footer: "심리상담·교육 및 강의 전문가 임미애",
};
