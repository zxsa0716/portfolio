// ── Publications and conference presentations ─────────────────────────────
// Set as a CV bibliography: APA author lists (the site owner in bold),
// numbered, newest first. Sourced from the published article, the
// presentation PDFs in /public/materials and the KSCCR award certificates.
// Kept in step with cv/build_cv.py.

// ── 표기 원칙 (Language policy for titles) ────────────────────────────────
// 영어로 발표·게재된 성과는 국문 모드에서도 원 제목(영문)을 그대로 쓴다.
//   → 국제학술지 논문, 국제학회 발표. 제목을 번역하면 다른 성과처럼 보이고
//     인용·검색이 불가능해지므로 학술 관행상 번역하지 않는다.
// 국내 학회에서 한국어로 발표한 성과는 국문 모드에서 원 제목(한글)을 쓰고,
//   영문 모드에서는 번역 제목을 쓰되 "(in Korean)"을 밝힌다.
// ──────────────────────────────────────────────────────────────────────────

/** How the site owner's name appears in each author list — rendered bold. */
export const ME = { ko: "최희도", en: "Choi, H." } as const;

export interface Article {
  id: string;
  title: string;
  authors: string[];          // APA, English — the paper is published in English
  correspondingIndex?: number;
  year: number;
  journal: string;
  volume?: string;
  articleNo?: string;
  indexing: string;           // e.g. "SCIE"
  indexingNote?: string;      // e.g. "IF 6.9"
  doi: string;
  /** Only fields verified from the published article. */
  bibtex: string;
}

export const articles: Article[] = [
  {
    id: "urban-climate-2026",
    title:
      "Climate justice through explainable graph neural networks: A spatiotemporal attention-based urban heat risk assessment under IPCC AR6 framework",
    authors: ["Choi, H.", "Park, J. S.", "Lim, C.-H."],
    correspondingIndex: 2,
    year: 2026,
    journal: "Urban Climate",
    volume: "67",
    articleNo: "102981",
    indexing: "SCIE",
    indexingNote: "IF 6.9",
    doi: "https://doi.org/10.1016/j.uclim.2026.102981",
    bibtex: `@article{choi2026climatejustice,
  author  = {Choi, Heedo and Park, Jee Soo and Lim, Chul-Hee},
  title   = {Climate justice through explainable graph neural networks: A
             spatiotemporal attention-based urban heat risk assessment under
             {IPCC} {AR6} framework},
  journal = {Urban Climate},
  volume  = {67},
  pages   = {102981},
  year    = {2026},
  doi     = {10.1016/j.uclim.2026.102981}
}`,
  },
];

// ── Patents ──────────────────────────────────────────────────────────────
// Bibliographic data only, from the filing receipt (출원번호통지서). The filing
// itself is not published: it carries inventors' personal data, and the
// application is not yet laid open. Inventors are listed in filing order.
export interface Patent {
  id: string;
  title: string;              // 발명의 국문명칭
  titleEn: string;            // 발명의 영문명칭, as filed (sentence case)
  inventors: string[];        // 국문
  inventorsEn: string[];      // APA-style initials, consistent with publications
  applicationNo: string;
  filed: string;              // YYYY.MM.DD
  country: string;
  countryEn: string;
  applicant: string;
  applicantEn: string;
  status: string;
  statusEn: string;
  summary: string;
  summaryEn: string;
}

export const patents: Patent[] = [
  {
    id: "kr-10-2026-0226049",
    title: "기후 리스크 평가 방법 및 시스템, 기후 리스크 평가를 위한 인공지능 모델의 학습 방법",
    titleEn:
      "Method and system for climate risk assessment, and method for training artificial intelligence models for climate risk assessment",
    inventors: ["임철희", "최희도", "박지수"],
    inventorsEn: ["Lim, C.-H.", "Choi, H.", "Park, J. S."],
    applicationNo: "10-2026-0226049",
    filed: "2026.11.12",
    country: "대한민국 특허 출원",
    countryEn: "Korean Patent Application",
    applicant: "국민대학교산학협력단",
    applicantEn: "Kookmin University Industry-Academic Cooperation Foundation",
    status: "출원(심사청구)",
    statusEn: "Pending (examination requested)",
    summary:
      "위해·노출·민감도·적응능력의 구성 성분별 시공간 그래프 어텐션 표현과 성분 간 상호작용 가중치를 이용하여 단위 지역별 기후 리스크 점수를 산출하는 방법과 그 학습 방법",
    summaryEn:
      "Computes area-level climate risk scores from spatiotemporal graph-attention representations of hazard, exposure, sensitivity and adaptive capacity combined through learned interaction weights, together with the method for training the model",
  },
];

export interface Presentation {
  id: string;
  title: string;              // original-language title
  titleEn: string;
  authors: string[];          // Korean author list (domestic) or APA (international)
  authorsEn: string[];
  date: string;               // YYYY.MM
  venue: string;
  venueEn: string;
  scope: "international" | "domestic" | "forum";   // forum = policy forum (e.g. UNFCCC COP side event)
  format: "oral" | "poster" | "talk";   // talk = side-event / invited presentation
  award?: string;
  awardEn?: string;
  paper?: string;             // /materials/… slides or poster
  code?: string;              // session / abstract code, e.g. AGU "GC41K-0414"
}

export const presentations: Presentation[] = [
  // ── AGU26 Annual Meeting, San Francisco, 7–11 Dec 2026 ─────────────────
  {
    id: "agu26-craft",
    title:
      "AI-driven structural integration of a process-based forest model: Towards climate-adaptive forest management",
    titleEn:
      "AI-driven structural integration of a process-based forest model: Towards climate-adaptive forest management",
    authors: ["Choi, H.", "Park, J. S.", "Ahn, H. K.", "Roh, Y.", "Lim, C.-H."],
    authorsEn: ["Choi, H.", "Park, J. S.", "Ahn, H. K.", "Roh, Y.", "Lim, C.-H."],
    date: "2026.12",
    venue: "AGU26 Annual Meeting, San Francisco, CA, USA",
    venueEn: "AGU26 Annual Meeting, San Francisco, CA, USA",
    scope: "international",
    format: "poster",
    code: "GC41K-0414",
    paper: "/materials/AGU26_포스터_최희도.pdf",
  },
  {
    id: "agu26-forest-road",
    title: "Roads to Resilience: An AI framework for prioritizing forest road network placement in South Korea",
    titleEn: "Roads to Resilience: An AI framework for prioritizing forest road network placement in South Korea",
    authors: ["Lee, H.-E.", "Choi, H.", "Lim, C.-H."],
    authorsEn: ["Lee, H.-E.", "Choi, H.", "Lim, C.-H."],
    date: "2026.12",
    venue: "AGU26 Annual Meeting, San Francisco, CA, USA",
    venueEn: "AGU26 Annual Meeting, San Francisco, CA, USA",
    scope: "international",
    format: "poster",
    paper: "/materials/AGU26_포스터_이하은.pdf",
  },
  {
    id: "agu26-sea-fire",
    title:
      "Did human-caused climate change hold back fire in mainland Southeast Asia? Same fire models, opposite answers",
    titleEn:
      "Did human-caused climate change hold back fire in mainland Southeast Asia? Same fire models, opposite answers",
    authors: ["Na, J.", "Choi, H.", "Lim, C.-H."],
    authorsEn: ["Na, J.", "Choi, H.", "Lim, C.-H."],
    date: "2026.12",
    venue: "AGU26 Annual Meeting, San Francisco, CA, USA",
    venueEn: "AGU26 Annual Meeting, San Francisco, CA, USA",
    scope: "international",
    format: "poster",
    code: "GC41K-0430",
    paper: "/materials/AGU26_포스터_나정우.pdf",
  },
  {
    id: "agu26-ar1",
    title:
      "Can lag-1 autocorrelation of Landsat vegetation indices define forest resilience trends? Evidence from National Forest Inventory plots in South Korea",
    titleEn:
      "Can lag-1 autocorrelation of Landsat vegetation indices define forest resilience trends? Evidence from National Forest Inventory plots in South Korea",
    authors: ["Kim, M.", "Choi, H.", "Lim, C.-H."],
    authorsEn: ["Kim, M.", "Choi, H.", "Lim, C.-H."],
    date: "2026.12",
    venue: "AGU26 Annual Meeting, San Francisco, CA, USA",
    venueEn: "AGU26 Annual Meeting, San Francisco, CA, USA",
    scope: "international",
    format: "poster",
    paper: "/materials/AGU26_포스터_김민석.pdf",
  },
  {
    id: "agu26-snow-load",
    title:
      "The missing peril: Ground snow load extremes and structural climate risk for industrial facilities under SSP scenarios",
    titleEn:
      "The missing peril: Ground snow load extremes and structural climate risk for industrial facilities under SSP scenarios",
    authors: ["Park, J. S.", "Choi, H.", "Lim, C.-H."],
    authorsEn: ["Park, J. S.", "Choi, H.", "Lim, C.-H."],
    date: "2026.12",
    venue: "AGU26 Annual Meeting, San Francisco, CA, USA",
    venueEn: "AGU26 Annual Meeting, San Francisco, CA, USA",
    scope: "international",
    format: "poster",
    paper: "/materials/AGU26_포스터_박지수.pdf",
  },

  // ── KSCC International Conference 2026, ICC Jeju, 2–4 Dec 2026 ────────
  {
    id: "kscc2026-hgat",
    title: "A Heterogeneous Graph Attention Framework for Compound Climate Risk Assessment",
    titleEn: "A Heterogeneous Graph Attention Framework for Compound Climate Risk Assessment",
    authors: ["Choi, H.", "Choi, E.", "Lee, H.-E.", "Park, J. R.", "Yoo, M.", "Baek, J.", "Roh, S.-A.", "Kim, J.", "Lim, C.-H."],
    authorsEn: ["Choi, H.", "Choi, E.", "Lee, H.-E.", "Park, J. R.", "Yoo, M.", "Baek, J.", "Roh, S.-A.", "Kim, J.", "Lim, C.-H."],
    date: "2026.12",
    venue: "KSCC International Conference 2026 (Korean Society of Climate Change Research), ICC Jeju, Korea",
    venueEn: "KSCC International Conference 2026 (Korean Society of Climate Change Research), ICC Jeju, Korea",
    scope: "international",
    format: "oral",
    paper: "/materials/KSCC2026_구두발표.pdf",
  },
  {
    id: "kscc2026-ghg-verifiability",
    title:
      "Internally Consistent, Externally Unverified? Assessing the Verifiability of Reported GHG Inventories Using Emission Monitoring and Satellite Observations",
    titleEn:
      "Internally Consistent, Externally Unverified? Assessing the Verifiability of Reported GHG Inventories Using Emission Monitoring and Satellite Observations",
    authors: ["Choi, H.", "Shin, H.", "Kim, Y. W.", "Lim, C.-H."],
    authorsEn: ["Choi, H.", "Shin, H.", "Kim, Y. W.", "Lim, C.-H."],
    date: "2026.12",
    venue: "KSCC International Conference 2026 (Korean Society of Climate Change Research), ICC Jeju, Korea",
    venueEn: "KSCC International Conference 2026 (Korean Society of Climate Change Research), ICC Jeju, Korea",
    scope: "international",
    format: "poster",
    paper: "/materials/KSCC2026_포스터.pdf",
  },

  // ── UNFCCC COP31, Antalya, Türkiye — Korea Pavilion side event ─────────
  {
    id: "cop31-side-event",
    title:
      "Enhancing forest carbon sequestration through science-based ecosystem restoration: Degraded-site diagnosis and restoration technologies",
    titleEn:
      "Enhancing forest carbon sequestration through science-based ecosystem restoration: Degraded-site diagnosis and restoration technologies",
    authors: ["Choi, H.", "Lee, Y.-J."],
    authorsEn: ["Choi, H.", "Lee, Y.-J."],
    date: "2026.11",
    venue:
      "UNFCCC COP31 Korea Pavilion side event “Nature Climate Solutions: Enhancing Carbon Sinks and Climate Adaptation through Forest Restoration”, Antalya, Türkiye",
    venueEn:
      "UNFCCC COP31 Korea Pavilion side event “Nature Climate Solutions: Enhancing Carbon Sinks and Climate Adaptation through Forest Restoration”, Antalya, Türkiye",
    scope: "forum",
    format: "talk",
    paper: "/materials/COP31_부대행사_발표.pdf",
  },

  {
    id: "sfem-2026",
    title:
      "AI-Driven Climate-Resilient Adaptation Model of Korean Forests (CRAFT): Grid-scale Integration of Growth, Carbon, Habitat, and Disaster",
    titleEn:
      "AI-Driven Climate-Resilient Adaptation Model of Korean Forests (CRAFT): Grid-scale Integration of Growth, Carbon, Habitat, and Disaster",
    authors: ["Choi, H.", "Park, J. S.", "Lim, C.-H."],
    authorsEn: ["Choi, H.", "Park, J. S.", "Lim, C.-H."],
    date: "2026.08",
    venue: "Joint International Symposium on Sustainable Forest Ecosystem Management 2026 (SFEM 2026), 대구",
    venueEn: "Joint International Symposium on Sustainable Forest Ecosystem Management 2026 (SFEM 2026), Daegu, Korea",
    scope: "international",
    format: "oral",
    paper: "/materials/SFEM2026_국제학회_구두발표.pdf",
  },
  {
    id: "forest-road-optimization",
    title: "다목적 최적화 기반 전국 임도망 개설 우선순위 평가 프레임워크 개발",
    titleEn:
      "A multi-objective optimization framework for forest road network installation prioritization: A Pareto frontier approach",
    authors: ["이하은", "최희도", "임철희"],
    authorsEn: ["Lee, H.-E.", "Choi, H.", "Lim, C.-H."],
    date: "2026.08",
    venue: "2026년 한국산림과학회 하계총회 및 학술연구발표회, 여수",
    venueEn: "2026 Summer Conference of the Korean Society of Forest Science, Yeosu",
    scope: "domestic",
    format: "poster",
    paper: "/materials/산림과학회_임도망_포스터.pdf",
  },
  {
    id: "heatwave-budget",
    title: "폭염 대응 예산의 사망 감소 효과와 최적 배분: 서울시 25개 자치구를 중심으로",
    titleEn:
      "Mortality reduction effects and optimal allocation of heatwave response budgets: The 25 districts of Seoul",
    authors: ["최희도", "임철희"],
    authorsEn: ["Choi, H.", "Lim, C.-H."],
    date: "2026.06",
    venue: "한국기후변화학회 2026년 상반기 학술대회",
    venueEn: "Korean Society of Climate Change Research (KSCCR) 2026 Spring Conference",
    scope: "domestic",
    format: "oral",
    paper: "/materials/폭염예산_구두발표.pdf",
  },
  {
    id: "indochina-fire",
    title: "기후변화와 토지이용 변화가 인도차이나 산불 추세에 미친 영향",
    titleEn: "Impacts of climate change and land-use change on wildfire trends in Indochina",
    authors: ["나정우", "최희도", "임철희"],
    authorsEn: ["Na, J.", "Choi, H.", "Lim, C.-H."],
    date: "2026.06",
    venue: "한국기후변화학회 2026년 상반기 학술대회",
    venueEn: "KSCCR 2026 Spring Conference",
    scope: "domestic",
    format: "poster",
    paper: "/materials/인도차이나산불_포스터.pdf",
  },
  {
    id: "forest-ews",
    title: "강원도 산림 생태계 복원력 분석: EWS 기반 시계열 분석 및 AR(1) 지표를 중심으로",
    titleEn:
      "Resilience of forest ecosystems in Gangwon Province: EWS-based time-series analysis with AR(1) indicators",
    authors: ["김민석", "최희도", "임철희"],
    authorsEn: ["Kim, M.", "Choi, H.", "Lim, C.-H."],
    date: "2026.02",
    venue: "2026 산림과학 공동학술대회",
    venueEn: "2026 Joint Conference of Korean Forest Science Societies",
    scope: "domestic",
    format: "poster",
    paper: "/materials/산림과학회_포스터.pdf",
  },
  {
    id: "xai-heat",
    title:
      "기후정의를 위한 설명가능 인공지능(XAI): GAT와 AR6 프레임워크 기반 서울시 시공간 열 리스크 평가",
    titleEn:
      "Explainable AI for climate justice: GAT- and AR6 framework-based spatiotemporal heat risk assessment of Seoul",
    authors: ["최희도", "임철희"],
    authorsEn: ["Choi, H.", "Lim, C.-H."],
    date: "2025.12",
    venue: "한국기후변화학회 2025년 하반기 학술대회 우수대학원생지원프로그램",
    venueEn: "KSCCR 2025 Fall Conference, Outstanding Graduate Student Program",
    scope: "domestic",
    format: "oral",
    award: "입상",
    awardEn: "Prize winner",
    paper: "/materials/우수대학원생_발표.pdf",
  },
  {
    id: "eco-community-center",
    title: "기후취약 계층 고령자 보호를 위한 정릉3동 빈집 활용 무더위쉼터 조성 방안",
    titleEn:
      "Using vacant houses in Jeongneung 3-dong as heat shelters to protect climate-vulnerable older adults",
    authors: ["최희도", "정민주"],
    authorsEn: ["Choi, H.", "Chung, M."],
    date: "2025.11",
    venue: "2025 HUSS 환경컨소시엄 컨퍼런스 「Climate Future: 산업 전환과 지역·사회의 대응」",
    venueEn: "2025 HUSS Environmental Consortium Conference “Climate Future”, Seoul",
    scope: "domestic",
    format: "oral",
    paper: "/materials/에코커뮤니티_발표.pdf",
  },
  {
    id: "flood-inequality",
    title:
      "기후불평등·홍수리스크 완화를 위한 적응의 비용 및 효과 평가: 서울시 자치구를 대상으로",
    titleEn:
      "Cost and effectiveness of adaptation for mitigating climate inequality and flood risk: Districts of Seoul",
    // First author Jee Soo Park (confirmed by the owner, 2026.12).
    authors: ["박지수", "최희도"],
    authorsEn: ["Park, J. S.", "Choi, H."],
    date: "2025.06",
    venue: "한국기후변화학회 2025년 상반기 학술대회",
    venueEn: "KSCCR 2025 Spring Conference",
    scope: "domestic",
    format: "oral",
    award: "최우수발표논문상",
    awardEn: "Best Presentation Paper Award",
  },
  {
    id: "gcn-uhi",
    title: "시공간 그래프 신경망(GCN)을 활용한 서울시의 도시열섬 리스크 평가",
    titleEn:
      "Urban heat island risk assessment of Seoul using spatiotemporal graph convolutional networks",
    authors: ["최희도", "임철희"],
    authorsEn: ["Choi, H.", "Lim, C.-H."],
    date: "2025.06",
    venue: "한국기후변화학회 2025년 상반기 학술대회",
    venueEn: "KSCCR 2025 Spring Conference",
    scope: "domestic",
    format: "poster",
    award: "최우수포스터논문상",
    awardEn: "Best Poster Paper Award",
    paper: "/materials/기후변화학회_발표.pdf",
  },
];
