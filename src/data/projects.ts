/* ═══════════════════════════════════════════════════════
   SELECTED PROJECTS
   Software and web systems built from the research. Written as CV entries:
   what was built, how, and what was found. Bilingual, EN default.
   Style rules (owner, 2026.12): no em dashes in visible text, no prize
   money anywhere. Korean descriptions use 하였다체.
   ═══════════════════════════════════════════════════════ */

export interface ProjectLinks {
  github?: string;
  demo?: string;
  paper?: string;
  video?: string;
}

export interface Project {
  id: string;
  title: string;
  titleEn: string;
  role?: string;
  roleEn?: string;
  /** Recognition, written as "Award, Competition, Organizer". */
  award?: string;
  awardEn?: string;
  summary: string;
  summaryEn: string;
  details?: string;
  detailsEn?: string;
  tech: string[];
  links: ProjectLinks;
  year: number;
}

export const projects: Project[] = [
  {
    id: "forest-mofom",
    title: "MOFOM: 다목적 산림경영 의사결정 지원 AI",
    titleEn: "MOFOM: Multi-objective Forest Management Decision-support AI",
    role: "팀장",
    roleEn: "Team lead",
    award: "대상(AI서비스창출상), 제1회 산림과학 AI활용 경진대회, 국립산림과학원",
    awardEn: "Grand Prize (AI Service Creation Award), 1st Forest Science AI Competition, National Institute of Forest Science",
    summary:
      "필지 번호를 입력하면 위성 자료로 임분 상태를 추정하고 30년 생장을 전망한 뒤, 여섯 가지 경영 시나리오의 경제성을 비교하여 산주의 경영 의사결정을 지원하는 서비스를 개발하였다.",
    summaryEn:
      "Developed a service that estimates stand condition from satellite data for a given land parcel, projects growth over 30 years, and compares the economic outcomes of six management scenarios to support landowners' decisions.",
    details:
      "서비스는 다섯 개 모듈로 구성하였다. 첫째, NASA GEDI 라이다 바이오매스 11,026개 지점을 학습 자료로 하여 광학·레이더·지형 변수 25종에서 입목축적과 탄소 저장량을 추정하였다(교차검증 R² 0.479, 90% 예측구간 포함률 0.916). 이어 30년 생장을 전망하고, 여섯 개 시나리오의 순현재가치와 파레토 최적해를 산출하였으며, 목재 시장·관련 법령·배출권·산림탄소상쇄 제도를 반영하였다. 대형언어모델은 계산된 결과를 해석하는 데에만 사용하여 근거 없는 응답을 차단하였고, 234개 테스트로 전체 흐름을 검증하였다.",
    detailsEn:
      "The service comprises five modules. Standing stock and carbon are estimated from 25 optical, radar and terrain variables, trained on 11,026 NASA GEDI lidar biomass footprints (cross-validated R² 0.479; 90% prediction-interval coverage 0.916). Growth is then projected over 30 years, net present value and Pareto-optimal options are computed for six scenarios, and timber markets, regulations, emissions trading and the forest carbon offset scheme are taken into account. A large language model is used only to interpret computed results, which prevents unsupported answers; the pipeline is covered by 234 tests.",
    tech: ["Python", "Google Earth Engine", "NASA GEDI", "Satellite remote sensing", "NPV and Pareto analysis", "LLM", "Vercel"],
    links: {
      demo: "https://mofom-ai.vercel.app",
      github: "https://github.com/jwn6174-crypto/forest-ai-agent",
      paper: "/materials/산림AI경진대회_수상작.pdf",
    },
    year: 2026,
  },
  {
    id: "soop-starter",
    title: "숲 스타터: 청년 임업인의 산촌 정착 의사결정 지원 시스템",
    titleEn: "Soop Starter: Decision Support for Young Foresters Settling in Mountain Villages",
    role: "팀장",
    roleEn: "Team lead",
    award: "우수상(한국등산·트레킹지원센터 이사장상), 2026 산림 공공데이터·AI 활용 창업경진대회, 산림청",
    awardEn: "Excellence Award (Korea Hiking and Trekking Support Center Chairman's Award), 2026 Forest Public Data and AI Startup Competition, Korea Forest Service",
    summary:
      "자연어 질문 한 문장에서 27개 의사결정 변수를 추출하고 11개 분석 모듈을 병렬로 실행하여, 정착할 마을과 재배 임산물, 필요 자본, 정부 지원 사업을 14초 안에 통합하여 제시하는 시스템을 개발하였다.",
    summaryEn:
      "Developed a system that extracts 27 decision variables from a single natural-language question and runs 11 analysis modules in parallel, returning an integrated recommendation on village, forest products, capital and government support within 14 seconds.",
    details:
      "산림청·한국임업진흥원·기상청·국토교통부의 공공데이터 25종 이상을 행정구역 코드와 기상 격자로 결합하여 전국 466개 산촌을 모두 분석하였다. 임산물 적합도 예측 R² 0.580, 추천 정확도 P@5 0.857, 소득 예측 오차 −22.3%p를 얻었다. 정책 문서 13종을 7,992개 단위로 색인하고 모든 답변에 원문 출처를 제시하도록 설계하여 출처 일치율 100%를 확인하였으며, 데모와 전체 코드를 MIT 라이선스로 공개하였다.",
    detailsEn:
      "More than 25 public datasets from the Korea Forest Service, the Korea Forestry Promotion Institute, the Korea Meteorological Administration and the Ministry of Land, Infrastructure and Transport were linked through administrative codes and weather grids to cover all 466 designated mountain villages. Forest-product suitability reached R² 0.580, recommendation precision P@5 0.857, and income-forecast error −22.3 percentage points. Thirteen policy documents were indexed into 7,992 passages and every answer cites its source, with a 100% source match. The demo and full code are released under the MIT license.",
    tech: ["Python", "Streamlit", "Retrieval-augmented generation", "Public data APIs", "Parallel modules"],
    links: {
      demo: "https://soop-starter.streamlit.app",
      github: "https://github.com/zxsa0716/soop-starter",
      paper: "/materials/숲스타터_수상작.pdf",
    },
    year: 2026,
  },
  {
    id: "ax-ghg-verification",
    title: "위성 관측 기반 기업 온실가스 공시 검증 체계",
    titleEn: "Verifying Corporate Greenhouse-gas Disclosures with Satellite Observations",
    award: "우수상, 2026 AX 아이디어 경진대회, 기후에너지환경부(한전KDN·한국남동발전 주관)",
    awardEn: "Excellence Award, 2026 AX Idea Competition, Ministry of Climate, Energy and Environment (hosted by KEPCO KDN and Korea South-East Power)",
    summary:
      "기업이 공시하는 온실가스 배출량을 법정 배출량 보고, 기업의 ESG 자체 보고, Sentinel-5P 위성 관측, ODIAC 하향식 CO₂ 추정치라는 네 가지 독립 자료로 교차 검증하는 체계를 설계하였다.",
    summaryEn:
      "Designed a framework that cross-checks corporate greenhouse-gas disclosures against four independent sources: statutory emission reports, companies' own ESG reports, Sentinel-5P satellite observations and ODIAC top-down CO₂ estimates.",
    details:
      "코스피 상장 23개 기업의 115개 기업·연도 자료를 대상으로 자료 간 불일치 유형을 분석하고, 2028년 시행 예정인 KSSB 지속가능성 의무공시에 적용할 수 있는 검증 절차를 제안하였다. 분석 코드와 자료 명세, 분석 과정의 의사결정 기록을 공개하였다.",
    detailsEn:
      "Discrepancy patterns were analysed across 115 company-year records for 23 KOSPI-listed firms, and a verification procedure was proposed for the mandatory KSSB sustainability disclosures scheduled for 2028. The analysis code, data specifications and decision log are public.",
    tech: ["Python", "Google Earth Engine", "Sentinel-5P", "ODIAC", "MRV"],
    links: {
      github: "https://github.com/zxsa0716/AX_Contest",
      paper: "/materials/AX경진대회_수상작.pdf",
    },
    year: 2026,
  },
  {
    id: "cina",
    title: "CINA: 기후협상 이슈 네트워크 분석",
    titleEn: "CINA: Climate Issue-Network Analysis",
    summary:
      "기후변화협약(UNFCCC) 협상 문서에서 국가와 협상그룹의 입장을 추출하고 이슈 간 관계를 그래프로 구조화하여 협상 동향을 분석하는 대형언어모델·그래프 결합 분석 체계를 개발하였으며, COP30 벨렝 회의의 적응 지표 합의 결과로 사후 검증하였다.",
    summaryEn:
      "Developed an analysis pipeline that combines large language models and graph learning to extract the positions of parties and negotiating groups from UNFCCC documents and to structure the relations between issues, validated retrospectively against the adaptation-indicator outcome of COP30 in Belém.",
    details:
      "분석은 세 단계로 이루어진다. 다수의 대형언어모델로 국가와 협상그룹의 입장을 추출하고, 관계형 그래프 어텐션(R-GAT)과 Leiden 군집 탐지로 이슈 네트워크를 구조화한 뒤, 그래프에 근거한 협상 브리핑을 생성하였다. 225개 문서를 대상으로 순위 상관(Spearman ρ) 0.658, 상위 3개 정확도(P@3) 1.00, 모델 간 일치도(α) 0.93을 얻었으며, 결과를 대화형 웹 페이지로 공개하였다.",
    detailsEn:
      "The pipeline has three stages: stance extraction with several large language models, issue-network construction with relational graph attention (R-GAT) and Leiden community detection, and graph-grounded negotiation briefings. On a corpus of 225 documents it reached a Spearman ρ of 0.658, a precision at three of 1.00 and a cross-model agreement α of 0.93. The results are published as an interactive website.",
    tech: ["Python", "PyTorch", "R-GAT", "Leiden community detection", "Large language models"],
    links: {
      demo: "https://zxsa0716.github.io/cina/web/index.html",
      github: "https://github.com/zxsa0716/cina",
    },
    year: 2025,
  },
  {
    id: "gat-lstm-vulnerability",
    title: "GAT-LSTM 기반 서울시 행정동 기후변화 취약성 예측",
    titleEn: "Projecting Climate Vulnerability of Seoul's Administrative Dongs with GAT-LSTM",
    award: "우수상(국립공원공단이사장상), 2025 환경데이터 활용 및 분석 공모전, 환경부·한국환경공단",
    awardEn: "Excellence Award (Korea National Park Service Chairman's Award), 2025 Environmental Data Utilization and Analysis Contest, Ministry of Environment and Korea Environment Corporation",
    summary:
      "기후·위성·인구·사회 자료를 결합한 GAT-LSTM 시공간 모형으로 서울시 467개 행정동의 기후변화 취약성을 SSP 시나리오별로 2100년까지 예측하였다.",
    summaryEn:
      "Projected the climate-change vulnerability of Seoul's 467 administrative dongs to 2100 under SSP scenarios with a spatiotemporal GAT-LSTM model that combines climate, satellite, demographic and social data.",
    details:
      "MK-PRISM v2.1 기후 자료, SSP1~SSP5 시나리오, 인구 통계, NASA 위성 지표(NDVI·EVI·지표면온도)를 통합하였다. 행정동 단위 취약성 지도를 시나리오별로 비교하고, 관련 법령 11건을 근거로 정책 활용 방안을 제시하였다.",
    detailsEn:
      "The model integrates MK-PRISM v2.1 climate data, SSP1 to SSP5 scenarios, demographic statistics and NASA satellite indicators (NDVI, EVI and land surface temperature). Dong-level vulnerability maps were compared across scenarios, and policy applications were derived from eleven relevant statutes.",
    tech: ["Python", "Graph attention network", "LSTM", "PCA", "MK-PRISM", "NASA Earthdata", "GIS"],
    links: {
      paper: "/materials/환경데이터공모전_수상작.pdf",
      video: "https://www.youtube.com/watch?v=jxCs3xLc0wY",
    },
    year: 2025,
  },
  {
    id: "commercial-risk-platform",
    title: "서울시 상권 위험도 분석 통합 플랫폼",
    titleEn: "Seoul Commercial District Risk Analysis Platform",
    summary:
      "서울시 상권의 위험도를 진단하고 정책 효과를 모의하는 웹 플랫폼을 개발하였다. 정책 시뮬레이션, 위험도 모니터링, 산업 연관 파급효과 분석, 업종별 위험 진단, 지역별 지도의 다섯 개 모듈로 구성하였다.",
    summaryEn:
      "Developed a web platform that diagnoses risk in Seoul's commercial districts and simulates policy effects, organised into five modules: policy simulation, risk monitoring, economic ripple analysis, sector risk profiles and regional maps.",
    tech: ["JavaScript", "Sankey diagrams", "Interactive maps", "Netlify"],
    links: { demo: "https://seoul-commercial-district-risk.netlify.app" },
    year: 2025,
  },
  {
    id: "youth-safety-map",
    title: "서울시 청년 1인가구 생활안전망 분석 플랫폼",
    titleEn: "Safety-net Analysis Platform for Young Single-person Households in Seoul",
    summary:
      "서울시 25개 자치구의 청년 1인가구 생활안전망을 안전성·편의성·경제성·공동체의 네 축으로 평가하고, 이용자의 조건에 맞는 자치구를 추천하는 웹 플랫폼을 개발하였다.",
    summaryEn:
      "Developed a web platform that assesses the safety net for young single-person households in Seoul's 25 districts along four axes (safety, convenience, affordability and community) and recommends districts that match a user's circumstances.",
    details:
      "1인가구 136,255명에 대한 자료를 바탕으로 자치구별 종합 점수를 산출하였으며(관악구 76점으로 1위), 대시보드·정책 시뮬레이션·추천·자료 분석 등 여섯 개 화면을 React와 TypeScript로 구현하였다.",
    detailsEn:
      "Composite scores were computed for each district from data on 136,255 single-person households (Gwanak-gu ranked first with 76 points). Six views, including a dashboard, policy simulation, recommendation and data analysis, were implemented in React and TypeScript.",
    tech: ["React", "TypeScript", "Recharts", "Tailwind CSS", "Netlify"],
    links: { demo: "https://seoul-youth-platform.netlify.app" },
    year: 2025,
  },
  {
    id: "vulnerability-map",
    title: "서울시 기후변화 취약성 웹 지도",
    titleEn: "Web Map of Climate-change Vulnerability in Seoul",
    summary:
      "서울시 25개 자치구의 기후변화 취약성 지수와 세부 지표를 단계구분도로 시각화하는 웹 지도를 개발하였다. 자치구를 선택하면 지표별 값을 확인할 수 있으며, Leaflet·D3.js·Chart.js로 구현하였다.",
    summaryEn:
      "Developed a web map that shows the climate-change vulnerability index and its component indicators for Seoul's 25 districts as a choropleth; selecting a district reveals its indicator values. Built with Leaflet, D3.js and Chart.js.",
    tech: ["JavaScript", "Leaflet", "D3.js", "Chart.js", "GeoJSON"],
    links: { demo: "https://zxsa0716.github.io/vulnerability_seoul/seoul_vulnerability_dashboard.html" },
    year: 2025,
  },
];
