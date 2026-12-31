// ============================================================
//  청첩장 공용 설정 (index.html, editor.html 이 함께 사용)
// ============================================================

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAe0lBPhh0GHp75qVYFHQ_OwapVvegRfWM",
  authDomain: "wedding-invite-eunchan.firebaseapp.com",
  projectId: "wedding-invite-eunchan",
  storageBucket: "wedding-invite-eunchan.firebasestorage.app",
  messagingSenderId: "392840880822",
  appId: "1:392840880822:web:888d55de676547a37fbc17"
};

// 관리자 구글 계정 (화면 표시용. 실제 권한은 Firestore 규칙이 검사합니다)
export const ADMIN_EMAILS = ["eunlove13@gmail.com"];

export const SDK = "https://www.gstatic.com/firebasejs/10.14.1/";

// 카카오톡 공유 (카카오디벨로퍼스 앱 1701751의 JavaScript 키. 등록된 도메인에서만 동작하므로 공개되어도 괜찮습니다)
export const KAKAO_JS_KEY = "b93df19cce1110808ca334e6da4e07b7";

// ---------- 기본 설정값 (편집기에서 저장한 값이 없을 때 사용) ----------
export const DEFAULT_CONFIG = {
  // palette 가 "custom" 이면 theme.custom 의 색을 사용 (편집기 '직접 선택')
  theme: { palette: "ivory", scriptFont: "pinyon", displayFont: "cormorant", bodyFont: "gowun", handFont: "gaegu",
    custom: { bg: "#faf6f0", surface: "#ffffff", text: "#2f2a26", muted: "#8a8179", accent: "#b07a5a", line: "#e8dfd3", page: "#efe8de", paper: "#f4e3d7", auto: true } },
  // 섹션 순서 (메인 화면은 항상 맨 위, 마무리는 항상 맨 아래). 빠진 항목은 자동으로 뒤에 붙습니다
  order: ["program", "summary", "greeting", "gallery", "calendar", "location", "accounts", "rsvp", "snap", "toon", "guestbook", "share"],
  // 편집기에서 추가한 섹션: { id, type: text|photo|quote|photos|link, show, ... }
  custom: [],
  // 사진별 크롭: { "images/a.jpg": { x: 50, y: 40, z: 1 } }  x,y = 보여줄 중심(%), z = 확대 배율
  crops: {},
  // 섹션별 디자인 (편집기 '디자인 조합'에서 섞어서 고름)
  design: {
    intro: "none",        // none | envelope(봉투) | record(LP)
    heading: "classic",   // classic | pill | ribbon | hand | bar
    greeting: "center",   // center | letter(줄 노트) | track(가사형)
    parents: "inline",    // inline | card | columns
    calendar: "month",    // month | strip
    paper: false,         // 달력 찢어진 종이 장식
    accounts: "accordion" // accordion | open
  },
  type: { body: 100, heading: 100, hero: 100, heroX: 0, heroY: 0 }, // 글자 크기(%)·메인 글자 위치(px)
  // 글자별 글꼴·크기: font = 'script:pinyon' 같은 키 (비우면 디자인 기본), size = % (100 기본)
  textStyle: { heroTitle: { font: "", size: 100 }, heroNames: { font: "", size: 100 }, heroSub: { font: "", size: 100 }, heroDate: { font: "", size: 100 },
    secEn: { font: "", size: 100 }, secKo: { font: "", size: 100 }, body: { font: "", size: 100 } },
  titles: {}, // 섹션 제목 바꾸기 { location: { en, ko } }
  activeTheme: "", // 마지막으로 적용한 테마 id (CSS 범위 지정에 사용)
  themeCss: "", // 테마가 가져온 추가 CSS (관리자만 저장 가능)
  customThemes: [], // 내가 만든·가져온 테마 [{ id, label, desc, set, css, assets }]
  hero: {
    bk: { barH: 15, barW: 0, titleSize: 0, photoRatio: 0 }, // 북커버: 띠 두께(px), 띠 너비(%, 0=제목 너비에 맞춤), 제목 크기(px, 0=자동), 사진 높이 비율(%, 0=기본)
    preset: "script",
    image: "images/main.jpg",
    focusY: 40,
    shade: 35,
    title: "Our Wedding Day",
    subtitle: "We're getting married",
    titleKo: "저희 결혼합니다",
    masthead: "WEDDING",
    cornerCenter: "WITH LOVE",
    animate: true
  },
  couple: {
    groom: { name: "김은찬", nameEn: "Eunchan", father: "", fatherLate: false, mother: "", motherLate: false, relation: "아들" },
    bride: { name: "예비신부", nameEn: "Bride", father: "", fatherLate: false, mother: "", motherLate: false, relation: "딸" }
  },
  wedding: {
    date: "2027-05-15",
    time: "12:30",
    venue: "○○웨딩홀",
    hall: "3층 그랜드홀",
    address: "서울특별시 ○○구 ○○로 123",
    tel: ""
  },
  greeting: {
    label: "INVITATION",
    title: "소중한 분들을 초대합니다",
    trackTitle: "TRACK 01 : OUR PROMISE",
    photoText: "저희 두 사람, 사랑으로 하나되는 날",
    message:
      "서로 다른 길을 걸어온 두 사람이\n이제 같은 곳을 바라보며\n한 길을 함께 걸어가려 합니다.\n\n저희의 새로운 시작을\n가까이에서 축복해 주시면\n더없는 기쁨으로 간직하겠습니다."
  },
  gallery: {
    title: "GALLERY",
    layout: "slider",
    ratio: "",           // 비워두면 배치별 기본 비율, 예: "4/5", "1/1"
    images: ["images/gallery1.jpg", "images/gallery2.jpg", "images/gallery3.jpg"]
  },
  calendar: { countdown: true },
  toon: { title: "우리의 이야기", fps: 4, boil: true, cut1: false, caps: ["하늘을 날던 두 사람은\n작은 비행기를 타고 이곳에 내려앉았어요.", "손을 꼭 잡고\n숲으로 걸어 들어갑니다.", "숲속 친구들이 모두 모여\n두 사람의 약속을 지켜봅니다."] },
  // 잉크 드로잉 테마: 그림을 넣는 자리(슬롯). 비워 두면 미리보기에서만 점선 자리표시가 보입니다
  ink: { on: false, cover: "", coverRatio: "2/3", coverText: "", coverTop: 20, coverW: 62, coverSize: 15,
    table: "", tableRatio: "1/2", icons: [], galNotes: "", calArt: "", calNotes: "", map: "", accFrame: "", snapPaper: "", snapBg: "#6d1424", gbFrame: "" },
  program: { title: "식순", intro: "", lines: "14:00|하객 맞이|\n14:30|신랑 입장|\n14:35|신부 입장|\n14:40|혼인 서약|\n14:50|축가|\n15:00|행진|\n15:10|식사 · 사진 촬영|" },
  snap: { images: [], ratio: "3/4", title: "우리의 스냅", message: "예식 당일, 여러분의 시선으로 담은\n저희의 행복한 순간을 공유해 주세요.", url: "" },
  location: {
    mapQuery: "",          // 지도 앱 검색어 (비우면 예식장 이름 → 주소 순)
    mapImage: "",          // 네이버 지도 캡처 사진 (선택)
    googleEmbed: false,    // 구글 지도 미리보기 (기본 꺼짐)
    transport: [
      { label: "지하철", text: "○호선 ○○역 ○번 출구 도보 5분" },
      { label: "버스", text: "○○정류장 하차" },
      { label: "주차", text: "건물 지하 주차장 이용 (2시간 무료)" }
    ]
  },
  accounts: {
    intro: "참석이 어려우신 분들을 위해 계좌번호를 기재하였습니다.\n너그러운 마음으로 양해 부탁드립니다.",
    groom: [{ role: "신랑", bank: "", number: "", holder: "김은찬" }],
    bride: [{ role: "신부", bank: "", number: "", holder: "" }]
  },
  rsvp: {
    message: "축하의 마음으로 참석해 주시는 모든 분들을\n더욱 귀하게 모실 수 있도록\n참석 여부를 알려주시면 감사하겠습니다.",
    deadline: ""
  },
  effects: { reveal: true, speed: "slow", particles: "petals", amount: "mid" },
  bgm: { enabled: false, src: "music/bgm.mp3", volume: 40 },
  sections: { program: false, summary: true, greeting: true, gallery: true, calendar: true, location: true, accounts: true, rsvp: true, snap: false, toon: false, guestbook: true, share: true, closing: true },
  // 테마별 전체 구성: 맨 앞 '목차', 맨 뒤 '뒷표지'. style auto = 메인 디자인에 맞춰 자동 (북커버→책, LP→LP바, 매거진·에디토리얼→매거진)
  frame: { style: "auto", toc: true, back: true, story: true, chapters: "", nums: true, nos: {}, recFrom: "guestbook", recTitle: "", recNext: true, recNextText: "", series: "", no: "", title: "", sub: "", badge: "", tagline: "", blurb: "", quotes: "", price: "", tags: "" },
  closing: { script: "Thank you", message: "저희의 시작을 함께해 주셔서 감사합니다." }
};

// ---------- 글꼴 ----------
// css: font-family 값, g: Google Fonts 파라미터 (없으면 별도 CSS)
export const FONTS = {
  script: {
    pinyon: { label: "Pinyon Script (우아한 필기체)", css: "'Pinyon Script', cursive", g: "Pinyon+Script" },
    greatvibes: { label: "Great Vibes (화려한 필기체)", css: "'Great Vibes', cursive", g: "Great+Vibes" },
    allura: { label: "Allura (가는 필기체)", css: "'Allura', cursive", g: "Allura" },
    parisienne: { label: "Parisienne (둥근 필기체)", css: "'Parisienne', cursive", g: "Parisienne" },
    alexbrush: { label: "Alex Brush (붓 필기체)", css: "'Alex Brush', cursive", g: "Alex+Brush" },
    mrssaint: { label: "Mrs Saint Delafield (서명체)", css: "'Mrs Saint Delafield', cursive", g: "Mrs+Saint+Delafield" }
  },
  display: {
    cormorant: { label: "Cormorant (클래식 세리프)", css: "'Cormorant Garamond', serif", g: "Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400" },
    italiana: { label: "Italiana (가늘고 긴 세리프)", css: "'Italiana', serif", g: "Italiana" },
    bodoni: { label: "Bodoni (패션 매거진)", css: "'Bodoni Moda', serif", g: "Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400" },
    playfair: { label: "Playfair (에디토리얼)", css: "'Playfair Display', serif", g: "Playfair+Display:ital,wght@0,400;0,600;1,400" },
    cinzel: { label: "Cinzel (대문자 클래식)", css: "'Cinzel', serif", g: "Cinzel:wght@400;600" }
  },
  body: {
    gowun: { label: "고운바탕 (부드러운 명조)", css: "'Gowun Batang', serif", g: "Gowun+Batang:wght@400;700" },
    nanum: { label: "나눔명조 (단정한 명조)", css: "'Nanum Myeongjo', serif", g: "Nanum+Myeongjo:wght@400;700" },
    notoserif: { label: "Noto Serif KR (모던 명조)", css: "'Noto Serif KR', serif", g: "Noto+Serif+KR:wght@300;400;600;700" },
    pretendard: { label: "Pretendard (깔끔한 고딕)", css: "'Pretendard Variable', Pretendard, sans-serif", href: "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" },
    gowundodum: { label: "고운돋움 (둥근 고딕)", css: "'Gowun Dodum', sans-serif", g: "Gowun+Dodum" }
  },
  hand: {
    gaegu: { label: "개구 (동글동글 손글씨)", css: "'Gaegu', cursive", g: "Gaegu:wght@400;700" },
    nanumpen: { label: "나눔손글씨 펜", css: "'Nanum Pen Script', cursive", g: "Nanum+Pen+Script" },
    himelody: { label: "하이멜로디 (귀여운 손글씨)", css: "'Hi Melody', cursive", g: "Hi+Melody" },
    poorstory: { label: "푸어스토리 (일기장)", css: "'Poor Story', cursive", g: "Poor+Story" },
    typewriter: { label: "타자기 (영문)", css: "'Special Elite', monospace", g: "Special+Elite" }
  }
};

// ---------- 색 테마 ----------
export const PALETTES = {
  ivory: { label: "아이보리", dark: false, bg: "#f6f2eb", surface: "#fffdf9", text: "#3b342e", muted: "#8c8279", accent: "#a8865f", line: "#e6ddd1", page: "#ebe5db" },
  blush: { label: "블러쉬", dark: false, bg: "#fbf3f1", surface: "#fffafa", text: "#4a3a3a", muted: "#9a8582", accent: "#c4877f", line: "#efdeda", page: "#f1e4e1" },
  sage: { label: "세이지", dark: false, bg: "#f0f2ec", surface: "#fbfcf9", text: "#2f3a32", muted: "#7f8a80", accent: "#7a9178", line: "#dde3d8", page: "#e2e7dd" },
  noir: { label: "누아르", dark: true, bg: "#0f0e0d", surface: "#191715", text: "#eee8df", muted: "#9b9388", accent: "#d6b892", line: "#2d2a26", page: "#000000" },
  pinkpaper: { label: "핑크 레터", dark: false, bg: "#ffffff", surface: "#fff6f8", text: "#3d3437", muted: "#9c8b90", accent: "#e2849f", line: "#f3dde4", page: "#f3eef0", paper: "#f9d3dd" },
  terracotta: { label: "테라코타", dark: false, bg: "#f7eee8", surface: "#fffaf6", text: "#4a3329", muted: "#9a7b6c", accent: "#c66f55", line: "#ecd8cb", page: "#d98d70", paper: "#f2d5c6" },
  mono: { label: "모노", dark: false, bg: "#ffffff", surface: "#f5f5f4", text: "#1d1d1d", muted: "#8a8a8a", accent: "#1d1d1d", line: "#e4e4e4", page: "#e9e9e9", paper: "#ededed" },
  book: { label: "북커버 그린", dark: false, bg: "#ffffff", surface: "#f7f5f0", text: "#1a1a1a", muted: "#777777", accent: "#1f6f57", line: "#e6e3dc", page: "#e8e6e1", paper: "#eeeae2" },
  lpbar: { label: "LP 바 (앰버)", dark: true, bg: "#16110d", surface: "#211912", text: "#efe3d0", muted: "#a8957c", accent: "#d9a25b", line: "#3a2c20", page: "#0b0806", paper: "#2a1f16" },
  magazine: { label: "매거진 레드", dark: false, bg: "#ffffff", surface: "#f4f2ef", text: "#111111", muted: "#7a7a7a", accent: "#c8102e", line: "#e2e2e2", page: "#e9e7e3", paper: "#f4f2ef" },
  inkwine: { label: "잉크 와인 (크림·와인레드)", dark: false, bg: "#f1eee3", surface: "#f7f4ea", text: "#1d1b1a", muted: "#6d655d", accent: "#7a1f2b", line: "#d9d2c0", page: "#e6e1d2", paper: "#f7f4ea" },
  toon: { label: "색종이 하늘 (하늘·크림)", dark: false, bg: "#fbf3df", surface: "#fff8e8", text: "#2b2a33", muted: "#7c7a86", accent: "#ef6f5a", line: "#e8dcc0", page: "#efe3c8", paper: "#fff8e8" },
  midnight: { label: "미드나잇", dark: true, bg: "#121726", surface: "#1a2033", text: "#e9e6de", muted: "#9aa0b0", accent: "#c9a96b", line: "#2a3147", page: "#0a0d16" }
};

export const PRESETS = {
  script: "사진 위 필기체",
  editorial: "에디토리얼",
  vertical: "한글 세로 명조",
  arch: "아치 프레임",
  magazine: "매거진 표지",
  invite: "초대장 (필기체+2열)",
  record: "LP 레코드",
  bookcover: "북커버 (고전 문학 스타일)",
  paperplane: "색종이 비행기 (만화 컷)",
  inkcover: "잉크 표지 (그림 + 초대 글)"
};

export const DESIGN_OPTIONS = {
  intro: [["none", "없음"], ["envelope", "봉투 열기"], ["record", "LP 재생"]],
  heading: [["classic", "클래식 (영문 이탤릭)"], ["pill", "알약 라벨"], ["ribbon", "리본 배너"], ["hand", "손글씨"], ["bar", "북커버 색 띠"]],
  greeting: [["center", "가운데 정렬"], ["letter", "줄 노트"], ["track", "가사형 (트랙)"]],
  parents: [["inline", "한 줄"], ["card", "액자 카드"], ["columns", "신랑 / 신부 2열"]],
  gallery: [["slider", "넘기는 슬라이드"], ["grid", "3×3 격자 (9장 + 더보기)"], ["grid2", "2열 큰 격자"], ["masonry", "벽돌형 (2열, 높이 제각각)"],
    ["mosaic", "모자이크 (큰 사진 + 작은 사진)"], ["featured", "큰 사진 + 격자"], ["album", "앨범 (페이지 넘기기)"], ["polaroid", "폴라로이드"],
    ["film", "필름 스트립"], ["inkphoto", "사진 위 글귀 + 사진 목록 (잉크)"], ["player", "음악 플레이어"], ["covers", "북커버 모음"]],
  calendar: [["month", "한 달 달력"], ["strip", "3일 띠 + 하트"]],
  accounts: [["accordion", "접기 / 펼치기"], ["open", "모두 펼침"]]
};

// 한 번에 고르는 테마 묶음 (고른 뒤 섹션별로 바꿀 수 있음)
export const THEMES = {
  inkwine: { label: "잉크 와인 (직접 그린 그림)", desc: "크림 종이 · 잉크 선 · 와인레드 · 그림 자리 9곳 (표지·식순·아이콘·갤러리·달력·지도·계좌·사진·방명록)",
    set: { "theme.palette": "inkwine", "theme.scriptFont": "pinyon", "theme.displayFont": "cormorant", "theme.bodyFont": "gowun", "theme.handFont": "gaegu", "hero.preset": "inkcover",
      "design.intro": "none", "design.heading": "hand", "design.greeting": "center", "design.parents": "inline", "gallery.layout": "inkphoto", "design.calendar": "month", "design.paper": false, "design.accounts": "open",
      "effects.particles": "none", "frame.style": "none", "ink.on": true, "sections.snap": true,
      "titles.greeting": { en: "Invitation", ko: "초대합니다" }, "titles.gallery": { en: "Gallery", ko: "우리의 사진" }, "titles.calendar": { en: "The day", ko: "결혼식 날" }, "titles.location": { en: "Map", ko: "오시는 길" },
      "titles.accounts": { en: "With heart", ko: "마음 전하실 곳" }, "titles.snap": { en: "Your photos", ko: "여러분의 사진" }, "titles.program": { en: "Program", ko: "식순" },
      "order": ["program", "summary", "greeting", "gallery", "calendar", "location", "accounts", "snap", "rsvp", "guestbook", "share"] } },
  basic: { label: "기본 (처음부터)", desc: "군더더기 없는 시작점 · 섹션을 하나씩 켜며 만들기",
    set: { "theme.palette": "ivory", "theme.scriptFont": "pinyon", "theme.displayFont": "cormorant", "theme.bodyFont": "gowun", "hero.preset": "script",
      "design.intro": "none", "design.heading": "classic", "design.greeting": "center", "design.parents": "inline", "gallery.layout": "grid", "design.calendar": "month", "design.paper": false, "design.accounts": "accordion", "effects.particles": "none", "frame.style": "none",
      "order": ["summary", "greeting", "gallery", "calendar", "location", "accounts", "rsvp", "guestbook", "share"] } },
  classic: { label: "클래식", desc: "필기체 메인 · 아이보리",
    set: { "theme.palette": "ivory", "theme.scriptFont": "pinyon", "theme.displayFont": "cormorant", "theme.bodyFont": "gowun", "hero.preset": "script",
      "design.intro": "none", "design.heading": "classic", "design.greeting": "center", "design.parents": "inline", "gallery.layout": "slider", "design.calendar": "month", "design.paper": false, "design.accounts": "accordion", "effects.particles": "petals", "frame.style": "auto",
      "order": ["summary", "greeting", "gallery", "calendar", "location", "accounts", "rsvp", "guestbook", "share"] } },
  letter: { label: "러브레터", desc: "봉투 인트로 · 줄 노트 · 하트 달력",
    set: { "theme.palette": "pinkpaper", "theme.scriptFont": "greatvibes", "theme.displayFont": "cormorant", "theme.bodyFont": "gowun", "theme.handFont": "gaegu", "hero.preset": "invite",
      "design.intro": "envelope", "design.heading": "pill", "design.greeting": "letter", "design.parents": "columns", "gallery.layout": "featured", "design.calendar": "strip", "design.paper": true, "design.accounts": "accordion", "effects.particles": "snow", "frame.style": "auto",
      "order": ["summary", "greeting", "calendar", "gallery", "rsvp", "location", "accounts", "guestbook", "share"] } },
  playlist: { label: "플레이리스트", desc: "LP 인트로 · 리본 · 음악 플레이어",
    set: { "theme.palette": "terracotta", "theme.scriptFont": "alexbrush", "theme.displayFont": "playfair", "theme.bodyFont": "nanum", "theme.handFont": "nanumpen", "hero.preset": "record",
      "design.intro": "record", "design.heading": "ribbon", "design.greeting": "track", "design.parents": "card", "gallery.layout": "player", "design.calendar": "month", "design.paper": false, "design.accounts": "open", "effects.particles": "none", "frame.style": "auto",
      "order": ["summary", "greeting", "gallery", "calendar", "location", "rsvp", "guestbook", "accounts", "share"] } },
  book: { label: "고전 문학 전집", desc: "흰 표지 · 색 띠 · 굵은 제목",
    set: { "theme.palette": "book", "theme.scriptFont": "pinyon", "theme.displayFont": "cormorant", "theme.bodyFont": "notoserif", "hero.preset": "bookcover",
      "design.intro": "none", "design.heading": "bar", "design.greeting": "center", "design.parents": "columns", "gallery.layout": "covers", "design.calendar": "month", "design.paper": false, "design.accounts": "accordion", "effects.particles": "none", "frame.style": "book" } },
  lpbar: { label: "LP 바", desc: "어두운 앰버 조명 · 트랙리스트 · 뒷면 크레딧",
    set: { "theme.palette": "lpbar", "theme.scriptFont": "alexbrush", "theme.displayFont": "playfair", "theme.bodyFont": "nanum", "theme.handFont": "typewriter", "hero.preset": "record",
      "design.intro": "record", "design.heading": "classic", "design.greeting": "track", "design.parents": "card", "gallery.layout": "film", "design.calendar": "month", "design.paper": false, "design.accounts": "open", "effects.particles": "none", "frame.style": "record" } },
  magazine: { label: "웨딩 매거진", desc: "표지 · 차례 · 페이지 번호 · 편집자 편지",
    set: { "theme.palette": "magazine", "theme.scriptFont": "mrssaint", "theme.displayFont": "bodoni", "theme.bodyFont": "notoserif", "hero.preset": "magazine",
      "design.intro": "none", "design.heading": "classic", "design.greeting": "center", "design.parents": "columns", "gallery.layout": "mosaic", "design.calendar": "month", "design.paper": false, "design.accounts": "open", "effects.particles": "none", "frame.style": "magazine" } },
  toon: { label: "색종이 비행기 동화", desc: "스톱모션 만화 컷 · 색종이 비행기 → 숲속 결혼식",
    set: { "theme.palette": "toon", "theme.scriptFont": "pinyon", "theme.displayFont": "playfair", "theme.bodyFont": "nanum", "theme.handFont": "gaegu", "hero.preset": "paperplane",
      "design.intro": "none", "design.heading": "classic", "design.greeting": "center", "design.parents": "card", "gallery.layout": "grid", "design.calendar": "month", "design.paper": false, "design.accounts": "open", "effects.particles": "none", "frame.style": "toon", "sections.toon": true, "titles.greeting": { en: "Once upon a time", ko: "옛날 옛적에" }, "titles.gallery": { en: "Forest album", ko: "숲속 사진첩" }, "titles.calendar": { en: "The big day", ko: "약속의 날" }, "titles.location": { en: "Follow the map", ko: "숲으로 가는 길" }, "titles.accounts": { en: "Gift boxes", ko: "마음을 담은 선물상자" }, "titles.rsvp": { en: "Boarding request", ko: "탑승 신청" }, "titles.snap": { en: "Snapshots", ko: "숲속 스냅" }, "titles.share": { en: "Send it by wind", ko: "바람에 실어 보내기" }, 
      "order": ["summary", "greeting", "toon", "gallery", "calendar", "location", "accounts", "rsvp", "snap", "guestbook", "share"] } },
  mono: { label: "모노 에디토리얼", desc: "흑백 · 큰 영문 타이포",
    set: { "theme.palette": "mono", "theme.scriptFont": "mrssaint", "theme.displayFont": "bodoni", "theme.bodyFont": "notoserif", "hero.preset": "editorial",
      "design.intro": "none", "design.heading": "classic", "design.greeting": "center", "design.parents": "columns", "gallery.layout": "grid", "design.calendar": "month", "design.paper": false, "design.accounts": "open", "effects.particles": "none", "frame.style": "auto",
      "order": ["summary", "gallery", "greeting", "calendar", "location", "accounts", "rsvp", "share"] } }
};

// ---------- 유틸 ----------
export function isObj(v) { return v && typeof v === "object" && !Array.isArray(v); }

// 기본값 위에 저장값을 덮어씀 (배열은 통째로 교체)
export function merge(base, over) {
  if (!isObj(over)) return structuredClone(base);
  const out = structuredClone(base);
  for (const k of Object.keys(over)) {
    if (isObj(base[k]) && isObj(over[k])) out[k] = merge(base[k], over[k]);
    else if (over[k] !== undefined) out[k] = structuredClone(over[k]);
  }
  return out;
}

export function getPath(o, path) { return path.split(".").reduce((a, k) => (a == null ? a : a[k]), o); }
export function setPath(o, path, v) {
  const ks = path.split("."); let a = o;
  ks.slice(0, -1).forEach((k) => { if (!isObj(a[k]) && !Array.isArray(a[k])) a[k] = {}; a = a[k]; });
  a[ks[ks.length - 1]] = v;
}

// ---------- 색 계산 ----------
const hex2rgb = (h) => { h = String(h || "#000000").replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); const n = parseInt(h, 16) || 0; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgb2hex = (r) => "#" + r.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
// a 와 b 를 섞음 (t = b 의 비율)
export function mixColor(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); }
export function luminance(h) { const [r, g, b] = hex2rgb(h).map((v) => v / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
// 배경·글자·포인트 3색만으로 나머지 색을 자동 계산
export function deriveColors(bg, text, accent) {
  const dark = luminance(bg) < 0.35;
  return {
    surface: dark ? mixColor(bg, "#ffffff", 0.07) : mixColor(bg, "#ffffff", 0.6),
    muted: mixColor(text, bg, 0.5),
    line: dark ? mixColor(bg, "#ffffff", 0.14) : mixColor(bg, text, 0.13),
    page: dark ? mixColor(bg, "#000000", 0.5) : mixColor(bg, "#000000", 0.05),
    paper: mixColor(accent, bg, dark ? 0.7 : 0.78)
  };
}
// 현재 설정에서 실제로 쓰는 색 (직접 선택 포함)
export function resolvePalette(theme) {
  if (theme && theme.palette === "custom") {
    const c = Object.assign({}, DEFAULT_CONFIG.theme.custom, theme.custom || {});
    return Object.assign({ label: "직접 선택", dark: luminance(c.bg) < 0.35 }, c);
  }
  return PALETTES[theme && theme.palette] || PALETTES.ivory;
}

// ---------- 섹션 ----------
// 순서를 바꿀 수 있는 기본 섹션 (메인 화면은 맨 위, 마무리는 맨 아래 고정)
export const SECTION_LABELS = { program: "식순", summary: "날짜 요약", greeting: "인사말", gallery: "갤러리", calendar: "달력", location: "오시는 길", accounts: "마음 전하실 곳", rsvp: "참석 의사", snap: "스냅 공유", toon: "만화 컷", guestbook: "방명록", share: "공유 버튼" };
export const SECTION_IDS = Object.keys(SECTION_LABELS);
// 저장된 순서를 정리: 모르는 항목은 빼고, 빠진 섹션은 뒤에 붙임
export function fullOrder(c) {
  const known = new Set([...SECTION_IDS, ...((c.custom || []).map((s) => s && s.id).filter(Boolean))]);
  const out = [];
  for (const id of (c.order || [])) if (known.has(id) && !out.includes(id)) out.push(id);
  for (const id of known) if (!out.includes(id)) out.push(id);
  return out;
}

// 저장된 설정 읽기 (SDK 없이 REST로 빠르게)
export async function fetchSavedConfig() {
  const url = "https://firestore.googleapis.com/v1/projects/" + FIREBASE_CONFIG.projectId +
    "/databases/(default)/documents/site/config?key=" + FIREBASE_CONFIG.apiKey;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 5000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!r.ok) return null;
    const j = await r.json();
    const s = j && j.fields && j.fields.json && j.fields.json.stringValue;
    return s ? JSON.parse(s) : null;
  } finally { clearTimeout(t); }
}

// 선택한 글꼴만 불러오기
// ---------- 테마별 전체 구성 ----------
export const FRAME_STYLES = [["auto", "자동 (메인 디자인에 맞춤)"], ["none", "없음"], ["book", "책 (차례 · 장 번호 · 뒷표지)"], ["record", "LP 바 (트랙리스트 · 트랙 번호 · 뒷면 크레딧)"], ["magazine", "매거진 (차례 · 페이지 번호 · 편집자 편지)"], ["toon", "동화 만화책 (프롤로그 · 제N화 · 말풍선 · 끝)"]];
export function frameOf(c) {
  const s = (c.frame && c.frame.style) || "auto";
  if (s !== "auto") return s === "none" ? "" : s;
  return ({ bookcover: "book", record: "record", magazine: "magazine", editorial: "magazine", paperplane: "toon" })[c.hero && c.hero.preset] || "";
}


// ---------- 테마 팩 (내장 테마·가져온 테마 공통 형식) ----------
// { ilkwTheme: 1, id, label, desc, set: { "경로": 값 }, css: "추가 CSS", assets: { "images/themes/id/파일.svg": "내용 또는 data URI" } }
export const THEME_ROOTS = ["theme", "design", "hero", "gallery", "effects", "frame", "sections", "order", "titles", "toon", "calendar", "snap", "closing", "motion", "ink", "program"];
export const THEME_DENY = ["hero.image", "hero.images", "gallery.images", "snap.images"];
export function sanitizeCss(css) {
  let s = String(css || "").slice(0, 80000);
  s = s.replace(/<\/?style[^>]*>/gi, "").replace(/@import[^;]*;?/gi, "").replace(/expression\s*\(/gi, "x(").replace(/javascript:/gi, "").replace(/behavior\s*:/gi, "x:");
  s = s.replace(/url\(\s*(['"]?)([^)'"]*)\1\s*\)/gi, (m, q, u) => { u = u.trim(); return /^data:image\/(png|jpe?g|webp|gif|svg\+xml)/i.test(u) || (!/^[a-z][a-z0-9+.-]*:/i.test(u) && !u.includes("..")) ? m : "none"; });
  return s;
}
export function validateThemePack(obj) {
  const errors = [], warn = [];
  if (!isObj(obj)) return { ok: false, errors: ["JSON 객체가 아닙니다"], warn };
  if (obj.ilkwTheme !== 1) errors.push('"ilkwTheme": 1 이 없습니다 (테마 파일 형식이 아님)');
  const label = String(obj.label || "").trim(); if (!label) errors.push("label(테마 이름)이 없습니다");
  const id = String(obj.id || "").trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
  if (!id) errors.push("id(영문 소문자·숫자·-)가 없습니다");
  const set = {}; if (obj.set != null && !isObj(obj.set)) errors.push("set 은 { \"경로\": 값 } 형태여야 합니다");
  Object.entries(isObj(obj.set) ? obj.set : {}).forEach(([p, v]) => {
    const root = p.split(".")[0];
    if (!/^[A-Za-z0-9_.]+$/.test(p) || p.includes("__")) { warn.push("건너뜀: " + p + " (경로 형식)"); return; }
    if (!THEME_ROOTS.includes(root)) { warn.push("건너뜀: " + p + " (테마가 바꿀 수 없는 항목)"); return; }
    if (THEME_DENY.includes(p)) { warn.push("건너뜀: " + p + " (사진은 테마가 바꾸지 않음)"); return; }
    if (typeof v === "function" || v === undefined) return;
    set[p] = v;
  });
  const css = typeof obj.css === "string" ? obj.css : ""; if (css.length > 80000) errors.push("css 가 너무 깁니다 (80KB 이하)");
  const assets = {}; let n = 0;
  if (obj.assets != null) { if (!isObj(obj.assets)) errors.push("assets 는 { \"경로\": 내용 } 형태여야 합니다"); else Object.entries(obj.assets).forEach(([p, v]) => {
    if (!/^images\/themes\/[a-z0-9_-]+\/[A-Za-z0-9_.-]+\.(svg|png|jpe?g|webp|gif)$/i.test(p) || p.includes("..")) { warn.push("건너뜀: 이미지 경로 " + p + " (images/themes/<id>/파일명 만 가능)"); return; }
    if (typeof v !== "string" || v.length > 600000) { warn.push("건너뜀: " + p + " (내용이 없거나 너무 큼)"); return; }
    if (++n > 12) { warn.push("건너뜀: " + p + " (이미지는 12개까지)"); return; }
    assets[p] = v;
  }); }
  if (JSON.stringify(obj).length > 2500000) errors.push("파일이 너무 큽니다");
  return { ok: !errors.length, errors, warn, pack: { ilkwTheme: 1, id, label, desc: String(obj.desc || "").slice(0, 120), set, css: sanitizeCss(css), assets } };
}
// 테마 적용: 이전 테마의 구성(섹션 순서·제목·만화 컷)을 먼저 되돌리고 이 테마의 값을 덮어씀. 글·사진·계좌는 건드리지 않음.
export function applyThemePack(cfg, pack) {
  const g = cfg.titles && cfg.titles.guestbook;
  cfg.titles = g ? { guestbook: g } : {};
  cfg.order = [...DEFAULT_CONFIG.order];
  if (!cfg.sections) cfg.sections = {};
  cfg.sections.toon = false;
  if (cfg.ink) cfg.ink.on = false;
  // 순서(order)가 있는 테마는 그 목록에 없는 섹션을 끄고, 없는 테마는 기본 섹션을 모두 켬 (스냅·만화 컷은 따로 켤 때만)
  const ord = pack.set && Array.isArray(pack.set.order) ? pack.set.order : null;
  if (ord) SECTION_IDS.forEach((id) => { if (id === "closing" || id === "toon") return; cfg.sections[id] = ord.includes(id) ? (id === "snap" ? cfg.sections.snap !== false && !!cfg.sections.snap : true) : false; });
  else DEFAULT_CONFIG.order.forEach((id) => { if (id !== "snap" && id !== "toon" && id !== "program") cfg.sections[id] = true; });
  if (!cfg.frame) cfg.frame = {};
  cfg.frame.style = "auto";
  Object.entries(pack.set || {}).forEach(([p, v]) => setPath(cfg, p, JSON.parse(JSON.stringify(v))));
  cfg.themeCss = sanitizeCss(pack.css || "");
  cfg.activeTheme = pack.id || "";
}
// 테마 카드에 보여줄 구성 요약
export function themeCompose(t) {
  const s = t.set || {}, order = (s.order || DEFAULT_CONFIG.order).filter((id) => id !== "toon" || s["sections.toon"]);
  const fr = s["frame.style"] || "auto", fl = (FRAME_STYLES.find((x) => x[0] === fr) || [])[1] || "";
  return { n: order.length, preset: PRESETS[s["hero.preset"]] || "", frame: fr === "auto" || fr === "none" ? "" : String(fl).split(" (")[0], intro: s["design.intro"] && s["design.intro"] !== "none" ? s["design.intro"] : "" };
}

// ---------- 글자별 글꼴·크기 ----------
export const TEXT_ROLES = [
  ["heroTitle", "메인 화면 · 큰 제목", "hero"], ["heroNames", "메인 화면 · 이름·장식 글자", "hero"], ["heroSub", "메인 화면 · 작은 문구", "hero"], ["heroDate", "메인 화면 · 날짜·장소", "hero"],
  ["secEn", "섹션 제목 · 영문 라벨", "head"], ["secKo", "섹션 제목 · 한글 제목", "head"], ["body", "본문 (인사말·안내 글)", "body"]
];
// 메인 화면 디자인마다 각 글자가 어느 요소인지 ('' = 그 디자인에 없음)
export const HERO_TEXT = {
  script: { heroTitle: ".p-script .h-title", heroNames: ".p-script .h-top", heroSub: ".p-script .h-sub", heroDate: ".p-script .h-bottom" },
  editorial: { heroTitle: ".ed-title", heroNames: ".ed-names", heroSub: ".ed-kicker", heroDate: ".ed-top, .ed-side" },
  vertical: { heroTitle: ".v-big", heroNames: ".v-en, .v-small", heroSub: "", heroDate: ".v-foot" },
  arch: { heroTitle: ".a-names", heroNames: "", heroSub: ".a-sub", heroDate: ".a-date" },
  invite: { heroTitle: ".iv-title", heroNames: ".iv-cols", heroSub: ".iv-small, .iv-at", heroDate: ".iv-date" },
  record: { heroTitle: ".p-record .rt", heroNames: ".p-record .label", heroSub: ".p-record .rvn", heroDate: ".p-record .rd" },
  magazine: { heroTitle: ".m-mast", heroNames: ".m-big", heroSub: ".m-small, .m-issue", heroDate: ".m-foot" },
  paperplane: { heroTitle: ".pp-title", heroNames: ".pp-names", heroSub: ".pp-sub", heroDate: ".pp-date" },
  inkcover: { heroTitle: ".ik-names", heroNames: ".ik-names", heroSub: ".ik-date", heroDate: ".ik-date" },
  bookcover: { heroTitle: ".bk-title", heroNames: ".bk-meta, .bk-foot", heroSub: ".bk-sub", heroDate: ".bk-by" }
};
const OTHER_TEXT = { secEn: ".sec-en, .h-bar .bk-s", secKo: ".sec-ko, .h-bar .bk-t", body: "#app > section.sec" };
const FONT_GROUP_NAMES = { script: "필기체", display: "영문 세리프", body: "한글", hand: "손글씨" };
export const fontByKey = (k) => { const [g, n] = String(k || "").split(":"); return (FONTS[g] || {})[n] || null; };
export const FONT_CHOICES = [["", "디자인 기본 글꼴"], ...Object.entries(FONTS).flatMap(([g, list]) => Object.entries(list).map(([n, f]) => [g + ":" + n, `[${FONT_GROUP_NAMES[g]}] ${f.label}`]))];
// 설정 → CSS 규칙 문자열 (글꼴 바꾼 것 / 크기 바꾼 것만)
export function textStyleCss(c) {
  const T = c.textStyle || {}, sels = { ...(HERO_TEXT[c.hero && c.hero.preset] || HERO_TEXT.script), ...OTHER_TEXT };
  const base = { hero: "var(--ts-hero, 1)", head: "var(--ts-head, 1)", body: "var(--ts-body, 1)" };
  let css = "";
  TEXT_ROLES.forEach(([id, , kind]) => {
    const t = T[id] || {}, sel = sels[id]; if (!sel) return;
    const f = fontByKey(t.font), k = Math.max(50, Math.min(200, Number(t.size) || 100)) / 100;
    const list = sel.split(",").map((x) => x.trim());
    if (f) css += id === "body" ? `#app { --f-body: ${f.css}; font-family: ${f.css}; }\n` : `${list.map((x) => `${x}, ${x} *`).join(", ")} { font-family: ${f.css} !important; }\n`;
    if (k !== 1) css += `${sel} { --ts: calc(${base[kind]} * ${k}); }\n`;
  });
  return css;
}

export function fontHrefs(theme, extra) {
  const picks = [FONTS.script[theme.scriptFont], FONTS.display[theme.displayFont], FONTS.body[theme.bodyFont], FONTS.hand[theme.handFont], ...(extra || []).map(fontByKey)].filter(Boolean)
    .filter((f, i, a) => a.indexOf(f) === i);
  const g = picks.filter((f) => f.g).map((f) => "family=" + f.g);
  const hrefs = picks.filter((f) => f.href).map((f) => f.href);
  if (g.length) hrefs.unshift("https://fonts.googleapis.com/css2?" + g.join("&") + "&display=swap");
  return hrefs;
}
