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
  theme: { palette: "ivory", scriptFont: "pinyon", displayFont: "cormorant", bodyFont: "gowun" },
  hero: {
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
    message:
      "서로 다른 길을 걸어온 두 사람이\n이제 같은 곳을 바라보며\n한 길을 함께 걸어가려 합니다.\n\n저희의 새로운 시작을\n가까이에서 축복해 주시면\n더없는 기쁨으로 간직하겠습니다."
  },
  gallery: {
    title: "GALLERY",
    layout: "slider",
    images: ["images/gallery1.jpg", "images/gallery2.jpg", "images/gallery3.jpg"]
  },
  calendar: { countdown: true },
  location: {
    mapQuery: "",
    embedMap: true,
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
  sections: { greeting: true, gallery: true, calendar: true, location: true, accounts: true, rsvp: true, guestbook: true, share: true },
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
    notoserif: { label: "Noto Serif KR (모던 명조)", css: "'Noto Serif KR', serif", g: "Noto+Serif+KR:wght@300;400;600" },
    pretendard: { label: "Pretendard (깔끔한 고딕)", css: "'Pretendard Variable', Pretendard, sans-serif", href: "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" },
    gowundodum: { label: "고운돋움 (둥근 고딕)", css: "'Gowun Dodum', sans-serif", g: "Gowun+Dodum" }
  }
};

// ---------- 색 테마 ----------
export const PALETTES = {
  ivory: { label: "아이보리", dark: false, bg: "#f6f2eb", surface: "#fffdf9", text: "#3b342e", muted: "#8c8279", accent: "#a8865f", line: "#e6ddd1", page: "#ebe5db" },
  blush: { label: "블러쉬", dark: false, bg: "#fbf3f1", surface: "#fffafa", text: "#4a3a3a", muted: "#9a8582", accent: "#c4877f", line: "#efdeda", page: "#f1e4e1" },
  sage: { label: "세이지", dark: false, bg: "#f0f2ec", surface: "#fbfcf9", text: "#2f3a32", muted: "#7f8a80", accent: "#7a9178", line: "#dde3d8", page: "#e2e7dd" },
  noir: { label: "누아르", dark: true, bg: "#0f0e0d", surface: "#191715", text: "#eee8df", muted: "#9b9388", accent: "#d6b892", line: "#2d2a26", page: "#000000" },
  midnight: { label: "미드나잇", dark: true, bg: "#121726", surface: "#1a2033", text: "#e9e6de", muted: "#9aa0b0", accent: "#c9a96b", line: "#2a3147", page: "#0a0d16" }
};

export const PRESETS = {
  script: "사진 위 필기체",
  editorial: "에디토리얼",
  vertical: "한글 세로 명조",
  arch: "아치 프레임",
  magazine: "매거진 표지"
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
export function fontHrefs(theme) {
  const picks = [FONTS.script[theme.scriptFont], FONTS.display[theme.displayFont], FONTS.body[theme.bodyFont]].filter(Boolean);
  const g = picks.filter((f) => f.g).map((f) => "family=" + f.g);
  const hrefs = picks.filter((f) => f.href).map((f) => f.href);
  if (g.length) hrefs.unshift("https://fonts.googleapis.com/css2?" + g.join("&") + "&display=swap");
  return hrefs;
}
