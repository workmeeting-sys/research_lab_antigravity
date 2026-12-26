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
  tagline:
    "AI 융합 진로 교육과 인간 중심의 설계, 데이터 기반 커리어 인사이트를 탐구합니다.",
  intro: [
    "중부대학교 학생성장교양학부에서 AI 융합 진로 교육과 커리어 설계를 연구·강의하고 있습니다. 생성형 AI의 교육적 가능성과 함께 인지 부하, AI 과의존, 비판적 주체성 약화 등 잠재적 위험을 AI 영향평가(AIA) 관점에서 진단하고, 설계기반연구(DBR)를 통해 인간 중심(HITL) 교과목 설계원리를 개발합니다.",
    "더불어 LDA·NMF 토픽 모델링 등 비정형 텍스트 분석으로 MZ세대의 퇴사·경력 인식을 탐색하고, 자전적 내러티브 탐구를 통해 대학 교수자와 공공기관 리더가 경력 전환 과정에서 겪는 정체성 재구성을 심층적으로 연구하고 있습니다.",
  ],
  email: "jaeeunlee@joongbu.ac.kr",
  office: "연구실 위치 (입력 예정)",
  officeHours: "사전 이메일 예약 권장",
  phone: "",
  links: {
    googleScholar: "https://scholar.google.com",
    orcid: "https://orcid.org",
    ssrn: "https://www.ssrn.com",
  },
  education: [
    {
      period: "입력 예정",
      degree: "박사 학위 (전공 입력 예정)",
      institution: "출신 대학교 입력 예정",
    },
    {
      period: "입력 예정",
      degree: "석사 학위 (2025년 석사학위논문 기반 후속 연구 수행)",
      institution: "출신 대학교 입력 예정",
    },
  ] as EducationItem[],
  career: [
    {
      period: "현재",
      role: "조교수",
      organization: "중부대학교 학생성장교양학부",
    },
    {
      period: "전임",
      role: "기초 지방자치단체 초대 공공기관장",
      organization: "지자체 산하 공공기관",
    },
  ] satisfies CareerItem[],
  researchAreas: [
    {
      number: "01",
      title: "AI 융합 진로 교육과 AI 영향평가(AIA)",
      subtitle: "AI-Converged Career Education & AIA",
      description:
        "설계기반연구(DBR)와 CIPP 평가 모형을 통해 대학 진로 교과목에 AI를 통합할 때 나타나는 인지 부하·과의존 위험을 식별하고, TPACK 및 인간 개입(HITL) 스캐폴딩 기반 설계원리를 연구합니다.",
      keywords: ["AI융합교육", "AI영향평가", "설계기반연구(DBR)", "HITL스캐폴딩"],
      activeProject: "AI 활용 진로 교과목 설계원리 개발 및 적용 연구",
    },
    {
      number: "02",
      title: "데이터 기반 커리어·조직 인식 탐색",
      subtitle: "Text Mining & HRD Strategy",
      description:
        "유튜브 등 소셜미디어 비정형 텍스트를 수집해 LDA·NMF 토픽 모델링, 워드 클라우드, 키워드 네트워크 분석을 수행함으로써 MZ세대의 퇴사 인식과 조직 이탈 요인을 다층적으로 분석합니다.",
      keywords: ["토픽모델링", "LDA·NMF", "MZ세대퇴사", "HRD전략"],
      activeProject: "2025 중부대학교 학술연구비 지원 연구 수행",
    },
    {
      number: "03",
      title: "내러티브 탐구와 경력 전환·정체성",
      subtitle: "Narrative Inquiry & Identity Transformation",
      description:
        "성찰일지, LMS 기록, 온라인 포스팅 등 현장 텍스트를 바탕으로 대학 교수자와 공공기관 초대 기관장이 겪는 역할 변화와 정체성 재구성 과정을 자전적 내러티브 탐구로 조명합니다.",
      keywords: ["자전적내러티브", "경력전환", "정체성재구성", "공공리더십"],
    },
  ] satisfies ResearchArea[],
  publications: [
    {
      id: "pub-2026-kshce",
      year: 2026,
      category: "KCI",
      title:
        "AI 영향평가 관점의 AI 활용 진로 교과목 설계원리 개발: 설계기반연구(DBR)를 통한 접근",
      authors: "이재은",
      journal: "홀리스틱융합교육연구",
      volumeInfo: "제30권 제4호, pp. 151–183",
      doi: "https://doi.org/10.35184/kshce.2026.30.4.151",
      featured: true,
      abstract:
        "설계기반연구(DBR)의 반복적 순환을 통해 대학 저학년 대상 진로 교과목에서 AI 활용 시 나타나는 인지 부하, AI 과의존, 무비판적 정보 수용, 과제 결과물 획일화 등의 잠재적 위험을 식별하고, AI 영향평가(AIA) 관점에서 5개의 설계 원리(인지부하 예방, 수업 목표와 평가의 정합성, 인간 중심성 보장, 비판적 주체성 확립, 선수지식 지원)와 인간 개입(HITL) 스캐폴딩 실천 전략을 개발하였습니다.",
    },
    {
      id: "pub-2026-jner",
      year: 2026,
      category: "KCI",
      title:
        "대학교 교수자의 AI 융합 진로 교과목 운영 경험에 대한 자전적 내러티브 탐구: CIPP 평가 모형을 통한 성찰적 재구성",
      authors: "이재은",
      journal: "내러티브와 교육연구",
      volumeInfo: "제14권 제2호, pp. 37–65",
      doi: "http://dx.doi.org/10.25051/jner.2026.14.2.002",
      featured: true,
      abstract:
        "2025년 1학기부터 2학기까지 기존 진로 교과목을 AI 융합 진로 교과목으로 전환·운영한 경험을 CIPP 평가 모형과 내러티브 탐구의 3차원적 공간(시간성·사회성·장소성)으로 재구성하였습니다. 상황(사명감)·투입(기대감)·과정(회의감)·산출(각성감) 단계에 걸친 ‘과욕 → 균열 → 전환’의 서사적 구조를 통해 TPACK 기반 도구 선정과 안전한 학습 환경으로의 수업 재설계 과정을 공유합니다.",
    },
    {
      id: "pub-2025-kceba",
      year: 2025,
      category: "KCI",
      title:
        "LDA와 NMF 토픽 모델링 기반의 MZ세대 퇴사 인식 탐색: 유튜브 퇴사 브이로그 웹 크롤링 데이터 분석을 중심으로",
      authors: "이재은",
      journal: "한국진로창업경영학회지",
      volumeInfo: "제9권 제5호, pp. 209–227",
      doi: "http://dx.doi.org/10.48206/kceba.2025.9.5.209",
      featured: true,
      abstract:
        "유튜브 ‘퇴사 브이로그’ 상위 채널 댓글 35,501건을 수집하여 LDA와 NMF 토픽 모델링, 워드 클라우드, 키워드 네트워크 분석으로 MZ세대의 퇴사 인식을 탐색하였습니다. 분석 결과 퇴사는 ① 자기 주도적 전환과 성장 기회, ② 직무 스트레스·갈등에 대한 회피 전략, ③ 위계 중심 조직문화·괴롭힘 경험에 따른 결정으로 요약되며, 심리적 안전감과 정서·심리적 요인의 중요성 및 HRD·정책적 시사점을 제시합니다.",
    },
    {
      id: "pub-2025-jner",
      year: 2025,
      category: "KCI",
      title:
        "기초 지방자치단체 초대 공공기관장 경험에 관한 자전적 내러티브 탐구: 임명과 퇴임 전후 정체성 변화를 중심으로",
      authors: "이재은",
      journal: "내러티브와 교육연구",
      volumeInfo: "제13권 제2호, pp. 41–62",
      doi: "http://dx.doi.org/10.25051/jner.2025.13.2.002",
      abstract:
        "지자체 공공기관 초대 기관장으로 약 4년간 재임하며 겪은 일 기반 정체성 변화를 성찰일지, 온라인 포스팅, SNS, 유관 기관장과의 대화, 일기 등 현장 텍스트를 통해 분석하였습니다. 경험은 ‘자기와 기관장 사이 – 기관장 되기 – 다시, 자기’의 3단계와 ‘대치(confronting) – 합치(integration) – 전치(transposition)’의 주제로 도출되었으며, 급격한 경력 전환을 겪는 초임 리더들에게 기초 자료를 제공합니다.",
    },
  ] satisfies Publication[],
  courses: [
    {
      code: "교양",
      level: "학부",
      title: "AI 융합 진로 교과목",
      semester: "개설 학기 (입력 예정)",
      description:
        "TPACK 기반 교수설계와 ‘검증–반박–성찰’ 중심의 인간 개입(HITL) 스캐폴딩을 적용하여, 학생들이 생성형 AI를 비판적·주체적으로 활용하며 진로를 탐색하도록 설계한 교과목입니다.",
    },
  ] satisfies Course[],
  news: [
    {
      date: "2026",
      tag: "논문 게재",
      title: "『홀리스틱융합교육연구』 논문 게재",
      summary:
        "「AI 영향평가 관점의 AI 활용 진로 교과목 설계원리 개발: 설계기반연구(DBR)를 통한 접근」(제30권 제4호)이 게재되었습니다.",
    },
    {
      date: "2026. 08",
      tag: "논문 게재",
      title: "『내러티브와 교육연구』 논문 게재",
      summary:
        "「대학교 교수자의 AI 융합 진로 교과목 운영 경험에 대한 자전적 내러티브 탐구: CIPP 평가 모형을 통한 성찰적 재구성」(제14권 제2호)이 게재되었습니다.",
    },
    {
      date: "2025. 09",
      tag: "논문 게재",
      title: "『한국진로창업경영학회지』 논문 게재",
      summary:
        "「LDA와 NMF 토픽 모델링 기반의 MZ세대 퇴사 인식 탐색」(제9권 제5호, 2025 중부대학교 학술연구비 지원)이 게재되었습니다.",
    },
    {
      date: "2025. 08",
      tag: "논문 게재",
      title: "『내러티브와 교육연구』 논문 게재",
      summary:
        "「기초 지방자치단체 초대 공공기관장 경험에 관한 자전적 내러티브 탐구」(제13권 제2호)가 게재되었습니다.",
    },
  ] satisfies NewsItem[],
};
