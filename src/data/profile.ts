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
      en: "I am an M.S. student in the Department of Climate Technology Convergence at Kookmin University, working in the Global Climate Change, Innovative Monitoring & Modeling Lab (CLIM Lab) under Prof. Chul-Hee Lim. My research combines satellite remote sensing, graph neural networks and explainable AI to assess climate risk. It began with urban heat and climate justice in Seoul and now extends to compound wildfire and landslide hazards and the carbon balance of Korean forests.",
      ko: "국민대학교 일반대학원 기후기술융합학과 석사과정에 재학 중이며, 글로벌기후변화연구실(CLIM Lab, 지도교수 임철희)에서 연구하고 있다. 위성 원격탐사와 그래프 신경망, 설명가능 인공지능을 결합하여 기후 리스크를 평가한다. 서울시 폭염과 기후정의 연구에서 출발하여, 현재는 산불·산사태 복합재해와 산림 탄소로 연구 범위를 넓히고 있다.",
    },
    {
      en: "I was selected as a Forest Pioneer Research Fellow of the Chung In-wook Academic Scholarship Foundation in 2026, and I am the first author of a 2026 article in Urban Climate.",
      ko: "2026년 정인욱학술장학재단 제5기 산림 Pioneer 육성 장학생으로 선발되었으며, 2026년 Urban Climate에 제1저자 논문을 게재하였다.",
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

/** Last content update, shown in the footer. */
export const LAST_UPDATED = { en: "December 2026", ko: "2026년 12월" };

// ── News ──────────────────────────────────────────────────────────────────
export const news: { date: string; text: Bilingual }[] = [
  { date: "2026.12", text: { en: "Presented five posters at AGU26 in San Francisco: one as first author on the CRAFT forest model (GC41K-0414) and four as co-author.", ko: "AGU26(미국 샌프란시스코)에서 포스터 5편 발표. CRAFT 산림 모형 1저자 발표(GC41K-0414) 1편, 공동저자 발표 4편." } },
  { date: "2026.12", text: { en: "Gave an oral and a poster presentation as first author at the KSCC International Conference 2026, ICC Jeju.", ko: "KSCC International Conference 2026(제주 ICC)에서 1저자 구두 발표와 포스터 발표." } },
  { date: "2026.11", text: { en: "Filed a Korean patent application on an AI method for climate risk assessment (No. 10-2026-0226049) as co-inventor.", ko: "기후 리스크 평가 인공지능 방법에 관한 특허 출원(제10-2026-0226049호, 공동 발명자)." } },
  { date: "2026.11", text: { en: "Presented research on science-based forest restoration at a Korea Pavilion side event of UNFCCC COP31 in Antalya, Türkiye.", ko: "UNFCCC COP31(튀르키예 안탈리아) 한국홍보관 부대행사에서 과학 기반 산림 복원 연구 발표." } },
  { date: "2026.08", text: { en: "Selected as a Forest Pioneer Research Fellow (5th cohort), one of five graduate researchers nationwide.", ko: "제5기 산림 Pioneer 육성 장학생 선발(전국 석·박사 연구자 5명)." } },
  { date: "2026.08", text: { en: "Gave my first international oral presentation, on the CRAFT forest model, at SFEM 2026 in Daegu.", ko: "SFEM 2026(대구)에서 CRAFT 산림 모형 국제학회 구두 발표." } },
  { date: "2026.08", text: { en: "Co-authored a poster on forest-road network prioritization at the Korean Society of Forest Science summer conference, Yeosu.", ko: "한국산림과학회 하계총회(여수)에서 임도망 개설 우선순위 평가 포스터 공동 발표." } },
  { date: "2026.07", text: { en: "Received the Grand Prize at the 1st Forest Science AI Competition for MOFOM.", ko: "제1회 산림과학 AI활용 경진대회 대상 수상(MOFOM)." } },
  { date: "2026.07", text: { en: "Received Excellence Awards at the 2026 Forest Public Data and AI Startup Competition and the 2026 AX Idea Competition.", ko: "2026 산림 공공데이터·AI 활용 창업경진대회, 2026 AX 아이디어 경진대회 우수상 수상." } },
  { date: "2026.06", text: { en: "First-author article published in Urban Climate.", ko: "Urban Climate 제1저자 논문 게재." } },
  { date: "2026.02", text: { en: "Began the M.S. programme in Climate Technology Convergence at Kookmin University.", ko: "국민대학교 기후기술융합학과 석사과정 입학." } },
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
      { en: "Developing CRAFT, an integrated forest assessment model that computes growth, carbon, habitat suitability and wildfire and landslide risk on a 1 km national grid in an annual loop and projects them to 2100 under SSP pathways.", ko: "산림 생장·탄소·서식지 적합도와 산불·산사태 위험을 1 km 전국 격자에서 연 단위로 통합 계산하고 SSP 경로별로 2100년까지 전망하는 산림 통합평가모형(CRAFT)을 개발하고 있다." },
      { en: "Principal investigator of a bioclimatic research specialist project (National Institute of Biological Resources, 2026) on how the drivers of urban climate risk change with spatial scale.", ko: "생물기후 연구 전문인력 양성 과제(국립생물자원관, 2026)의 연구책임자로서 도시 기후리스크 요인이 공간 규모에 따라 달라지는 기작을 연구하고 있다." },
      { en: "Contributes to national R&D projects on forest-road design, landslide management, ecosystem restoration, compound-hazard climate risk and the financial impact of corporate climate risk.", ko: "임도 노선 설계, 산사태 관리, 생태계 복원, 복합재해 기후리스크, 기업 기후리스크의 재무 영향 등 국가 연구과제에 참여하고 있다." },
    ],
  },
  {
    period: "2025.02 – 2026.02",
    title: { en: "Undergraduate Researcher", ko: "학부연구생" },
    org: { en: "CLIM Lab, Kookmin University", ko: "국민대학교 글로벌기후변화연구실" },
    bullets: [
      { en: "Developed an explainable graph-attention model that implements the IPCC AR6 risk framework to assess urban heat risk in Seoul; the work was published as a first-author article in Urban Climate.", ko: "IPCC AR6 리스크 체계를 구현한 설명가능 그래프 어텐션 모형을 개발하여 서울시 폭염 리스크를 평가하였으며, 그 결과를 Urban Climate에 제1저자 논문으로 게재하였다." },
      { en: "Took part in national projects including access- and evacuation-route analysis for wildfire suppression (Korea Forest Service) and the integrated forest assessment model (Ministry of Science and ICT).", ko: "대형산불 진화 자원의 진입로·대피로 분석(산림청)과 산림 통합평가모형 개발(과학기술정보통신부) 등 국가 연구과제에 참여하였다." },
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
    note: { en: "Led the society\u2019s Seongbuk-gu community-building project, selected through an open call.", ko: "성북구 마을만들기 공모사업에 선정되어 사업을 수행하였다." },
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
    note: { en: "Led the Plastic School Attack programme and completed the Climate Change Young Leadership Academy (11th cohort).", ko: "플라스틱 스쿨어택 프로그램을 이끌었으며, 기후변화 영리더십 아카데미 11기를 수료하였다." },
  },
  {
    period: "2024.02 – 2024.12",
    title: { en: "'Green Narae' youth environmental-education club", ko: "청소년환경교육동아리 「그린나래」" },
    org: { en: "Mullae Youth Center", ko: "시립문래청소년센터" },
    note: { en: "Developed environmental-education materials for youth with developmental disabilities and taught the classes.", ko: "발달장애 청소년을 위한 환경교육 교재를 개발하고 교육을 진행하였다." },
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
