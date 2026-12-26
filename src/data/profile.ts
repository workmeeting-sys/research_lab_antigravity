export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  note?: string;
}

export interface CareerItem {
  period: string;
  role: string;
  organization: string;
}

export interface ResearchArea {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  activeProject?: string;
}

export type PublicationCategory = "SSCI/SCI" | "KCI" | "Working Paper";

export interface Publication {
  id: string;
  year: number;
  category: PublicationCategory;
  title: string;
  authors: string;
  journal: string;
  volumeInfo?: string;
  doi?: string;
  abstract: string;
  featured?: boolean;
}

export interface Course {
  code: string;
  level: "학부" | "대학원 (MBA/석박사)";
  title: string;
  semester: string;
  description: string;
}

export interface NewsItem {
  date: string;
  tag: "논문 게재" | "학회 발표" | "연구실 소식" | "모집 안내";
  title: string;
  summary: string;
}

/**
 * 교수님 프로필 및 연구실 데이터
 * 이 파일(src/data/profile.ts)의 내용만 수정하시면 사이트 전체에 바로 반영됩니다.
 */
export const profile = {
  name: "이재은",
  englishName: "Jae eun Lee, Ph.D.",
  title: "교수",
  affiliation: "중부대학교 교양학부",
  labName: "인공지능 커리어 AX 연구실",
  tagline: "불확실성의 시대, 기업의 지속가능한 경쟁우위와 조직 혁신의 메커니즘을 탐구합니다.",
  intro: [
    "한국대학교 경영학과에서 전략경영과 조직혁신을 연구하고 강의하고 있습니다. 급변하는 기술 환경과 글로벌 공급망 재편 속에서 기업이 어떻게 새로운 역량을 구축하고 지속가능한 성장을 이루는지 실증적으로 분석합니다.",
    "최근에는 AI 전환기 기업의 조직 학습, ESG 경영과 재무적 성과의 동태적 관계, 그리고 국내외 벤처·스타트업의 스케일업 전략에 집중하고 있습니다.",
  ],
  email: "professor@university.ac.kr",
  office: "경영관 402호",
  officeHours: "화 · 목 14:00 – 16:00 (사전 이메일 예약 권장)",
  phone: "02-000-0000",
  links: {
    googleScholar: "https://scholar.google.com",
    orcid: "https://orcid.org",
    ssrn: "https://www.ssrn.com",
  },
  education: [
    {
      period: "2014 – 2019",
      degree: "경영학 박사 (전략경영 전공)",
      institution: "서울대학교 대학원 경영학과",
      note: "학위논문: 기술 불확실성 하에서의 기업 간 제휴 포트폴리오와 혁신 성과",
    },
    {
      period: "2012 – 2014",
      degree: "경영학 석사",
      institution: "서울대학교 대학원 경영학과",
    },
    {
      period: "2006 – 2012",
      degree: "경영학 학사",
      institution: "한국대학교 경영대학",
    },
  ] satisfies EducationItem[],
  career: [
    {
      period: "2023 – 현재",
      role: "부교수",
      organization: "한국대학교 경영대학 경영학과",
    },
    {
      period: "2019 – 2023",
      role: "조교수",
      organization: "한국대학교 경영대학 경영학과",
    },
    {
      period: "2022 – 2023",
      role: "방문교수 (Visiting Scholar)",
      organization: "University of Michigan, Ross School of Business",
    },
    {
      period: "2024 – 현재",
      role: "편집위원 (Editorial Board)",
      organization: "한국전략경영학회 『전략경영연구』",
    },
  ] satisfies CareerItem[],
  researchAreas: [
    {
      number: "01",
      title: "기술 혁신과 AI 전환 전략",
      subtitle: "Technology Strategy & AI Transformation",
      description:
        "생성형 AI와 디지털 기술의 도입이 기업의 의사결정 구조, 조직 경계, 그리고 혁신 성과에 미치는 영향을 산업별 패널 데이터와 텍스트 마이닝 기법으로 분석합니다.",
      keywords: ["기술혁신", "AI 전환", "동태적 역량", "디지털 전략"],
      activeProject: "한국연구재단 중견연구자지원사업 (2024–2027)",
    },
    {
      number: "02",
      title: "지속가능경영(ESG)과 기업가치",
      subtitle: "Corporate Sustainability & Governance",
      description:
        "환경·사회·지배구조(ESG) 활동이 단순한 규제 대응을 넘어 장기적 기업가치와 이해관계자 신뢰로 연결되는 조건과 지배구조의 조절 효과를 규명합니다.",
      keywords: ["ESG 경영", "기업지배구조", "이해관계자 전략", "장기성과"],
      activeProject: "국내 상장기업 ESG 공시 품질과 자본비용 실증 연구",
    },
    {
      number: "03",
      title: "벤처 생태계와 개방형 혁신",
      subtitle: "Entrepreneurship & Open Innovation",
      description:
        "대기업과 스타트업 간의 CVC 투자, 전략적 제휴, M&A가 양측의 기술 탐색 및 활용 역량에 미치는 비대칭적 효과를 실증적으로 연구합니다.",
      keywords: ["개방형 혁신", "CVC", "전략적 제휴", "스타트업 성장"],
    },
  ] satisfies ResearchArea[],
  publications: [
    {
      id: "pub-2025-1",
      year: 2025,
      category: "SSCI/SCI",
      title:
        "Generative AI Adoption and Organizational Ambidexterity: Evidence from Longitudinal Patent and Job Posting Data",
      authors: "Kim, J., & Park, S.",
      journal: "Strategic Management Journal",
      volumeInfo: "Vol. 46, No. 3, pp. 412–439",
      doi: "https://doi.org/10.1002/smj.0000",
      featured: true,
      abstract:
        "본 연구는 2018년부터 2024년까지의 기업별 채용 공고 및 특허 데이터를 결합하여, 생성형 AI 도입이 조직의 탐색(exploration)과 활용(exploitation) 역량의 균형에 미치는 영향을 실증 분석하였습니다. 분석 결과, 중간관리자의 자율성이 높은 기업일수록 AI 도입 이후 급진적 혁신 특허 비중이 유의하게 증가하는 것으로 나타났습니다.",
    },
    {
      id: "pub-2024-1",
      year: 2024,
      category: "SSCI/SCI",
      title:
        "When Does ESG Disclosure Reduce Cost of Capital? The Moderating Role of Board Independence and Institutional Ownership",
      authors: "Kim, J., Lee, H., & Cho, M.",
      journal: "Journal of Business Ethics",
      volumeInfo: "Vol. 191, pp. 205–224",
      doi: "https://doi.org/10.1007/s10551-024-0000",
      featured: true,
      abstract:
        "ESG 공시와 자본비용 간의 관계가 기업지배구조 특성에 따라 어떻게 달라지는지 아시아 주요국 상장기업 표본을 통해 검증하였습니다. 사외이사의 독립성과 장기 기관투자자 지분율이 높을수록 ESG 공시의 신뢰성이 제고되어 타인자본비용 하락 효과가 강화됨을 확인하였습니다.",
    },
    {
      id: "pub-2024-2",
      year: 2024,
      category: "KCI",
      title:
        "국내 대기업의 기업주도형 벤처캐피탈(CVC) 투자가 모기업의 기술 탐색 범위에 미치는 영향",
      authors: "김지훈 · 이서연",
      journal: "전략경영연구",
      volumeInfo: "제27권 제2호, pp. 45–72",
      abstract:
        "일반지주회사 CVC 허용 이후 국내 대기업의 벤처투자 데이터를 바탕으로, CVC 투자가 모기업의 기존 핵심 기술 영역 외 신규 기술 탐색에 미치는 영향을 분석하였습니다. 전담 심사역의 독립적 의사결정 권한이 클수록 이질적 기술 영역으로의 확장이 촉진되었습니다.",
    },
    {
      id: "pub-2023-1",
      year: 2023,
      category: "SSCI/SCI",
      title:
        "Alliance Portfolio Diversity and Firm Resilience During Supply Chain Disruptions",
      authors: "Kim, J.",
      journal: "Research Policy",
      volumeInfo: "Vol. 52, No. 7, 104812",
      doi: "https://doi.org/10.1016/j.respol.2023.104812",
      abstract:
        "글로벌 공급망 충격 상황에서 기업의 전략적 제휴 포트폴리오 다양성이 영업성과 회복탄력성에 미치는 영향을 분석하였습니다. 지역적·기능적 다양성이 균형을 이룬 포트폴리오를 보유한 기업이 위기 이후 매출 회복 속도가 유의하게 빨랐습니다.",
    },
    {
      id: "pub-2023-2",
      year: 2023,
      category: "KCI",
      title: "경영진의 ESG 보상 연계가 기업의 실질적 탄소배출 감축에 미치는 효과",
      authors: "김지훈 · 최현우",
      journal: "경영학연구",
      volumeInfo: "제52권 제4호, pp. 889–916",
      abstract:
        "임원 보상 체계에 ESG 지표를 반영한 국내 기업들을 대상으로, 단기적 평판 관리(그린워싱)와 실질적 탄소집약도 개선 여부를 비교 분석하였습니다. 장기 성과급 비중이 높은 보상 설계에서만 실질적 감축 효과가 관찰되었습니다.",
    },
    {
      id: "wp-2025-1",
      year: 2025,
      category: "Working Paper",
      title:
        "Human-AI Collaboration in Strategic Decision Making: Field Experiment with SME Executives",
      authors: "Kim, J., & Jung, Y.",
      journal: "Under Review (Organization Science)",
      abstract:
        "국내 중소·중견기업 경영진 180명을 대상으로 한 현장 실험을 통해, 전략적 의사결정 과정에서 AI 보조 도구의 프레이밍 방식이 의사결정 품질과 과신 편향 완화에 미치는 영향을 검증하고 있습니다.",
    },
  ] satisfies Publication[],
  courses: [
    {
      code: "BUS 301",
      level: "학부",
      title: "경영전략론 (Strategic Management)",
      semester: "매년 1학기",
      description:
        "산업구조 분석, 자원과 역량 기반 관점, 다각화 및 글로벌 전략의 핵심 이론을 학습하고, 국내외 기업 사례 토론을 통해 전략적 사고력을 기릅니다.",
    },
    {
      code: "BUS 412",
      level: "학부",
      title: "기술혁신과 디지털 전환 전략",
      semester: "매년 2학기",
      description:
        "플랫폼 비즈니스, AI 도입 전략, 개방형 혁신 생태계의 동학을 다루며, 팀 프로젝트를 통해 실제 기업의 디지털 전환 전략을 수립합니다.",
    },
    {
      code: "MBA 605",
      level: "대학원 (MBA/석박사)",
      title: "Corporate Strategy & ESG Governance",
      semester: "매년 1학기",
      description:
        "최고경영자 관점에서의 기업 포트폴리오 관리, M&A, 기업지배구조 및 지속가능경영 전략을 심층 케이스 스터디 중심으로 탐구합니다.",
    },
    {
      code: "PHD 802",
      level: "대학원 (MBA/석박사)",
      title: "전략경영 실증연구 방법론 세미나",
      semester: "매년 2학기",
      description:
        "최신 SSCI 저널 논문을 비평적으로 읽고, 패널 회귀분석·이중차분법(DID)·텍스트 분석 등 인과추론 기반의 연구 설계 역량을 배양합니다.",
    },
  ] satisfies Course[],
  news: [
    {
      date: "2026. 11",
      tag: "모집 안내",
      title: "2027학년도 전기 경영학과 대학원(석사·박사과정) 연구실 신입생 모집",
      summary:
        "전략경영, AI 전환, ESG 분야의 실증연구에 관심 있는 대학원 진학 희망자를 모집합니다. 지원 전 이메일로 간단한 이력서와 연구 관심사를 보내주시기 바랍니다.",
    },
    {
      date: "2026. 09",
      tag: "논문 게재",
      title: "Strategic Management Journal 논문 게재 확정",
      summary:
        "생성형 AI 도입과 조직의 양손잡이 역량에 관한 공저 논문이 Strategic Management Journal에 최종 게재 확정되었습니다.",
    },
    {
      date: "2026. 08",
      tag: "학회 발표",
      title: "Academy of Management (AOM) 연차학술대회 발표",
      summary:
        "시카고에서 열린 2026 AOM 연차학술대회 STR 분과에서 중소기업 경영진 대상 인간-AI 협업 현장실험 연구를 발표하였습니다.",
    },
    {
      date: "2026. 03",
      tag: "연구실 소식",
      title: "한국전략경영학회 춘계학술대회 최우수논문상 수상",
      summary:
        "국내 대기업 CVC 투자와 기술 탐색 범위에 관한 연구로 한국전략경영학회 최우수논문상을 수상하였습니다.",
    },
  ] satisfies NewsItem[],
};
