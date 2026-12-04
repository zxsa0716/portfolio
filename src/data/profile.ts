// ── Profile: the CV's front matter, education, positions, news, service ──
// Kept in step with cv/build_cv.py so the site and the PDF CV say the same thing.

export interface Bilingual {
  en: string;
  ko: string;
}

export const profile = {
  name: { en: "Heedo Choi", ko: "최희도" },
  position: {
    en: "M.S. Student, Department of Climate Technology Convergence, Kookmin University",
    ko: "국민대학교 일반대학원 기후기술융합학과 기후환경학전공 석사과정",
  },
  lab: {
    en: "Global Climate Change, Innovative Monitoring & Modeling Lab (CLIM Lab) · Advisor: Prof. Chul-Hee Lim",
    ko: "글로벌기후변화연구실(CLIM Lab) · 지도교수 임철희",
  },
  bio: [
    {
      en: "I am an M.S. student in the Department of Climate Technology Convergence at Kookmin University, working in the CLIM Lab with Prof. Chul-Hee Lim. My research combines satellite remote sensing, graph neural networks and explainable AI to assess climate risk — from urban heat and climate justice in Seoul to compound wildfire–landslide hazards and the carbon of Korean forests.",
      ko: "국민대학교 기후기술융합학과 석사과정생으로, 글로벌기후변화연구실(CLIM Lab, 지도교수 임철희)에서 연구하고 있습니다. 위성 원격탐사와 그래프 신경망, 설명가능 인공지능을 결합해 기후 리스크를 평가합니다. 서울의 폭염과 기후정의에서 출발해, 지금은 산불–산사태 복합재해와 산림 탄소로 연구 범위를 넓히고 있습니다.",
    },
    {
      en: "I am a 2026 Forest Pioneer Research Fellow of the Chung In-wook Academic Scholarship Foundation, and the first author of a 2026 article in Urban Climate.",
      ko: "2026년 정인욱학술장학재단 산림 Pioneer 장학생(제5기)이며, 2026년 Urban Climate에 제1저자 논문을 게재했습니다.",
    },
  ] as Bilingual[],
  interests: [
    { en: "Integrated risk of compound and cascading forest hazards (wildfire, landslide)", ko: "산림 복합·연쇄재해(산불·산사태) 통합 리스크 평가" },
    { en: "Climate risk under the IPCC AR6 framework and climate justice", ko: "IPCC AR6 리스크 프레임워크 기반 기후 리스크와 기후정의" },
    { en: "Graph neural networks and explainable AI for spatiotemporal risk", ko: "그래프 신경망·설명가능 AI 기반 시공간 리스크 모델링" },
    { en: "Satellite remote sensing of forest carbon, growth and habitat", ko: "위성 원격탐사 기반 산림 탄소·생장·서식지 모니터링" },
  ] as Bilingual[],
};

/** Portrait for the front matter (EXIF-free, 480 px wide). */
export const PHOTO = "/profile.jpg";

export const CV_FILES = {
  en: "/Heedo_Choi_CV_EN.pdf",
  ko: "/최희도_CV_국문.pdf",
} as const;

/** Last content update — shown in the footer. */
export const LAST_UPDATED = { en: "November 2026", ko: "2026년 11월" };

// ── News ──────────────────────────────────────────────────────────────────
export const news: { date: string; text: Bilingual }[] = [
  { date: "2026.12", text: { en: "Five posters at AGU26, San Francisco — my own on the CRAFT forest model (GC41K-0414) and four with lab colleagues.", ko: "AGU26(샌프란시스코) 포스터 5편 — CRAFT 산림 모형 1저자 발표(GC41K-0414)와 공동저자 4편." } },
  { date: "2026.12", text: { en: "Oral and poster presentations (first author) at the KSCC International Conference 2026, ICC Jeju.", ko: "KSCC International Conference 2026(제주 ICC)에서 1저자 구두·포스터 발표." } },
  { date: "2026.11", text: { en: "Presented forest-restoration research at a Korea Pavilion side event at UNFCCC COP31, Antalya.", ko: "UNFCCC COP31(튀르키예 안탈리아) 한국홍보관 부대행사에서 산림 복원 연구 발표." } },
  { date: "2026.08", text: { en: "Selected as a Forest Pioneer Research Fellow (5th cohort), one of five graduate researchers nationwide.", ko: "제5기 산림 Pioneer 육성 장학생 선발 (전국 석·박사 연구자 5명)." } },
  { date: "2026.08", text: { en: "Gave my first international talk, on the CRAFT forest model, at SFEM 2026 in Daegu.", ko: "SFEM 2026(대구) 국제학회에서 CRAFT 산림 모형 구두 발표." } },
  { date: "2026.08", text: { en: "Poster on forest-road network prioritization at the Korean Society of Forest Science, Yeosu.", ko: "한국산림과학회 하계총회(여수)에서 임도망 우선순위 평가 포스터 발표." } },
  { date: "2026.07", text: { en: "Grand Prize at the 1st Forest Science AI Competition (NIFoS) for MOFOM.", ko: "제1회 산림과학 AI활용 경진대회 대상 (MOFOM)." } },
  { date: "2026.07", text: { en: "Excellence Awards at the KFS Forest Public-Data & AI Startup Competition and the MCEE AX Idea Competition.", ko: "산림청 산림 공공데이터·AI 창업경진대회, 기후에너지환경부 AX 아이디어 경진대회 우수상." } },
  { date: "2026.06", text: { en: "First-author article published in Urban Climate.", ko: "Urban Climate 제1저자 논문 게재." } },
  { date: "2026.02", text: { en: "Started the M.S. programme in Climate Technology Convergence at Kookmin University.", ko: "국민대학교 기후기술융합학과 석사과정 입학." } },
];

// ── Education ─────────────────────────────────────────────────────────────
export const education: {
  period: string;
  degree: Bilingual;
  school: Bilingual;
  details: Bilingual[];
}[] = [
  {
    period: "2026.02 – ",
    degree: { en: "M.S. in Climate and Environmental Science", ko: "석사과정 · 기후기술융합학과 기후환경학전공" },
    school: { en: "Kookmin University, Seoul", ko: "국민대학교 일반대학원" },
    details: [
      { en: "Department of Climate Technology Convergence; CLIM Lab, advisor Prof. Chul-Hee Lim", ko: "글로벌기후변화연구실(CLIM Lab), 지도교수 임철희" },
    ],
  },
  {
    period: "2021.03 – 2026.02",
    degree: { en: "B.S. in Forestry, Environment and Systems", ko: "학사 · 산림환경시스템학과" },
    school: { en: "Kookmin University, Seoul", ko: "국민대학교" },
    details: [
      { en: "Minor in Software Convergence; Interdisciplinary Major in Climate Big Data", ko: "부전공 소프트웨어융합학부 · 연계전공 기후빅데이터" },
      { en: "GPA 4.19/4.50 (major 4.30/4.50)", ko: "평점 4.19/4.5 (전공 4.3/4.5)" },
    ],
  },
];

// ── Research positions ────────────────────────────────────────────────────
export const positions: {
  period: string;
  title: Bilingual;
  org: Bilingual;
  bullets: Bilingual[];
}[] = [
  {
    period: "2026.02 – ",
    title: { en: "Graduate Researcher", ko: "석사과정 연구원" },
    org: { en: "CLIM Lab, Kookmin University", ko: "국민대학교 글로벌기후변화연구실" },
    bullets: [
      { en: "Developing CRAFT, a 1-km national-grid model that couples forest growth, carbon, habitat suitability and wildfire/landslide hazard in one annual loop, projected to 2100 under SSP pathways.", ko: "산림 생장·탄소·서식지·산불/산사태를 1km 전국 격자의 연간 루프로 통합하고 SSP 경로별로 2100년까지 전망하는 CRAFT 모형 개발." },
      { en: "Principal investigator of a bioclimatic research specialist training project (National Institute of Biological Resources, 2026).", ko: "생물기후 연구 전문인력 양성 과제 연구책임자 (국립생물자원관, 2026)." },
      { en: "Research assistant on national R&D in forest-road design, landslide management, ecosystem restoration and corporate climate risk.", ko: "임도 설계·산사태 관리·생태계 복원·기업 기후리스크 국가 R&D 과제 참여." },
    ],
  },
  {
    period: "2025.02 – 2026.02",
    title: { en: "Undergraduate Researcher", ko: "학부연구생" },
    org: { en: "CLIM Lab, Kookmin University", ko: "국민대학교 글로벌기후변화연구실" },
    bullets: [
      { en: "Built an explainable graph-attention framework implementing IPCC AR6 risk for Seoul's urban heat, published as a first-author article in Urban Climate.", ko: "IPCC AR6 리스크 체계를 구현한 설명가능 그래프 어텐션 모형으로 서울시 폭염 리스크 평가 — Urban Climate 제1저자 논문으로 게재." },
      { en: "Research assistant on national projects including wildfire-suppression route analysis (Korea Forest Service) and the integrated forest assessment model (Ministry of Science and ICT).", ko: "대형산불 진입로·대피로 분석(산림청), 산림 통합평가모형(과기정통부) 등 국가 과제 참여." },
    ],
  },
  {
    period: "2024.12 – 2025.01",
    title: { en: "Winter Research Intern", ko: "동계 학부인턴" },
    org: { en: "CLIM Lab, Kookmin University", ko: "국민대학교 글로벌기후변화연구실" },
    bullets: [],
  },
];

// ── Leadership & service ──────────────────────────────────────────────────
export const activities: { period: string; title: Bilingual; org: Bilingual; note?: Bilingual }[] = [
  {
    period: "2025.01 – 2025.12",
    title: { en: "President, 'Greenery' academic society", ko: "학술동아리 「그리너리」 회장" },
    org: { en: "Dept. of Forestry, Environment and Systems, Kookmin University", ko: "국민대학교 산림환경시스템학과" },
    note: { en: "Selected for and ran a Seongbuk-gu community-building project.", ko: "성북구 마을만들기 공모사업 선정·수행." },
  },
  {
    period: "2025.05 – 2025.09",
    title: { en: "Seoul Youth Volunteer Planning Corps (2nd cohort)", ko: "서울 청년 기획봉사단 2기 「서울동행기획」" },
    org: { en: "Seoul Volunteer Center", ko: "서울특별시자원봉사센터" },
  },
  {
    period: "2024.03 – 2024.11",
    title: { en: "U-SAVERS university climate activist", ko: "U-SAVERS 대학생 기후활동가" },
    org: { en: "Climate Change Center", ko: "재단법인 기후변화센터" },
    note: { en: "Plastic School Attack programme lead; Climate Change Young Leadership Academy (11th).", ko: "플라스틱 스쿨어택 리더, 기후변화 영리더십 아카데미 11기 수료." },
  },
  {
    period: "2024.02 – 2024.12",
    title: { en: "'Green Narae' youth environmental-education club", ko: "청소년환경교육동아리 「그린나래」" },
    org: { en: "Mullae Youth Center", ko: "시립문래청소년센터" },
    note: { en: "Developed and taught environmental lessons for youth with developmental disabilities.", ko: "발달장애 청소년 환경교육 교재 개발·교육." },
  },
];

export const volunteer = {
  totalHours: 180,
  rows: [
    { org: { en: "Mullae Youth Center", ko: "시립문래청소년센터" }, hours: 78 },
    { org: { en: "Gayang 7 Community Welfare Center", ko: "가양7종합사회복지관" }, hours: 64 },
    { org: { en: "Climate Change Center", ko: "재단법인 기후변화센터" }, hours: 23 },
    { org: { en: "Seoul Volunteer Center", ko: "서울특별시자원봉사센터" }, hours: 13 },
    { org: { en: "Hangang Banpo Center", ko: "한강사업본부 반포안내센터" }, hours: 2 },
  ],
};

export const military = {
  period: "2022.07 – 2024.01",
  text: {
    en: "Sergeant, CBRN Battalion, 75th Infantry Division, Republic of Korea Army; honorably discharged",
    ko: "육군 제75사단 화생방대대 병장 만기전역",
  },
};
