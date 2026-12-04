export interface Certificate {
  id: string;
  name: string;
  nameEn: string;
  issuer: string;
  issuerEn: string;
  date: string;
  type: "national-tech" | "national-approved" | "license" | "international";
  category: "data" | "environment" | "forest" | "it" | "history" | "drone";
}

export const certificates: Certificate[] = [
  {
    id: "fao-ghg",
    name: "온실가스 인벤토리 작성 과정 (ETF 기반)",
    nameEn: "Preparing a GHG Inventory under the Enhanced Transparency Framework",
    issuer: "FAO eLearning Academy",
    issuerEn: "FAO eLearning Academy",
    date: "2026.04",
    type: "international",
    category: "environment",
  },
  {
    id: "greenhouse-gas",
    name: "온실가스관리기사",
    nameEn: "Engineer, Greenhouse Gas Management",
    issuer: "기후에너지환경부 (한국산업인력공단)",
    issuerEn: "Human Resources Development Service of Korea",
    date: "2025.12",
    type: "national-tech",
    category: "environment",
  },
  {
    id: "bigdata-engineer",
    name: "빅데이터분석기사",
    nameEn: "Engineer, Big Data Analysis",
    issuer: "과학기술정보통신부 (한국데이터산업진흥원)",
    issuerEn: "Korea Data Agency (K-DATA)",
    date: "2025.12",
    type: "national-tech",
    category: "data",
  },
  {
    id: "forest-industry",
    name: "산림산업기사",
    nameEn: "Industrial Engineer, Forest",
    issuer: "산림청 (한국산업인력공단)",
    issuerEn: "Human Resources Development Service of Korea",
    date: "2025.09",
    type: "national-tech",
    category: "forest",
  },
  {
    id: "adsp",
    name: "데이터 분석 준전문가 (ADsP)",
    nameEn: "ADsP (Advanced Data Analytics Semi-Professional)",
    issuer: "한국데이터산업진흥원",
    issuerEn: "Korea Data Agency (K-DATA)",
    date: "2025.03",
    type: "national-approved",
    category: "data",
  },
  {
    id: "computer-level1",
    name: "컴퓨터활용능력 1급",
    nameEn: "Computer Specialist in Spreadsheet & Database, Level 1",
    issuer: "대한상공회의소",
    issuerEn: "Korea Chamber of Commerce & Industry",
    date: "2024.09",
    type: "national-tech",
    category: "it",
  },
  {
    id: "korean-history",
    name: "한국사능력검정시험 1급",
    nameEn: "Korean History Proficiency Test, Level 1",
    issuer: "국사편찬위원회",
    issuerEn: "National Institute of Korean History",
    date: "2023.12",
    type: "national-approved",
    category: "history",
  },
  {
    id: "drone",
    name: "초경량비행장치(드론) 조종자 4종",
    nameEn: "Ultra-light Vehicle (Drone) Pilot, Class 4",
    issuer: "한국교통안전공단",
    issuerEn: "Korea Transportation Safety Authority",
    date: "2022.12",
    type: "license",
    category: "drone",
  },
];

// ── Activity & completion certificates ───────────────────────────────────

export type ActivityType = "completion" | "award-cert" | "participation";
export type ActivityCategory = "climate" | "volunteer" | "community" | "education";

export interface ActivityCert {
  id: string;
  name: string;
  nameEn: string;
  date: string;          // Issuance / end date
  period?: string;       // Activity period if different from date
  issuer: string;
  issuerEn: string;
  type: ActivityType;
  category: ActivityCategory;
}

export const activityCerts: ActivityCert[] = [
  {
    id: "usavers-award",
    name: "U-SAVERS 우수상",
    nameEn: "U-SAVERS Outstanding Activist Award",
    date: "2024.11.29",
    issuer: "재단법인 기후변화센터",
    issuerEn: "Climate Change Center",
    type: "award-cert",
    category: "climate",
  },
  {
    id: "usavers-completion",
    name: "U-SAVERS 수료증",
    nameEn: "U-SAVERS Certificate of Completion",
    date: "2024.11.29",
    period: "2024.3.8 ~ 11.29",
    issuer: "재단법인 기후변화센터",
    issuerEn: "Climate Change Center",
    type: "completion",
    category: "climate",
  },
  {
    id: "climate-leadership",
    name: "기후변화 영리더십 아카데미 11기",
    nameEn: "Climate Change Young Leadership Academy, Cohort 11",
    date: "2024.06.04",
    issuer: "재단법인 기후변화센터",
    issuerEn: "Climate Change Center",
    type: "completion",
    category: "climate",
  },
  {
    id: "greennare",
    name: "그린나래 환경교육 수료증",
    nameEn: "Green Narae Environmental Education Certificate",
    date: "2024.12.31",
    period: "2024.2.3 ~ 12.31",
    issuer: "시립문래청소년센터",
    issuerEn: "Mullae Youth Center",
    type: "completion",
    category: "volunteer",
  },
  {
    id: "seoul-volunteer",
    name: "2025 서울동행기획 청년 기획봉사단 인증서",
    nameEn: "Seoul Youth Volunteer Planning Corps Certificate",
    date: "2025.09.12",
    period: "2025.5.9 ~ 9.12",
    issuer: "서울특별시자원봉사센터",
    issuerEn: "Seoul Volunteer Center",
    type: "award-cert",
    category: "volunteer",
  },
  {
    id: "seongbuk-community",
    name: "성북구 마을만들기 참여증",
    nameEn: "Seongbuk Community Building Participation Certificate",
    date: "2025.11.11",
    issuer: "성북구청",
    issuerEn: "Seongbuk-gu Office",
    type: "participation",
    category: "community",
  },
  {
    id: "forest-bigdata",
    name: "산림 빅데이터 분석 및 활용 교육",
    nameEn: "Forest Big Data Analysis & Application Training",
    date: "2024.02.22",
    period: "2024.02.19 ~ 22",
    issuer: "산림청 · 한국임업진흥원",
    issuerEn: "Korea Forest Service · Korea Forestry Promotion Institute",
    type: "completion",
    category: "education",
  },
];

export interface Award {
  id: string;
  date: string;
  /** Award name, e.g. "대상(AI서비스창출상)". */
  rank: string;
  rankEn: string;
  competition: string;
  competitionEn: string;
  organizer: string;
  organizerEn: string;
  /** The awarded work. Prize money is deliberately not recorded (owner, 2026.12). */
  work?: string;
  workEn?: string;
}

export const awards: Award[] = [
  {
    id: "forest-ai-competition",
    date: "2026.07",
    rank: "대상(AI서비스창출상)",
    rankEn: "Grand Prize (AI Service Creation Award)",
    competition: "제1회 산림과학 AI활용 경진대회, 현안해결·서비스 창출 부문",
    competitionEn: "1st Forest Science AI Competition, Problem-solving and Service Creation Track",
    organizer: "국립산림과학원",
    organizerEn: "National Institute of Forest Science",
    work: "다목적 산림경영 의사결정 지원 AI(MOFOM) 개발, 팀장",
    workEn: "MOFOM, a multi-objective forest management decision-support AI (team lead)",
  },
  {
    id: "forest-startup-competition",
    date: "2026.07",
    rank: "우수상(한국등산·트레킹지원센터 이사장상)",
    rankEn: "Excellence Award (Korea Hiking and Trekking Support Center Chairman's Award)",
    competition: "2026 산림 공공데이터·AI 활용 창업경진대회, 제품·서비스 개발 부문",
    competitionEn: "2026 Forest Public Data and AI Startup Competition, Product and Service Development Track",
    organizer: "산림청",
    organizerEn: "Korea Forest Service",
    work: "청년 임업인 산촌 정착 의사결정 지원 시스템 「숲 스타터」 개발, 팀장",
    workEn: "Soop Starter, a decision-support system for young foresters settling in mountain villages (team lead)",
  },
  {
    id: "ax-idea-competition",
    date: "2026.07",
    rank: "우수상",
    rankEn: "Excellence Award",
    competition: "2026 AX 아이디어 경진대회(한전KDN·한국남동발전 주관)",
    competitionEn: "2026 AX Idea Competition (hosted by KEPCO KDN and Korea South-East Power)",
    organizer: "기후에너지환경부",
    organizerEn: "Ministry of Climate, Energy and Environment",
    work: "위성 관측 기반 기업 온실가스 공시 검증 체계",
    workEn: "A satellite-based verification framework for corporate greenhouse-gas disclosures",
  },
  {
    id: "climate-poster-best",
    date: "2025.12",
    rank: "최우수포스터논문상",
    rankEn: "Best Poster Paper Award",
    competition: "한국기후변화학회 2025년 상반기 학술대회",
    competitionEn: "KSCCR 2025 Spring Conference",
    organizer: "한국기후변화학회",
    organizerEn: "Korean Society of Climate Change Research",
    work: "시공간 그래프 신경망(GCN)을 활용한 서울시의 도시열섬 리스크 평가, 제1저자",
    workEn: "Urban heat island risk assessment of Seoul using spatiotemporal graph convolutional networks (first author)",
  },
  {
    id: "climate-grad-award",
    date: "2025.12",
    rank: "입상",
    rankEn: "Prize Winner",
    competition: "한국기후변화학회 2025년 하반기 학술대회 우수대학원생지원프로그램",
    competitionEn: "KSCCR 2025 Fall Conference, Outstanding Graduate Student Program",
    organizer: "한국기후변화학회",
    organizerEn: "Korean Society of Climate Change Research",
    work: "기후정의를 위한 설명가능 인공지능(XAI): GAT와 AR6 프레임워크 기반 서울시 시공간 열 리스크 평가, 제1저자",
    workEn: "Explainable AI for climate justice: GAT- and AR6 framework-based spatiotemporal heat risk assessment of Seoul (first author)",
  },
  {
    id: "climate-biz-idea",
    date: "2025.12",
    rank: "장려상",
    rankEn: "Encouragement Award",
    competition: "2025학년도 국민대학교 기후변화대응 비즈니스 아이디어 공모전",
    competitionEn: "2025 Kookmin University Climate Change Response Business Idea Contest",
    organizer: "인문사회융합인재양성사업 환경컨소시엄사업단",
    organizerEn: "HUSS Environmental Consortium",
    work: "기후적응 플랫폼 기반 금융상품 PCAR",
    workEn: "PCAR, a financial product built on a climate-adaptation platform",
  },
  {
    id: "kookmin-convergence",
    date: "2025.12",
    rank: "우수상",
    rankEn: "Excellence Award",
    competition: "2025학년도 연계·융합전공 이수 수기 공모전",
    competitionEn: "2025 Kookmin University Interdisciplinary Major Essay Contest",
    organizer: "국민대학교 미래융합대학",
    organizerEn: "College of Future Convergence, Kookmin University",
    work: "수기 「기후빅데이터를 배우고」",
    workEn: "Essay, \u201cLearning Climate Big Data\u201d",
  },
  {
    id: "env-data-competition",
    date: "2025.11",
    rank: "우수상(국립공원공단이사장상)",
    rankEn: "Excellence Award (Korea National Park Service Chairman's Award)",
    competition: "2025 환경데이터 활용 및 분석 공모전, 직접분석 부문",
    competitionEn: "2025 Environmental Data Utilization and Analysis Contest, Direct Analysis Track",
    organizer: "환경부·한국환경공단",
    organizerEn: "Ministry of Environment and Korea Environment Corporation",
    work: "기후 시나리오를 활용한 GAT-LSTM 기반 기후 취약성 예측: 서울시 행정동을 대상으로",
    workEn: "Climate vulnerability prediction with GAT-LSTM under climate scenarios for Seoul's administrative dongs",
  },
  {
    id: "climate-oral-best",
    date: "2025.06",
    rank: "최우수발표논문상",
    rankEn: "Best Presentation Paper Award",
    competition: "한국기후변화학회 2025년 상반기 학술대회",
    competitionEn: "KSCCR 2025 Spring Conference",
    organizer: "한국기후변화학회",
    organizerEn: "Korean Society of Climate Change Research",
    work: "기후불평등·홍수리스크 완화를 위한 적응의 비용 및 효과 평가: 서울시 자치구를 대상으로, 제2저자",
    workEn: "Cost and effectiveness of adaptation for mitigating climate inequality and flood risk in Seoul's districts (second author)",
  },
  {
    id: "usavers-award",
    date: "2024.11",
    rank: "우수상",
    rankEn: "Outstanding Activist Award",
    competition: "U-SAVERS 대학생 기후활동가 4기",
    competitionEn: "U-SAVERS University Climate Activists, 4th cohort",
    organizer: "재단법인 기후변화센터",
    organizerEn: "Climate Change Center",
  },
];

// ── Research fellowships & scholarships ──────────────────────────────────
// The Forest Pioneer fellowship is a competitive, multi-year research
// fellowship (five graduate researchers nationwide), kept apart from the
// university scholarships. Stipend amounts are deliberately not shown.

export interface Scholarship {
  id: string;
  title: string;
  titleEn: string;
  organizer: string;
  organizerEn: string;
  period: string;
  note?: string;
  noteEn?: string;
  link?: string;
}

export const scholarships: Scholarship[] = [
  {
    id: "forest-pioneer-5th",
    title: "제5기 산림 Pioneer 육성 장학생",
    titleEn: "Forest Pioneer Research Fellow, 5th cohort",
    organizer: "정인욱학술장학재단",
    organizerEn: "Chung In-wook Academic Scholarship Foundation",
    period: "2026 – 2028",
    note:
      "산림·임업 현장에 적용 가능한 실질기술을 연구하는 석·박사 연구자를 지원하는 연구장학으로, 한국산림과학회의 서류·면접 심사를 거쳐 전국에서 5명을 선발하였다.",
    noteEn:
      "A research fellowship for graduate researchers developing technologies for direct use in forestry; five fellows are selected nationwide through document and interview review by the Korean Society of Forest Science.",
    link: "https://chunginwookfoundation.org/",
  },
  {
    id: "seonggok",
    title: "성곡장학금",
    titleEn: "Seonggok Scholarship",
    organizer: "국민대학교 대학원",
    organizerEn: "Kookmin University Graduate School",
    period: "2025 – 2027",
  },
  {
    id: "top-student",
    title: "수석장학금",
    titleEn: "Top Student Scholarship",
    organizer: "국민대학교",
    organizerEn: "Kookmin University",
    period: "2024 – 2025",
  },
];
