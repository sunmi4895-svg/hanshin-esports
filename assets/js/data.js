/* ============================================================================
 * data.js — 홈페이지 내용이 전부 들어있는 파일
 * ----------------------------------------------------------------------------
 * ★ 평소 수정은 이 파일 하나만 하시면 됩니다.
 *
 * 규칙 3가지
 *  1) 항목 추가 = { ... } 한 덩어리를 통째로 복사 → 쉼표 뒤에 붙여넣기
 *  2) 마지막 항목 뒤에는 쉼표를 붙이지 않습니다
 *  3) 날짜는 반드시 "2026-05-20" 형식 (자동 정렬에 사용됩니다)
 *
 * 저장(Ctrl+S) 하면 브라우저가 알아서 새로고침됩니다.
 * ========================================================================== */

/* =========================================================================
   ★ 콘텐츠 데이터 ★
   여기 아래 내용만 고치시면 홈페이지가 그대로 바뀝니다. HTML/CSS는 건드릴
   필요 없습니다. 항목을 추가하실 때는 { } 한 덩어리를 통째로 복사해서
   쉼표 뒤에 붙여 넣으시면 됩니다.
   ========================================================================= */

/* --- 사이트 기본 정보 ------------------------------------------------- */
const SITE = {
  // ── 좌측 상단 로고 ──
  // 한신대 로고 파일을 assets/images/ 에 넣고 경로를 적으세요.
  // 파일이 없거나 경로가 틀리면 아래 mark 의 글자 마크가 대신 표시됩니다.
  logo: "assets/images/hanshin-logo-2.png",
  logoInvert: false,          // 로고가 어두운 색이면 true (흰색으로 바꿔서 표시)
  mark: "ES",                // 로고 파일이 없을 때 쓰는 글자 마크

  name: "한신대학교 e스포츠융합대학원",
  univ: "한신대학교",
  address: "경기도 오산시 한신대길 137, 만우관 3516",   // ← 실제 주소로 교체
  email: "",                              // ← 실제 이메일로 교체
  formUrl: "",                                             // 구글 폼 주소(선택)

  // 홈 상단 대표 사진 (비워 두면 배너 자리가 아예 생기지 않습니다)
  // 나중에 행사 사진이 생기면 경로만 적으면 알아서 나타납니다
  heroImage: "assets/images/hero.png",                                           // 예: "assets/images/hero.jpg"
  heroCaption: "",        // 사진 아래 설명
  heroDim: 0.9,
  heroInterval: 5000, // 사진 전환 간격 (밀리초)
  heroImages: [
    "assets/images/hero-slide-5.jpeg",
    "assets/images/hero-slide-4.jpeg",
    "assets/images/hero-slide-3.jpeg",
    "assets/images/hero-slide-2.jpeg",
    "assets/images/hero-slide-1.jpeg",
  ],
  sns: [
    { label:"인스타그램", url:"" },
    { label:"유튜브",     url:"" },
    { label:"페이스북",   url:"" }
  ],
  updated: "2026-08-29"                                    // 마지막 업데이트 날짜
};

/* --- 상단 메뉴 --------------------------------------------------------- */
/* 순서를 바꾸거나 항목을 지우면 모든 페이지의 메뉴가 함께 바뀝니다. */
const NAV = [
  { label:"홈", english:"HOME",           href:"index.html"  },

  { label:"소개", english:"ABOUT",          href:"history.html", children:[
      { label:"대학원소개", href:"history.html#intro"   },
      { label:"연혁",       href:"history.html#timeline" },
      { label:"찾아오시는길", href:"history.html#directions" }
  ]},

  { label:"e스포츠융합세미나(ECS)", english:"Esports Convergence Seminar",  href:"seminar.html", children:[
      { label:"세미나 일정", href:"seminar.html" }
  ]},

  { label:"학술활동", english:"RESEARCH",       href:"research.html", children:[
      { label:"전체",       href:"research.html"          },
      { label:"학회 발표",   href:"research.html#conference" },
      { label:"학술지 등재", href:"research.html#journal"    },
      { label:"수상",       href:"research.html#award"      }
  ]},

  { label:"EC Lab 연구진", english:"MEMBERS", href:"members.html", children:[
      { label:"교수진",    href:"members.html#faculty"  },
      { label:"대학원생",  href:"members.html#students" },
      { label:"졸업생",    href:"members.html#alumni"   }
  ]},

  { label:"소식", english:"NEWS",          href:"outreach.html", children:[
      { label:"미디어", href:"outreach.html#media" },
      { label:"뉴스",   href:"outreach.html#news"  },
      { label:"Q&A",    href:"qna.html"            },
      { label:"SNS",    href:"outreach.html#sns"   }
  ]}
];
/* --- 1. 첫 화면 문구 --------------------------------------------------- */
const INTRO = {
  /* 큰 글씨. \n 을 넣으면 그 자리에서 줄이 바뀝니다. */
  headline:"e스포츠 융합 일반 대학원",
  /* 큰 글씨 바로 아래 한 줄 */
  sub: "(Graduate School of Esports Convergence)",
  /* 소개글. 문단을 늘리려면 "..." 를 쉼표로 이어 붙이세요. */
  paragraphs: []
};
const AREAS = [];

/* --- 공지사항 ---------------------------------------------------------- */
/* 칸 하나에 한 줄씩 들어갑니다. 제목은 20자 안팎으로 짧게 적어 주세요.
   tag: "공지" | "동아리" | "모집" | "수상" | "학술대회" | "행사"  ·  pinned:true 로 두면 항상 맨 앞 */
const NOTICES = [
  {"date": "2026-12-11", "tag": "학술대회", "title": "2026 동계\n한국스포츠엔터테인먼트법학회\n제92회 학술대회", "photos": ["2026-12-11-01"]},
  {"date": "2026-12-04", "tag": "학술대회", "title": "2026 서울 국제 e스포츠 포럼", "photos": ["2026-12-04-01"]},
  {"date": "2026-09-08", "tag": "행사", "title": "2026 전국 장애학생 e페스티벌", "photos": ["2026-09-08-01"]},
  {"date": "2026-08-21", "tag": "행사", "title": "2026 전국장애인e스포츠대회", "photos": ["2026-08-21-01"]},
  {"date": "2026-07-15", "tag": "행사", "title": "제4회 강남구청장배\n어울림 체육대회", "photos": ["2026-07-15-01"]},
  {"date": "2026-06-27", "tag": "행사", "title": "한신×정진 배리어프리\ne스포츠 페스티벌", "photos": ["2026-06-27-01"]},
  {"date": "2026-05-30", "tag": "학술대회", "title": "2026 춘계 한국게임학회\n학술발표대회", "photos": ["2026-05-30-01"]},
  {"date": "2025-12-13", "tag": "수상", "title": "2025 국제 e스포츠\n아이디어 공모전 3위", "photos": ["2025-12-13-01", "2025-12-13-02"]},
  {"date": "2025-11-22", "tag": "행사", "title": "도전은 ON, 한계는 OFF\ne스포츠 대회", "photos": ["2025-11-22-01"]},
  {"date": "2025-10-25", "tag": "행사", "title": "중증중복 뇌병변장애인의\ne스포츠 페스티벌", "photos": ["2025-10-25-01"]},
  {"date": "2025-08-30", "tag": "행사", "title": "제6회 은평구 청소년\ne스포츠 대회\n페어플레이 은평-AI시즌", "photos": ["2025-08-30-01", "2025-08-06-01", "2025-08-06-02", "2025-08-06-03"], "photoDates": ["2025-08-30", "2025-08-06", "2025-08-06", "2025-08-06"]},
  {"date": "2025-07-25", "tag": "동아리", "title": "2025 T1 HOMEGROUND 직관", "photos": ["2025-07-25-01"]},
  {"date": "2025-06-27", "tag": "행사", "title": "한국우진학교 e스포츠 체험코스", "photos": ["2025-06-27-01"]},
  {"date": "2025-06-14", "tag": "행사", "title": "제4회 한신대학교 총장배\ne스포츠 과학챌린지 대회", "photos": ["2025-06-14-01", "2025-06-14-02"]},
  {"date": "2025-05-30", "tag": "행사", "title": "2025 구미\n아시아육상경기선수권대회", "photos": ["2025-05-30-01"]},
  {"date": "2025-04-12", "tag": "학술대회", "title": "2025 춘계\n한국여성커뮤니케이션학회\n정기학술대회", "photos": ["2025-04-12-01"]},
  {"date": "2025-04-05", "tag": "행사", "title": "제12회 은평대전\n대학생 멘토 오리엔테이션", "photos": ["2025-04-05-01"]},
  {"date": "2024-12-30", "tag": "행사", "title": "세마중학교 AI 캠프", "photos": ["2024-12-30-01"]},
  {"date": "2024-11-30", "tag": "행사", "title": "2024 글로벌 게임 챌린지 전시회", "photos": ["2024-11-30-01"]},
  {"date": "2024-11-29", "tag": "학술대회", "title": "2024 제1회\ne스포츠 국제학술대회(EIC)", "photos": ["2024-11-29-02"]},
  {"date": "2024-11-09", "tag": "동아리", "title": "2024 e스포츠 대학리그", "photos": ["2024-11-09-01", "2024-09-21-01"], "photoDates": ["2024-11-09", "2024-09-21"]},
  {"date": "2024-11-02", "tag": "행사", "title": "제1회 하나금융나눔재단배\n짱짱e게임대회", "photos": ["2024-11-02-01"]},
  {"date": "2024-10-19", "tag": "행사", "title": "제1회 종로구 시각장애인\ne스포츠 경기대회", "photos": ["2024-10-19-01"]},
  {"date": "2024-08-09", "tag": "행사", "title": "제5회 은평구 청소년\ne스포츠 대회 페어플레이 은평", "photos": ["2024-08-09-01"]},
  {"date": "2024-06-28", "tag": "행사", "title": "한국우진학교 e스포츠 진로체험", "photos": ["2024-06-28-01"]},
  {"date": "2024-05-04", "tag": "동아리", "title": "한신대학교 e스포츠 동아리\nO.t.h.er 워크숍", "photos": ["2024-05-04-01"]}
];

/* --- 세미나 ------------------------------------------------------------ */
/* status: "예정" 은 위쪽에 날짜 가까운 순, "완료" 는 아래에 최신순으로 정렬됩니다 */
/* --- E.C.Seminar ------------------------------------------------------- */
/* 학기 단위로 묶습니다. 최근 학기를 맨 위에 두세요.
   status: "예정" 또는 "완료" */
const SEMINARS = [
  {
    "term": "2026 하반기 (9월~12월)",
    "note": "매주 월요일 · 18:30~21:00 · 한신대학교 필헌관 2209 · 주최·주관: 최은경 주임교수",
    "poster": "assets/images/seminars/2026-second-half.png",
    "items": [
      {
        "round": "1",
        "date": "2026-09-21",
        "topic": "e스포츠 자율규제의 회색지대와 개선 방안 탐구",
        "speaker": "조민지"
      },
      {
        "round": "2",
        "date": "2026-09-28",
        "topic": "부정행위 규율의 두 방식: 법적 제재와 윤리적 관습",
        "speaker": "이민규"
      },
      {
        "round": "3",
        "date": "2026-10-12",
        "topic": "e스포츠의 올림픽 종목 채택 가능성 탐구: IOC 종목 기준을 중심으로",
        "speaker": "김동환"
      },
      {
        "round": "4",
        "date": "2026-10-19",
        "topic": "e스포츠의 toxicity 현상과 현실적 대안 논의: LOL, 발로란트, FC온라인 사례를 중심으로",
        "speaker": "양해랑, 장시우"
      },
      {
        "round": "5",
        "date": "2026-11-02",
        "topic": "e스포츠는 Gambling(도박)인가?: 동아시아 사례를 중심으로",
        "speaker": "이중기"
      },
      {
        "round": "6",
        "date": "2026-11-09",
        "topic": "e스포츠 전문경기장의 인정 요건과 등급 분류 가능성 탐구",
        "speaker": "유동구"
      },
      {
        "round": "7",
        "date": "2026-11-16",
        "topic": "e스포츠 여성 프로게이머와 여성 리그에 관한 탐색적 연구: Game Changers 리그 선수를 중심으로",
        "speaker": "김동현"
      },
      {
        "round": "8",
        "date": "2026-11-23",
        "topic": "e스포츠 심판의 Toxicity 경험과 대응에 관한 연구 - LCK 및 LCK CL 심판을 중심으로",
        "speaker": "김기현"
      },
      {
        "round": "9",
        "date": "2026-11-30",
        "topic": "한·중 중등 e스포츠 교육 프로그램 비교 연구",
        "speaker": "사요흔"
      },
      {
        "round": "10",
        "date": "2026-12-07",
        "topic": "버추얼 유튜버(Vtuber)의 오프라인 e스포츠 대회 원격 참여의 절차적 공정성 검토",
        "speaker": "오병민"
      }
    ]
  },
  {
    "term": "2026 상반기 (3월~6월)",
    "note": "매주 월요일 · 19:00~20:30 · 한신대학교 필헌관 2209 · 주최·주관: 최은경 주임교수",
    "poster": "assets/images/seminars/2026-first-half.png",
    "items": [
      {
        "round": "1",
        "date": "2026-03-16",
        "topic": "e스포츠 행정 담당자의 직무 역량 분석",
        "speaker": "이승연"
      },
      {
        "round": "2",
        "date": "2026-03-23",
        "topic": "게임의 시각 기술에 따른 게임의 변천사",
        "speaker": "허윤정"
      },
      {
        "round": "3",
        "date": "2026-03-30",
        "topic": "e스포츠 팬덤 개념 이해를 위한 문헌 탐색",
        "speaker": "이새하"
      },
      {
        "round": "4",
        "date": "2026-04-06",
        "topic": "경쟁형 게임의 대리 게임 현상에 관한 탐색적 연구",
        "speaker": "김동현"
      },
      {
        "round": "5",
        "date": "2026-04-13",
        "topic": "e스포츠 팬문화의 지역적 차이 연구",
        "speaker": "김기현"
      },
      {
        "round": "6",
        "date": "2026-04-27",
        "topic": "e스포츠 산업 국제화에 따른 대학 e스포츠 전공 언어 관한 교육 연구: 제2외국어 교육을 중심으로",
        "speaker": "사요흔"
      },
      {
        "round": "7",
        "date": "2026-05-04",
        "topic": "e스포츠 선수의 경력 전환에 대한 비판적 고찰",
        "speaker": "오병민"
      },
      {
        "round": "8",
        "date": "2026-05-04",
        "topic": "국내 e스포츠 경기장 현황 분석",
        "speaker": "이민규"
      },
      {
        "round": "9",
        "date": "2026-05-11",
        "topic": "국내 e스포츠 팬의 소비 방식 및 문화",
        "speaker": "조민지"
      },
      {
        "round": "10",
        "date": "2026-05-11",
        "topic": "e스포츠 전문 교육의 실태와 한계 분석",
        "speaker": "김동환"
      },
      {
        "round": "11",
        "date": "2026-05-18",
        "topic": "청각장애인 e스포츠 대회 접근성 설계를 위한 데플림픽 운영 사례 분석",
        "speaker": "양해랑"
      },
      {
        "round": "12",
        "date": "2026-05-18",
        "topic": "e스포츠 대회 운영 인력의 교육 과제 연구",
        "speaker": "유동구"
      },
      {
        "round": "13",
        "date": "2026-06-01",
        "topic": "e스포츠에서의 인지 반응 속도와 스킬 메커니즘 간의 상관관계 분석",
        "speaker": "이중기"
      },
      {
        "round": "14",
        "date": "2026-06-01",
        "topic": "고령자와 장애인의 e스포츠 사용 경험을 저해하는 요인과 e스포츠 사용 경험 확대를 위한 방안 연구",
        "speaker": "이평호"
      }
    ]
  },
  {
    "term": "2025 하반기 (9월~12월)",
    "note": "매주 월요일 · 19:00~20:30 · 한신대학교 필헌관 2307호 · 주최·주관: e스포츠 융합전공(협)",
    "poster": "assets/images/seminars/2025-second-half.png",
    "items": [
      {
        "round": "1",
        "date": "2025-09-08",
        "topic": "중국의 e스포츠 대회 및 종목 현황 사례 분석",
        "speaker": "사요흔"
      },
      {
        "round": "2",
        "date": "2025-09-15",
        "topic": "일본의 e스포츠 대회 및 종목 현황 사례 분석",
        "speaker": "오병민"
      },
      {
        "round": "3",
        "date": "2025-09-22",
        "topic": "한국의 e스포츠 대회 및 종목 현황 사례 분석",
        "speaker": "김동현"
      },
      {
        "round": "4",
        "date": "2025-09-29",
        "topic": "동남아시아의 e스포츠 대회 및 종목 현황 사례 분석",
        "speaker": "오병민"
      },
      {
        "round": "5",
        "date": "2025-10-13",
        "topic": "북미의 e스포츠 대회 및 종목 현황 사례 분석",
        "speaker": "이새하"
      },
      {
        "round": "6",
        "date": "2025-10-20",
        "topic": "유럽의 e스포츠 대회 및 종목 현황 사례 분석",
        "speaker": "허윤정"
      },
      {
        "round": "7",
        "date": "2025-10-27",
        "topic": "학교 e스포츠 발전 방안",
        "speaker": "김화룡 교수"
      },
      {
        "round": "8",
        "date": "2025-11-03",
        "topic": "고령층 e스포츠 시장의 잠재력과 한계",
        "speaker": "이민규"
      },
      {
        "round": "9",
        "date": "2025-11-10",
        "topic": "지역 기반 e스포츠 인프라 경쟁: 한국 e스포츠 산업 발전의 기회인가, 위험인가?",
        "speaker": "조민지"
      },
      {
        "round": "10",
        "date": "2025-11-17",
        "topic": "모두를 위한 게임접근성에 관한 고찰",
        "speaker": "최은경 교수"
      }
    ]
  },
  {
    "term": "2025 상반기 (3월~6월)",
    "note": "매주 수요일 · 18:40~20:30 · 필헌관 3층 2304 · 학사일정에 따라 진행되지 않는 주 있음",
    "poster": "assets/images/seminars/2025-first-half.png",
    "items": [
      {
        "round": "",
        "date": "2025-03-19",
        "topic": "K-게임과 e스포츠, 한류의 새로운 중심",
        "speaker": "최은경"
      },
      {
        "round": "",
        "date": "2025-03-26",
        "topic": "e스포츠 심판 현재와 미래",
        "speaker": "김기현"
      },
      {
        "round": "",
        "date": "2025-04-02",
        "topic": "'저는 여자가 아닙니다.' 온라인 게임 내 여성 차별과 성별 위장 현상 연구: 경쟁형 게임을 중심으로",
        "speaker": "김동현"
      },
      {
        "round": "",
        "date": "2025-04-09",
        "topic": "e스포츠 방송에 재현된 '메일 게이즈'에 관한 연구",
        "speaker": "이새하"
      },
      {
        "round": "",
        "date": "2025-04-16",
        "topic": "한중 대학교 및 전문학교 e스포츠 전공 교육 현황 및 교육 정책 연구",
        "speaker": "사요흔"
      },
      {
        "round": "",
        "date": "2025-04-30",
        "topic": "서브컬처 콘텐츠로서의 e스포츠 연구: 국내 게임 및 e스포츠 문화 등장 배경을 중심으로",
        "speaker": "오병민"
      },
      {
        "round": "",
        "date": "2025-05-14",
        "topic": "리그오브레전드 중계 화면의 밴픽 GUI 디자인 변화와 함의",
        "speaker": "허윤정"
      },
      {
        "round": "",
        "date": "2025-05-21",
        "topic": "한국게임학회 발표 리허설",
        "speaker": "전원"
      },
      {
        "round": "",
        "date": "2025-06-04",
        "topic": "무자각지속인증을 통한 e스포츠 공정성 강화 방안",
        "speaker": "이승연"
      }
    ]
  },
  {
    "term": "2024 하반기 (9월~12월)",
    "note": "매주 수요일 · 18:30~20:00 · 한신대학교 필헌관 2109호 (e스포츠 AI융합 실습실) · 주최·주관: e스포츠융합전공",
    "poster": "assets/images/seminars/2024-second-half.png",
    "items": [
      {
        "round": "1",
        "date": "2024-09-25",
        "topic": "생성형 AI활용 개요",
        "speaker": "최은경 교수"
      },
      {
        "round": "2",
        "date": "2024-10-02",
        "topic": "e스포츠의 'e'는 엘리트인가요?",
        "speaker": "O.t.h.er (한신대 e스포츠 동아리)"
      },
      {
        "round": "3",
        "date": "2024-10-16",
        "topic": "외부특강: 이종과 혼종 스포츠 산업의 미래",
        "speaker": "김화룡 교수(한체대)"
      },
      {
        "round": "4",
        "date": "2024-10-23",
        "topic": "e스포츠 대학리그 역사 소개",
        "speaker": "O.t.h.er (한신대 e스포츠 동아리)"
      },
      {
        "round": "5",
        "date": "2024-10-30",
        "topic": "e스포츠 선수의 기술과 신체성 그리고 심리",
        "speaker": "김동현"
      },
      {
        "round": "6",
        "date": "2024-11-06",
        "topic": "e스포츠 심판 특징분석",
        "speaker": "김기현"
      },
      {
        "round": "7",
        "date": "2024-11-13",
        "topic": "FC온라인 게임 경험자의 몰입도가 스포츠 참여에 미치는 영향",
        "speaker": "김준서"
      },
      {
        "round": "",
        "date": "2024-12-02",
        "topic": "영국 Nottingham Trent University 특별 세미나",
        "speaker": ""
      }
    ]
  }
];

/* --- 각 페이지 머리말 --------------------------------------------------- */
const PAGES = {
  seminar: { title:"E.C.Seminar" },
  history: { title:"소개" },
  research: { title:"학술 활동" },
  outreach: { title:"대외 활동" },
  members: { title:"랩 구성원" },
  qna: { title:"Q&A" }
};

// 전공 연혁 및 대외 협력 (2026.12 기준). 협약 발표와 체결, 과정 신설과 모집을 구분합니다.
const HISTORY = [
  { year:"2026.12", title:"대한장애인e스포츠연맹과의 업무협약 주관" },
  { year:"2026.04", title:"서울정진학교와 교육·문화 교류 협약 체결" },
  { year:"2024.11", title:"국립한국우진학교와 교류협력 협약 체결" },
  { year:"2024.10", title:"2025학년도 전기 석사·박사·석박사통합과정 신입생 모집" },
  { year:"2024.06", title:"영국 노팅엄 트렌트대학교와 학술교류협정 체결" },
  { year:"2023.12", title:"박사과정 신설 및 석·박사과정 신입생·편입생 모집 공고" },
  { year:"2022.10", title:"전공 교육과정 확대 계획 발표" },
  { year:"2022.02", title:"게임코치아카데미와 산학협력 협약 발표" },
  { year:"2021.11", title:"공학석사과정 신입생 모집 시작" },
  { year:"2021.09", title:"일반대학원 학과간협동과정 e스포츠융합전공 신설" }
];

const PROGRAMS = [];
const PUBLICATIONS = [];
const MEDIA = [];
const NEWS = [];
const CAMPUS = [];
const EXTERNAL = [];

/* --- 5. 랩 구성원 ------------------------------------------------------ */
/* photo: 사진 파일 경로(예: "images/kim.jpg"). 비워 두면 이름 첫 글자가 표시됩니다. */
const FACULTY = [
{"name":"김애영","profileUrl":"https://www.hs.ac.kr/hsProf/grad_gyeonggi/384/20210071/artclView.do","nameEn":"KIM AE-YOUNG","facultyGroup":"internal","role":"부교수","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"남세현","profileUrl":"https://www.hs.ac.kr/hsProf/grad_gyeonggi/384/20170011/artclView.do","nameEn":"NAM SE-HYEON","facultyGroup":"internal","role":"부교수","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"노승철","profileUrl":"https://www.hs.ac.kr/hsProf/grad_gyeonggi/384/20210027/artclView.do","nameEn":"NO SEUNG-CHEOL","facultyGroup":"internal","role":"부교수","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"안현","profileUrl":"https://www.hs.ac.kr/hsProf/grad_gyeonggi/384/20210024/artclView.do","nameEn":"AHN HYEON","facultyGroup":"internal","role":"부교수","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"이용걸","profileUrl":"https://www.hs.ac.kr/hsProf/grad_gyeonggi/384/20210023/artclView.do","nameEn":"LEE YONG-GEOL","facultyGroup":"internal","role":"부교수","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"김민정","nameEn":"KIM MIN-JEONG","facultyGroup":"external","role":"외래 교수진","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"김화룡","nameEn":"KIM HWA-RYONG","facultyGroup":"external","role":"겸임교수","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
{"name":"한근식","profileUrl":"https://www.hs.ac.kr/sce/11205/subview.do","nameEn":"HAN GEUN-SIK","facultyGroup":"external","role":"외래 교수진","photo":"","subjects":[],"profilePending":true,"profileSections":[]},
  { name:"최은경", nameEn:"CHOI EUN-KYUNG", role:"주임교수", photo:"",
    facultyGroup:"internal", subjects:[],
    field:"e스포츠 산업, 게임 리터러시, 장애인 스포츠 정책",
    email:"prof@example.ac.kr",
    intro:"e스포츠를 학문의 대상으로 다루는 일에 관심을 두고 있습니다.",
    bio:[
      "2024 한신대학교 e스포츠융합대학원 교수",
      "2020 ○○대학교 스포츠산업학과 박사",
      "2018 한국게임학회 정회원"
    ] }
];

const STUDENTS = [
  // 상세 이력은 이 구성원의 카드 안에서만 표시됩니다.
  {
    "name": "김동현",
    "nameEn": "KIM DONG-HYUN",
    "course": "박사과정",
    "photo": "assets/images/kim-donghyun.png",
  "photoFrame": [1106, 1422, 125, 991, 553],
    "intro": "",
    "profileSections": [
      {
        "title": "학력",
        "items": [
          {
            "date": "2025. 02. –",
            "text": "한신대학교 일반대학원 e스포츠융합(협) 박사과정"
          },
          {
            "date": "2022. 08. – 2025. 02.",
            "text": "한신대학교 일반대학원 e스포츠융합(협) 석사과정 졸업 (공학석사)"
          },
          {
            "date": "2016. 02. – 2020. 08.",
            "text": "컴퓨터공학부 학사 졸업"
          }
        ]
      },
      {
        "title": "교내 학술활동",
        "items": [
          {
            "date": "2026. 03.",
            "text": "‘경쟁형 게임의 ‘대리 게임’ 현상에 관한 탐색적 연구, Esports Convergence seminar"
          },
          {
            "date": "2025. 09.",
            "text": "‘한국의 e스포츠 대회 및 종목 현황 사례 분석’, 한신대학교, Esports Convergence seminar"
          },
          {
            "date": "2025. 03.",
            "text": "'저는 여자가 아닙니다.' 온라인 게임 내 여성 차별과 성별 위장 현상 연구 : 경쟁형 게임을 중심으로,  한신대학교, Esports Convergence seminar"
          },
          {
            "date": "2024. 09.",
            "text": "‘e스포츠 선수의 기술과 신체석 그리고 심리’, 한신대학교, Esports Convergence seminar"
          },
          {
            "date": "2024. 03.",
            "text": "‘장애인 e스포츠 참여의 의미와 한계 연구’, 한신대학교, Esports Convergence seminar"
          },
          {
            "date": "2023. 09.",
            "text": "‘한국 e스포츠 성장과 쇠퇴, 그리고 전망, 한신대학교’, Esports Convergence seminar"
          }
        ]
      },
      {
        "title": "대외 학술활동 및 연구 참여",
        "items": [
          {
            "date": "2026. 09. –",
            "text": "「2026년 장애인e스포츠 대회 개선 연구」, 연구보조원, 대한장애인체육회"
          },
          {
            "date": "2026. 05. 30.",
            "text": "“경쟁형 게임 내 대리게임 현상에 대한 비판적 고찰” 발표, 2026 한국게임학회 춘계학술발표대회(시흥, 한국공학대학교)"
          },
          {
            "date": "2026. 02. 21.",
            "text": "“온라인 게임 재화 현금 거래 현상에 관한 탐색적 연구” 발표, 디그라한국학회 제2회 정기학술대회(서울, 연세대학교)"
          },
          {
            "date": "2025. 11. 29.",
            "text": "“온라인 게임 재화 현금 거래(RMT) 현상에 관한 탐색적 연구: 게임인가, 노동인가?“ 발표, 2025 한국게임학회 추계학술발표대회(서울, 중앙대학교)"
          },
          {
            "date": "2025. 07. – 2025. 12.",
            "text": "「국제 e스포츠 종목 분류 체계 연구 및 ISO 표준 개발」 연구보조원, 콘텐츠진흥원"
          },
          {
            "date": "2025. 05. 24.",
            "text": "“비디오 게임 내 정치적 올바름에 관한 연구” 발표, 2025 한국게임학회 춘계학술발표대회(의왕, 계원예술대학교)"
          },
          {
            "date": "2024. 11. 30.",
            "text": "“The Impact of Physical Education Students’ Motivation to Participate in Esports on Their Perception of the Value of Esports” 발표, 2024 제1회 Esports International Conference: The Future of Immersive Media and Esports Generation(서울, Four Points Hotel&중앙대학교)"
          },
          {
            "date": "2024. 11. 30.",
            "text": "“A Study on the Effects of Positive Self-Review for Esports Athletes with Developmental Disabilities”, 연구참여, 2024 제1회 Esports International Conference: The Future of Immersive Media and Esports Generation(서울, Four Points Hotel & 중앙대학교)"
          },
          {
            "date": "2024. 06. 25.",
            "text": "“발달장애인 e스포츠 선수를 위한 긍정적 셀프리뷰 적용 효과 연구“ 발표, 2024 한국스포츠심리학회 연차학술대회(강원, 쏠비치 양양)"
          },
          {
            "date": "2024. 06. 01.",
            "text": "“시각장애인을 위한 모바일게임 UI 디자인 탐구“ 발표, 2024 한국게임학회 춘계학술발표대회(서울, 중앙대학교)"
          },
          {
            "date": "2024. 04. – 2024. 12.",
            "text": "「시각장애인 게임 접근성 개선방안 연구」 연구보조원, 한국콘텐츠진흥원"
          },
          {
            "date": "2023. 11. 25.",
            "text": "「지역축제 참여자의 게임 체험 참여 동기와 인식 조사 연구」 발표, 2023 한국게임학회 추계학술발표대회(서울, 서울여자대학교 50주년기념관)"
          },
          {
            "date": "2023. 06. 03.",
            "text": "「장애인의 게임 플레이와 자기효능감 탐구」 발표, 2023 한국게임학회 춘계학술발표대회(대전, KAIST 창의학습관)"
          },
          {
            "date": "2022. 04. – 2022. 12.",
            "text": "「장애인 게임 접근성 제고 방안 기초연구」 연구보조원, 한국콘텐츠진흥원"
          }
        ]
      },
      {
        "title": "논문",
        "items": [
          {
            "date": "2026. 08.",
            "text": "“쿠팡의 CSR 활동이 기업 이미지, 행동 의도에 미치는 영향 –장애인 e스포츠 팀 창단을 중심으로-.”, 한국특수체육학회지, 34(2), 45-58, 2026 (ISSN 2733-9831 (Online))"
          },
          {
            "date": "2025. 08.",
            "text": "“비디오 게임에 담긴 ‘정치적 올바름’에 대한 이용자의 댓글 분석.” 한국게임학회 논문지, 25(4), 95-104, 2025, 10.7583/JKGS.2025.25.4.95"
          },
          {
            "date": "2025. 02.",
            "text": "\"스포츠 전공 대학생의 e스포츠 참여 동기가 e스포츠 가치 인식에 미치는 영향.\" 국내석사학위논문 한신대학교 대학원, 김동현. 경기도"
          },
          {
            "date": "2023. 08.",
            "text": "\"장애인의 게임 플레이 숙련도가 사회적 자기효능감과 진로 결정 자기효능감에 미치는 영향.\" 한국게임학회 논문지, 23(4), 117-128, 2023, 10.7583/JKGS.2023.23.4.117"
          }
        ]
      },
      {
        "title": "수상",
        "items": [
          {
            "date": "2023. 06. 02. – 2023. 06. 03.",
            "text": "“장애인의 게임 플레이와 자기 효능감 탐구” 발표, 2023 춘계학술발표대회 한국게임학회(대전, KAIST 창의학습관),  우수발표상"
          },
          {
            "date": "2023. 11. 24. – 2023. 11. 25.",
            "text": "“지역 축제 참여자들의 게임 체험 참여 동기와 인식 조사 연구”, 2023 추계학술발표대회 한국게임학회(서울, 서울여자대학교 50주년기념관), 우수발표상"
          },
          {
            "date": "2024. 05. 31. – 2024. 06. 01.",
            "text": "“시각장애인을 위한 모바일 게임 UI 디자인 탐구”, 2024 춘계학술발표대회 한국게임학회(서울, 중앙대학교), 우수발표상"
          }
        ]
      },
      {
        "title": "경력",
        "items": [
          {
            "date": "2026. 08. –",
            "text": "대한장애인 e스포츠연맹 운영위원장"
          },
          {
            "date": "2026. 07. 22.",
            "text": "이천교육지원청 e스포츠 직무 실습 강의"
          },
          {
            "date": "2025. 02. –",
            "text": "한국관광대학교 e스포츠과 겸임교수, e스포츠 개론 강의, 종목 실습 강의, e스포츠 선수단 코치"
          },
          {
            "date": "2023. 12. 29. – 2024. 01. 18.",
            "text": "게임 접근성 테스터 훈련 강의, 한국장애인고용공단"
          },
          {
            "date": "2023. 10. 21.",
            "text": "2023 e스포츠 시대, 새로운 진로교육 강의, 강원특별자치도교육청진로교육원"
          },
          {
            "date": "2023. 02. – 2024. 12.",
            "text": "경기도 장애인 e스포츠 선수단 코치 및 협력 교사"
          },
          {
            "date": "2021. 02. – 2023. 02.",
            "text": "대한장애인e스포츠연맹 사무국 팀장 대회 운영 및 행정 업무"
          }
        ]
      }
    ]
  },
  {
  "name": "조민지",
  "nameEn": "JO MIN-JI",
  "course": "석·박사 통합과정",
  "photo": "assets/images/jo-min-ji.png",
  "photoFrame": [1105, 1424, 65, 904, 548],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2025",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 석·박사 통합과정"
        },
        {
          "date": "",
          "text": "광고홍보학과 학사 졸업"
        }
      ]
    },
    {
      "title": "교내 학술활동",
      "items": [
        {
          "date": "2026. 09.",
          "text": "게임 IP 소유권이 e스포츠 거버넌스에 미치는 영향에 관한 연구"
        },
        {
          "date": "2026. 03.",
          "text": "국내 e스포츠 팬의 소비 방식 및 문화"
        },
        {
          "date": "2025. 09.",
          "text": "지역 기반 e스포츠 인프라 경쟁: 한국 e스포츠 산업 발전의 기회인가? 위험인가?"
        }
      ]
    },
    {
      "title": "대외 학술활동",
      "items": [
        {
          "date": "2026. 07. – 2026. 12.",
          "text": "2026년 장애인e스포츠대회 개선 연구 프로젝트 보조연구원"
        },
        {
          "date": "2026. 06.",
          "text": "“온라인게임의 유명인 캐릭터 이용에 대한 규범과 제도의 한계” 2026 한국언론법학회 특별세미나(제주, 제주법학전문대학원)"
        },
        {
          "date": "2026. 05.",
          "text": "“국내 e스포츠 팬의 시기별 소비 행동 변화” 2026 춘계학술발표대회 한국게임학회(시흥, 한국공학대학교)"
        },
        {
          "date": "2025. 11.",
          "text": "“게임 IP 콜라보레이션의 상업적 성공과 규범적 딜레마: <배틀그라운드>를 중심으로”/2025 추계학술발표대회 한국게임학회(서울, 중앙대학교), 우수논문상"
        },
        {
          "date": "2024. 11.",
          "text": "\"The Time of Dog and Wolf\":The History of Collegiate eSports Leagues in Korea and Beyond the Dawn's Border.\" 2024 1st Esports International Conference, “The Future of Immersive Media and Esports Generation” (Seoul, Four Points Hotel&Chungang Univ.), 우수논문발표상"
        }
      ]
    },
    {
      "title": "경력 (교내)",
      "items": [
        {
          "date": "2026. 07. – 2026. 12.",
          "text": "한신대학교 제5회 총장배 e스포츠 과학챌린지 홍보 총괄",
          "status": "current"
        },
        {
          "date": "2025. 03. – 2025. 06.",
          "text": "한신대학교 제4회 총장배 e스포츠 과학챌린지 홍보팀 멘토"
        },
        {
          "date": "2024. 06. – 2025. 11.",
          "text": "한신 배리어프리 e스포츠 대회 총괄운영 및 홍보 담당"
        },
        {
          "date": "2024. 12.",
          "text": "한신대-Nottingham Trent University 대학 업무협약체결 특별 강연회 운영진"
        },
        {
          "date": "2024. 09. – 2024. 12.",
          "text": "한빛두드림 e스포츠 진로동아리 ‘O.E.O.E’ 대표, ‘최우수 동아리’ 수상"
        },
        {
          "date": "2024. 09. – 2024. 10.",
          "text": "한신대학교 지역상생 축제 별빛페스타 홍보이벤트팀 부팀장"
        },
        {
          "date": "2024. 06. – 2025. 06.",
          "text": "한신대학교 e스포츠 동아리 ‘O.t.h.er’ 홍보부장",
          "status": "former"
        },
        {
          "date": "2024. 03. – 2025. 12.",
          "text": "한신대학교 CTL 서포터즈"
        },
        {
          "date": "2024. 03. – 2024. 06.",
          "text": "한신대학교 제3회 총장배 e스포츠 과학챌린지 홍보 부팀장"
        },
        {
          "date": "2023. 09. – 2023. 10.",
          "text": "한신대학교 지역상생 축제 별빛페스타 이벤트팀"
        },
        {
          "date": "2023. 09. – 2023. 11.",
          "text": "제28회 한신영상광고제 고등학교 PR팀"
        }
      ]
    },
    {
      "title": "경력 (대외)",
      "items": [
        {
          "date": "2026. 08.",
          "text": "2026 전국장애인e스포츠대회 운영위원회"
        },
        {
          "date": "2026. 08.",
          "text": "제4회 강남구청장배 어울림 체육대회 휠리엑스 심판"
        },
        {
          "date": "2026. 07.",
          "text": "현화고등학교 2026 자율형 공립고 2.0 지역 연계 배움 나눔 한마당 전공 홍보 부스 기획 및 운영"
        },
        {
          "date": "2026. 06.",
          "text": "한신x정진 배리어프리 e스포츠 페스티벌 홍보 담당"
        },
        {
          "date": "2026. 05. –",
          "text": "[서울특별시 장애인체육회 e스포츠 클럽 「플레이브릿지」] 마케팅전략팀 팀장",
          "status": "current"
        },
        {
          "date": "2025. 12.",
          "text": "2025 국제 e스포츠 아이디어 공모전 3위"
        },
        {
          "date": "2025. 11. – 2025. 12.",
          "text": "2025 스포츠 AI인재 과정 수료"
        },
        {
          "date": "2025. 10.",
          "text": "중증중복 뇌병변장애인의 e스포츠 페스티벌 운영진"
        },
        {
          "date": "2025. 10.",
          "text": "국립재활원장배 재활체육대회 e스포츠 종목 심판"
        },
        {
          "date": "2025. 06. – 2025. 08.",
          "text": "2025 스포츠예비산업인재 과정 수료"
        },
        {
          "date": "2025. 07. – 2025. 09.",
          "text": "2025 인천 게임 아카데미 e스포츠 실무과정(스폰서십, 마케팅) 수료"
        },
        {
          "date": "2025. 04. – 2025. 06.",
          "text": "STN 미디어 홍보팀 인턴"
        },
        {
          "date": "2024. 12.",
          "text": "세마중학교 AI 강의 조교"
        },
        {
          "date": "2024. 11.",
          "text": "현화고등학교 주문형 강좌(AI) 조교"
        },
        {
          "date": "2024. 11.",
          "text": "제1회 하나나눔금융재단배 짱짱e게임대회 홍보 담당"
        },
        {
          "date": "2024. 11.",
          "text": "한국언론정보학회 가을철 정기학술대회 스태프"
        },
        {
          "date": "2024. 07. – 2024. 08.",
          "text": "울산시청자미디어센터 시청자사업팀/홍보 영상 제작 인턴"
        },
        {
          "date": "2024. 06.",
          "text": "제19회 대한민국 보조공학기기 박람회 e스포츠 보조기기 부스 운영 총괄"
        },
        {
          "date": "2023. 12. – 2024. 02.",
          "text": "에티버스러닝 GSP사업마케팅팀 인턴"
        }
      ]
    },
    {
      "title": "자격증",
      "items": [
        {
          "date": "2026. 08.",
          "text": "자동차운전면허 1종 보통"
        },
        {
          "date": "2025. 06.",
          "text": "한국사능력검정시험 1급"
        },
        {
          "date": "2022. 06.",
          "text": "국가공인 GTQ 1급"
        }
      ]
    }
  ]
},
  {
  "name": "이민규",
  "nameEn": "LEE MIN-GYU",
  "course": "석·박사 통합과정",
  "photo": "assets/images/lee-min-gyu.png",
  "photoFrame": [1106, 1422, 88, 915, 553],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2025",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 석·박사 통합과정"
        },
        {
          "date": "",
          "text": "사회학과, 미디어영상학과 학사 졸업"
        }
      ]
    },
    {
      "title": "교내 학술활동",
      "items": [
        {
          "date": "2026. 09.",
          "text": "E.C.Seminar (발표 제목 미기재)"
        },
        {
          "date": "2026. 03.",
          "text": "e스포츠 상설 경기장 문헌 탐색"
        },
        {
          "date": "2025. 09.",
          "text": "고령층 e스포츠의 잠재력과 한계"
        }
      ]
    },
    {
      "title": "대외 학술활동",
      "items": [
        {
          "date": "2026. 08.",
          "text": "대한장애인체육회 장애인 e스포츠 개선 연구 보조 연구원"
        },
        {
          "date": "2026. 05.",
          "text": "비디오 게임의 P2W와 P2F 공정 메커니즘에 대한 탐색적 연구. 게임학회"
        },
        {
          "date": "2025. 11.",
          "text": "비대칭 공포 게임의 원형 탐색: 《Dead by Daylight》와 술래잡기의 비교 분석을 중심으로.게임학회"
        },
        {
          "date": "2024. 11.",
          "text": "한국게임학회 \"The Time of Dog and Wolf\" : The History of Collegiate eSports Leagues in Korea and Beyond the Dawn's Border. e스포츠 대학리그에 관해 발표"
        }
      ]
    },
    {
      "title": "경력 (교내)",
      "items": [
        {
          "date": "2025. 08. – 2025. 12.",
          "text": "제2회 베리어 프리 e스포츠 대회 - 총괄 및 사회"
        },
        {
          "date": "2025. 03. – 2025. 06.",
          "text": "제4회 한신대 총장배 e스포츠 과학챌린지 - 방송팀"
        },
        {
          "date": "2024. 03. – 2024. 06.",
          "text": "제3회 한신대 총장배 e스포츠 과학챌린지 - 홍보팀장"
        },
        {
          "date": "2024. 03. – 2024. 06.",
          "text": "제1회 한신베리어프리 e스포츠 대회 - 총괄"
        },
        {
          "date": "2024. 03. – 2024. 06.",
          "text": "2024 보조기기박람회 e스포츠 체험전 부스 - 총괄"
        },
        {
          "date": "2024. 09. – 2024. 11.",
          "text": "한신대 대학리그 매니저"
        },
        {
          "date": "2024. 09.",
          "text": "한신대학교 한빛두드림 진로동아리 ‘O.E.O.E’"
        },
        {
          "date": "2024. 03. – 2024. 11.",
          "text": "한신대 e스포츠 동아리 임원"
        }
      ]
    },
    {
      "title": "경력 (대외)",
      "items": [
        {
          "date": "2026. 08.",
          "text": "2026 안산 e스포츠 페스티벌 - 운영 STAFF"
        },
        {
          "date": "2026. 08.",
          "text": "2026 전국장애인e스포츠대회 - 심판 및 운영"
        },
        {
          "date": "2026. 07.",
          "text": "강남구청장배 장애인 e스포츠대회 - 심판"
        },
        {
          "date": "2026. 06.",
          "text": "한신x정진 장애인 e스포츠 페스티벌 - 운영 및 사회"
        },
        {
          "date": "2026. 05. –",
          "text": "[서울특별시 장애인체육회 e스포츠 클럽 「플레이브릿지」] - 운영팀장",
          "status": "current"
        },
        {
          "date": "2025. 11.",
          "text": "제1회 뇌병변장애인 게임보조기기 활용 e스포츠 대회 “온(ON) : 게임으로 켜는 가능성” - 운영 및 사회보조"
        },
        {
          "date": "2025. 10.",
          "text": "중증중복 뇌병변장애인 e스포츠 페스티벌 - 운영 및 사회"
        },
        {
          "date": "2025. 09.",
          "text": "GAME ESPORTS SEOUL 2025 - GEN.G 부스 슈퍼 바이저"
        },
        {
          "date": "2025. 07. – 2025. 08.",
          "text": "인천테크노파크 - e스포츠 실무과정 B반 - 운영팀장"
        },
        {
          "date": "2025. 03. – 2025. 06.",
          "text": "STN 방송국 - 중계 연출 보조"
        },
        {
          "date": "2024. 11.",
          "text": "2024 EIC(Esports International Conference) - STAFF"
        },
        {
          "date": "2024. 11.",
          "text": "제1회 하나금융나눔재단배 짱짱e게임대회 - 운영 및 사회"
        },
        {
          "date": "2024. 07. – 2024. 09.",
          "text": "시청자미디어재단 - 경영지원부 인턴"
        },
        {
          "date": "2024. 01. – 2024. 03.",
          "text": "젠지 EMT 24-1 대회운영팀 - 방송 작가, 해설 담당"
        }
      ]
    },
    {
      "title": "자격증",
      "items": [
        {
          "date": "2024. 10.",
          "text": "한국사능력검정시험 1급"
        },
        {
          "date": "2024. 06.",
          "text": "사회조사분석사2급"
        },
        {
          "date": "2023. 09.",
          "text": "컴퓨터활용능력2급"
        },
        {
          "date": "2022. 05.",
          "text": "2종보통운전면허"
        }
      ]
    },
    {
      "title": "수상",
      "items": [
        {
          "date": "2025. 12.",
          "text": "국제 e스포츠 아이디어 공모전 - 3위 수상"
        }
      ]
    }
  ]
},
  {
  "name": "오병민",
  "nameEn": "OH BYEONG-MIN",
  "course": "석·박사 통합과정",
  "photo": "assets/images/oh-byeong-min-suit-framed.png",
  "photoFrame": [1106, 1422, 165, 916, 547],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2025 –",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 석·박사 통합과정"
        },
        {
          "date": "2018. 02.",
          "text": "경영학부 학사 졸업"
        }
      ]
    },
    {
      "title": "교내 학술활동",
      "items": [
        {
          "date": "2026. 03.",
          "text": "한국 e스포츠 선수의 은퇴와 경력 전환에 대한 비판적 고찰"
        },
        {
          "date": "2025. 09.",
          "text": "일본 e스포츠 대회 및 종목 사례 현황 분석"
        },
        {
          "date": "2025. 09.",
          "text": "동남아 e스포츠 대회 및 종목 사례 현황 분석"
        },
        {
          "date": "2025. 03.",
          "text": "e스포츠와 트랜스미디어_리그 오브 레전드 IP를 중심으로"
        }
      ]
    },
    {
      "title": "논문",
      "items": [
        {
          "date": "",
          "text": "오병민, 김화룡. (2026). 〈섀도우버스 월즈 비욘드〉 e스포츠 대회 참여 동기와 대회 참여 만족도가 충성도 및 구전의도에 미치는 영향. 한국게임학회 논문지, 26(4), 119-134. 10.7583/JKGS.2026.26.4.119"
        },
        {
          "date": "",
          "text": "오병민, 최은경. (2026). 일본 게임의 글로벌 e스포츠 진출 전략 : 아시안게임 사례를 중심으로. 한국게임학회 논문지, 26(1), 31-43. 10.7583/JKGS.2026.26.1.31"
        }
      ]
    },
    {
      "title": "학술대회",
      "items": [
        {
          "date": "",
          "text": "수집형 카드 게임 (CCG) 이용자의 게임 플레이 경험과 문화 연구 (디그라한국학회 제2회 정기학술대회)"
        },
        {
          "date": "",
          "text": "사회적 상호작용 기능이 추가된 온라인 CCG 유저의 게임 플레이 동기 분석 (한국게임학회 2025 추계 학술대회)"
        },
        {
          "date": "",
          "text": "아이치·나고야 아시안게임 e스포츠 종목 선정 결과 분석: 일본 개발사 게임을 중심으로 (한국게임학회 2025 춘계 학술대회)"
        },
        {
          "date": "",
          "text": "제 1회 e스포츠 국제 컨퍼런스 토론자 (토론 주제 : 실감 미디어와 e스포츠 세대의 미래)"
        }
      ]
    },
    {
      "title": "연구",
      "items": [
        {
          "date": "",
          "text": "2025 국제 e스포츠 종목 분류 체계 연구 및 ISO 표준 개발 (한국콘텐츠진흥원, 한국e스포츠협회, 보조연구원)"
        }
      ]
    },
    {
      "title": "저서",
      "items": [
        {
          "date": "",
          "text": "이진, 최은경, 오병민, 유진희, 최원재, 채지영, 심두보, 배기형, 정호재, 정수경, 홍지영, 정길화, 조영신, 박소정, 이성민, 곽동균, & 山本淨邦. (2025). 한류 101. 서울: 동국대학교 출판문화원."
        }
      ]
    },
    {
      "title": "경력",
      "items": [
        {
          "date": "2024 –",
          "text": "국제대학교 e스포츠학과 초빙교수"
        },
        {
          "date": "2021 – 2023",
          "text": "한국e스포츠협회 전략사업국 매니저"
        },
        {
          "date": "2017 – 2018",
          "text": "투네이션 소속 프로게이머 (하스스톤, 섀도우버스)"
        }
      ]
    },
    {
      "title": "자격증",
      "items": [
        {
          "date": "2024",
          "text": "e스포츠 지도자 자격증 B급"
        },
        {
          "date": "2021",
          "text": "e스포츠 심판 자격증 3급"
        },
        {
          "date": "2021",
          "text": "JLPT N1"
        }
      ]
    }
  ]
},
  {
  "name": "사요흔",
  "nameEn": "SHI YAOXIN",
  "course": "박사과정",
  "photo": "assets/images/shi-yaoxin.jpg",
  "photoFrame": [800, 1107, 145, 758, 409],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2018. 09. – 2022. 06.",
          "text": "한국어학과 학사 졸업"
        },
        {
          "date": "2022. 09. – 2024. 06.",
          "text": "한양대학교 국제대학원 한국학-한국어 교육 전공 졸업(국제학 석사)"
        },
        {
          "date": "2025. 03. –",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 박사과정"
        }
      ]
    },
    {
      "title": "경력 (교내)",
      "items": [
        {
          "date": "2020. 09. – 2021. 09.",
          "text": "베이징 제2외국어 대학교 학생회 사무처장"
        },
        {
          "date": "2023. 03. – 2024. 03.",
          "text": "한양대학교 중국인 학생회 사무처장"
        }
      ]
    },
    {
      "title": "경력 (대외)",
      "items": [
        {
          "date": "2020. 03. – 2020. 10.",
          "text": "‘산시 장안 경기(陝西長安競技)’프로축구 구단 통번역 인턴"
        },
        {
          "date": "2021. 09. – 2022. 03.",
          "text": "중국 최대 스포츠 신문 매체‘티탄주보(體壇週報)’인턴"
        },
        {
          "date": "2022. 02. – 2022. 03.",
          "text": "2022 베이징 동계올림픽 및 패럴림픽 자원봉사자"
        },
        {
          "date": "2025. 06.",
          "text": "상하이시 e스포츠협회 및 베이징시 스징산구 e스포츠협회 방문 통역 수행"
        }
      ]
    },
    {
      "title": "학술활동",
      "items": [
        {
          "date": "2025. 05. 23.",
          "text": "한국게임학회 춘계학술발표대회 발표---중국 대학 e스포츠 전공 분석: 지역분포, 교수진 및 과목 중심으로"
        },
        {
          "date": "2025. 11. 29.",
          "text": "한국게임학회 추계학술발표대회 발표---중국 e스포츠 시장 내 FIFA 시리즈와 MOBA 게임의 경쟁 구도에 관한 연구"
        },
        {
          "date": "2026. 02. 21.",
          "text": "DIGRA한국학회 제2회 정기학술대회 발표---e스포츠 팬의 동일시가소비 의도, 충성도에미치는 영향"
        },
        {
          "date": "2026. 05. 30.",
          "text": "한국게임학회 춘계학술발표대회 발표---스포츠 시뮬레이션 게임에서의 플레이어 서사 경험 연구"
        },
        {
          "date": "2026. 09. 19. – 2026. 09. 20.",
          "text": "China Digra 학술 발표대회 발표 예정---The Relationship Between Affective Motives and Esports Viewing Time among Korean and Chinese University Students 中韩大学生电子竞技观赛情绪动机与观看时长的关系研究"
        },
        {
          "date": "",
          "text": "사요흔, 김화룡. (2026). e스포츠 팬의 동일시가 소비 의도, 충성도에 미치는 영향. 한국사회체육학회지, 104, 189-205. 10.51979/KSSLS.2026.04.104.189"
        }
      ]
    }
  ]
},
  {
  "name": "이중기",
  "nameEn": "LEE JUNG-GI",
  "course": "석사과정",
  "photo": "assets/images/lee-jung-gi-framed.png",
  "photoFrame": [1086, 1448, 154, 901, 534],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2026",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 석사과정"
        },
        {
          "date": "",
          "text": "컴퓨터공학부 학사 졸업"
        }
      ]
    },
    {
      "title": "교내 학술활동",
      "items": [
        {
          "date": "2026. 03.",
          "text": "e스포츠에서의 인지 반응 속도와 스킬 메커니즘 간의 상관관계 분석."
        },
        {
          "date": "2026. 09.",
          "text": "Esports Gambilng 랜덤 박스가 마땅히 위법이라 할 수 있는 부분은 어디까지 인가."
        }
      ]
    },
    {
      "title": "대외 학술활동",
      "items": [
        {
          "date": "2026. 08.",
          "text": "대한장애인체육회 장애인 e스포츠 개선 연구 보조 연구원"
        },
        {
          "date": "2026. 05.",
          "text": "한국게임학회 ‘페이커의 리그오브레전드 스킬 회피와 반응 기반 회피 분석‘ 반응속도와 인지적 예측에 관한 발표"
        },
        {
          "date": "2025. 05.",
          "text": "한국디지털콘텐츠학회 ‘리그오브레전드 게임 로그 기반 대리게임 탐지 모델 설계’ 발표"
        },
        {
          "date": "2024. 11.",
          "text": "한국게임학회 \"The Time of Dog and Wolf\" : The History of Collegiate eSports Leagues in Korea and Beyond the Dawn's Border. e스포츠 대학리그에 관해 발표"
        }
      ]
    },
    {
      "title": "경력 (교내)",
      "items": [
        {
          "date": "2026. 06. – 2026. 07.",
          "text": "화성 오산 디지털토핑 보조 강사"
        },
        {
          "date": "2025. 12.",
          "text": "제2회 한신배리어프리 e스포츠 과학 챌린지 대회 운영, 심판"
        },
        {
          "date": "2025. 09. – 2025. 11.",
          "text": "2025 KeSPA e스포츠 대학리그 한신대학교 대표팀 지도자"
        },
        {
          "date": "2025. 03. – 2025. 06.",
          "text": "한신대학교 제4회 총장배 e스포츠 과학챌린지 운영진"
        },
        {
          "date": "2024. 12.",
          "text": "한신대-Nottingham Trent University 업무협약체결 특별 강연회 행사 운영"
        },
        {
          "date": "2024. 11.",
          "text": "한신대학교 커리어로드맵 경진대회"
        },
        {
          "date": "2024. 09. – 2024. 11.",
          "text": "2024 KeSPA e스포츠 대학리그 한신대학교 대표팀 주장"
        },
        {
          "date": "2024. 09.",
          "text": "한신대학교 한빛두드림 진로동아리 ‘O.E.O.E’"
        },
        {
          "date": "2024. 09.",
          "text": "한신대학교 AI 활용 강의 보조 강사"
        },
        {
          "date": "2024. 06.",
          "text": "한신대학교 e스포츠 배리어프리 운영"
        },
        {
          "date": "2024. 03. – 2024. 06.",
          "text": "한신대학교 제3회 총장배 e스포츠 과학챌린지 기획 및 해설"
        },
        {
          "date": "2024. 03. – 2025. 08.",
          "text": "한신대학교 e스포츠 동아리 “O.t.h.er” 총무"
        },
        {
          "date": "2021. 08. – 2021. 09.",
          "text": "2021 e스포츠 대학리그 LOL 주장"
        },
        {
          "date": "2021. 06. – 2021. 07.",
          "text": "2021 대학리그 : 배틀아카데미아"
        },
        {
          "date": "2019. 04. – 2019. 04.",
          "text": "Yeah Asia 대학리그"
        }
      ]
    },
    {
      "title": "경력 (대외)",
      "items": [
        {
          "date": "2026. 08.",
          "text": "대한장애인 체육회 전국 장애인 e스포츠 대회 심판 보조"
        },
        {
          "date": "2026. 07. – 2026. 08.",
          "text": "정진학교 e스포츠 강사 활동"
        },
        {
          "date": "2026. 07.",
          "text": "강남구청장배 장애인 e스포츠대회 심판"
        },
        {
          "date": "2026. 06.",
          "text": "한신x정진 배리어프리 운영 및 심판"
        },
        {
          "date": "2026. 05. –",
          "text": "[서울특별시 장애인체육회 e스포츠 클럽 「플레이브릿지」] 닌텐도 스위치 스포츠 볼링, 리그 오브 레전드 지도자",
          "status": "current"
        },
        {
          "date": "2025. 11.",
          "text": "구로뇌병변장애인비전센터 도전은 ON, 한계는 OFF 중증뇌병변장애인게임보조기기 활용 e스포츠대회 진행 보조"
        },
        {
          "date": "2024. 12.",
          "text": "세마중학교 AI캠프 보조강사"
        },
        {
          "date": "2024. 11.",
          "text": "2024 EIC(Esports International Conference) 스태프"
        },
        {
          "date": "2024. 11.",
          "text": "제1회 하나금융나눔재단배 짱짱e게임대회 행사 진행"
        },
        {
          "date": "2024. 06.",
          "text": "한국우진학교 e스포츠 진로코너 진행"
        },
        {
          "date": "2021. 10.",
          "text": "2021 전라남도 직장인 e스포츠 대회 스타크래프트 부문 심판"
        },
        {
          "date": "2021. 10.",
          "text": "2021 KPS 카트라이더 대회 심판"
        },
        {
          "date": "2021. 10.",
          "text": "2021 곡성 심청축제 e스포츠 체험 부스 스태프"
        },
        {
          "date": "2021. 08.",
          "text": "제2회 광주e스포츠오픈대회 LOL 주장"
        },
        {
          "date": "2019 – 2020",
          "text": "Afreeca Freecs 프로게이머 연습생"
        },
        {
          "date": "2019. 10.",
          "text": "2019 인천 한중e스포츠대회 대표"
        },
        {
          "date": "2019. 07.",
          "text": "2019 제 11회 대통령배 아마추어 e스포츠 대회 전남대표"
        },
        {
          "date": "2019. 04.",
          "text": "Yeah Asia 대학리그 대표"
        }
      ]
    },
    {
      "title": "수상",
      "items": [
        {
          "date": "2026. 05.",
          "text": "‘페이커의 리그오브레전드 스킬 회피와 반응 기반 회피 분석‘ 반응속도와 인지적 예측에 관한 발표 한국게임학회 발표상 수상"
        },
        {
          "date": "2024. 11.",
          "text": "\"The Time of Dog and Wolf\":The History of Collegiate eSports Leagues in Korea and Beyond the Dawn's Border. e스포츠 대학리그에 관해 발표. 제1회 e스포츠 국제학술대회 우수논문발표팀 수상"
        },
        {
          "date": "2024. 11.",
          "text": "한신대학교 커리어로드맵 경진대회 최우수상"
        },
        {
          "date": "2021. 08. – 2021. 09.",
          "text": "2021 e스포츠 대학리그 우승(문화체육관광부장관상수상)"
        },
        {
          "date": "2021. 06. – 2021. 07.",
          "text": "2021 대학리그 : 배틀아카데미아 우승"
        },
        {
          "date": "2021. 08.",
          "text": "제2회 광주e스포츠오픈대회 우승"
        },
        {
          "date": "2019. 10. – 2019. 12.",
          "text": "2019 인천 한중e스포츠대회 한중전 우승"
        },
        {
          "date": "2019. 04.",
          "text": "Yeah Asia 대학리그 우승"
        }
      ]
    }
  ]
},
{
  "name": "김동환",
  "nameEn": "KIM DONG-HWAN",
  "course": "석·박사 통합과정",
  "photo": "assets/images/kim-dong-hwan.png",
  "photoFrame": [1065, 1420, 105, 897, 530],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2026",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 석·박사 통합과정"
        },
        {
          "date": "",
          "text": "경제학과 학사 졸업"
        }
      ]
    },
    {
      "title": "교내 학술활동",
      "items": [
        {
          "date": "2026. 09.",
          "text": "e스포츠는 왜 IOC가 요구하는 조직 형태를 끝내 갖추지 못하는가"
        },
        {
          "date": "2026. 03.",
          "text": "e스포츠 전문 교육의 실태와 한계 분석"
        },
        {
          "date": "2024. 09.",
          "text": "e스포츠의 e는 엘리트인가요?"
        }
      ]
    },
    {
      "title": "학술활동 (교외)",
      "items": [
        {
          "date": "2026. 08.",
          "text": "대한장애인체육회 장애인 e스포츠 개선 연구 보조 연구원"
        },
        {
          "date": "2026. 05.",
          "text": "한국게임학회 e스포츠 실무 중심 교육의 실태와 발전 방향 연구\" 2026 춘계학술발표대회한국게임학회(시흥, 한국공학대학교)"
        },
        {
          "date": "2025. 12.",
          "text": "중증 뇌병변 장애인 게임 보조기기 운동성 효과 검증 연구 보조 연구원"
        },
        {
          "date": "2024. 11.",
          "text": "한국게임학회 \"The Time of Dog and Wolf\" : The History of Collegiate eSports Leagues in Korea and Beyond the Dawn's Border. e스포츠 대학리그에 관해 발표"
        }
      ]
    },
    {
      "title": "경력 (교내)",
      "items": [
        {
          "date": "2025. 12.",
          "text": "제2회 한신배리어프리 e스포츠 과학 챌린지 대회 운영, 심판"
        },
        {
          "date": "2025. 09.",
          "text": "2025 Kespa e스포츠 대학리그 한신대학교 대표팀 코치"
        },
        {
          "date": "2025. 03. ~ 2025. 06.",
          "text": "한신대학교 제4회 총장배 e스포츠 과학챌린지 운영진"
        },
        {
          "date": "2024. 12.",
          "text": "한신대-Nottingham Trent University 업무협약체결 특별 강연회 행사 운영"
        },
        {
          "date": "2024. 11.",
          "text": "한신대학교 커리어로드맵 경진대회 참가"
        },
        {
          "date": "2024. 09.",
          "text": "2024 Kespa e스포츠 대학리그 한신대학교 대표팀 선수"
        },
        {
          "date": "2024. 09.",
          "text": "한신대학교 한빛두드림 진로동아리 ‘O.E.O.E’ 팀원"
        },
        {
          "date": "2024. 09.",
          "text": "한신대학교 AI 활용 강의 보조 강사"
        },
        {
          "date": "2024. 07.",
          "text": "한신대학교 제1회 e스포츠 배리어프리 운영"
        },
        {
          "date": "2024. 03. ~ 2024. 06.",
          "text": "한신대학교 제3회 총장배 e스포츠 과학챌린지 해설"
        },
        {
          "date": "2024. 03. ~ 2024. 12.",
          "text": "한신대학교 e스포츠 동아리 ‘O.t.h.er’ 부회장"
        }
      ]
    },
    {
      "title": "경력 (교외)",
      "items": [
        {
          "date": "",
          "text": "‘플레이 브릿지’ 대표",
          "status": "current"
        },
        {
          "date": "2026. 08.",
          "text": "대한장애인 체육회 전국 장애인 e스포츠 대회 심판 보조"
        },
        {
          "date": "2026. 07.",
          "text": "강남구청장배 장애인 e스포츠대회 심판"
        },
        {
          "date": "2026. 07.",
          "text": "CUBE CHAMPIONS FC온라인 대회 운영"
        },
        {
          "date": "2026. 06.",
          "text": "한신x정진 배리어프리 운영 및 심판"
        },
        {
          "date": "2026. 06.",
          "text": "고령장애 여가재활 게임 연구 보조강사"
        },
        {
          "date": "2026. 06.",
          "text": "현화고등학교 2026 자율형 공립고 2.0 지역 연계 배움 나눔 한마당 전공 홍보 부스 진행 보조"
        },
        {
          "date": "2026. 05.",
          "text": "[서울특별시 장애인체육회 e스포츠 클럽 「플레이브릿지」] 대표"
        },
        {
          "date": "2026. 04.",
          "text": "국민체육진흥공단 스포츠산업 창업지원사업 선정"
        },
        {
          "date": "2026. 01.",
          "text": "COOL Overwatch 대회 운영"
        },
        {
          "date": "2026. 01.",
          "text": "2026 카운터스트라이크 온라인 대운동회 청백전 심판"
        },
        {
          "date": "2025. 12.",
          "text": "국제 e스포츠 아이디어 공모전 출전"
        },
        {
          "date": "2025. 12.",
          "text": "제2회 종로구 시각장애인센터 시각장애인 e스포츠대회 심판"
        },
        {
          "date": "2025. 11.",
          "text": "고령장애인 게임 워크샵 보조요원"
        },
        {
          "date": "2025. 11.",
          "text": "구로뇌병변장애인비전센터 도전은 ON, 한계는 OFF 중증뇌병변장애인게임보조기기 활용 e스포츠대회 진행 보조"
        },
        {
          "date": "2025. 10.",
          "text": "중증중복 뇌병변장애인 e스포츠 페스티벌 닌텐도 스위치 볼링 진행 요원"
        },
        {
          "date": "2025. 09.",
          "text": "GGU Challenger’s Cup Valorant 대회 운영"
        },
        {
          "date": "2025. 08.",
          "text": "2025 페어플레이 은평 리그오브레전드 관전 피드백"
        },
        {
          "date": "2025. 08.",
          "text": "협곡의 에언자 Leagur of Legends 대회 운영"
        },
        {
          "date": "2025. 07. ~ 2025. 09.",
          "text": "인천 게임 아카데미 e스포츠 실무과정(대회기획, 방송제작)수료"
        },
        {
          "date": "2025. 06.",
          "text": "한국우진학교 e스포츠 체험 코너 진행"
        },
        {
          "date": "2025. 05.",
          "text": "스포츠AI인재과정 교육 수료"
        },
        {
          "date": "2025. 05.",
          "text": "스포츠데이터사이언스 과정 교육 수료"
        },
        {
          "date": "2025. 05.",
          "text": "2026 아시아육상선수권대회 STN 미디어 대학생 서포터즈"
        },
        {
          "date": "2025. 05.",
          "text": "체육시설안전관리과정 교육 수료"
        },
        {
          "date": "2025. 04.",
          "text": "국민체력100 대국민 체력증진 운동 교육 수료"
        },
        {
          "date": "2025. 04.",
          "text": "2025 은평대전 e스포츠학과 멘토"
        },
        {
          "date": "2025. 02.",
          "text": "에듀테크 스포츠 수업의 이해와 활용 교육 수료"
        },
        {
          "date": "2024. 12.",
          "text": "세마중학교 AI캠프 보조강사"
        },
        {
          "date": "2024. 11.",
          "text": "2024 EIC(Esports International Conference) 스태프"
        },
        {
          "date": "2024. 11.",
          "text": "제1회 하나금융나눔재단배 짱짱e게임대회 행사 스태프"
        },
        {
          "date": "2024. 10.",
          "text": "제1회 종로구 시각장애인센터 시각장애인 e스포츠 대회 심판"
        },
        {
          "date": "2024. 11.",
          "text": "2024 한국언론정보학회 가을철 정기학술대회 스태프"
        },
        {
          "date": "2024. 08.",
          "text": "2024 GEN.G ESPORTS CAMPUS CLASH 대학생 최강자전 리그오브레전드 참가"
        },
        {
          "date": "2024. 07.",
          "text": "LOL TIME NO SEE League of Legens 대회 운영"
        },
        {
          "date": "2024. 06.",
          "text": "한국우진학교 e스포츠 진로 코너 진행"
        },
        {
          "date": "2024. 05. ~ 2026. 08.",
          "text": "전국 e스포츠 방송제작 연합동아리 ‘CUBE’ 운영팀"
        },
        {
          "date": "2024. 05.",
          "text": "2024 한국언론정보학회 봄철 정기학술대회 스태프"
        },
        {
          "date": "2021. 10.",
          "text": "2021 전라남도 직장인 e스포츠 대회 스타크래프트 부문 심판"
        },
        {
          "date": "2021. 10.",
          "text": "2021 KPS 카트라이더 대회 심판"
        },
        {
          "date": "2020. 11.",
          "text": "Kespa Global e-sports camp 참가"
        },
        {
          "date": "2021. 06. ~ 2021. 07.",
          "text": "2021 대학리그: 배틀아카데미아 리그오브레전드 CTU Logos 참가"
        }
      ]
    },
    {
      "title": "수상",
      "items": [
        {
          "date": "2025. 12.",
          "text": "국제 e스포츠 아이디어 공모전 ‘3위’ 수상"
        },
        {
          "date": "2025. 11.",
          "text": "한신대학교 창업경진대회 ‘장려상’ 수상"
        },
        {
          "date": "2025. 10.",
          "text": "한신대학교 경력개발로드맵 ‘최우수상’ 수상"
        },
        {
          "date": "2024. 11.",
          "text": "한신대학교 커리어로드맵 경진대회 ‘최우수상’ 수상"
        },
        {
          "date": "2024. 11.",
          "text": "한국게임학회 추계학술발표대회 ‘우수논문발표상’ 수상"
        },
        {
          "date": "2024. 12.",
          "text": "한빛두드림 진로동아리 O.E.O.E ‘최우수상’ 수상"
        },
        {
          "date": "2021. 07.",
          "text": "제1회 광주 e스포츠 오픈대회 ‘3위’ 수상"
        }
      ]
    }
  ]
},
{
  "name": "양해랑",
  "nameEn": "YANG HAE-RANG",
  "course": "석·박사 통합과정",
  "photo": "assets/images/yang-hae-rang-suit.png",
  "photoFrame": [1086, 1448, 100, 821, 539],
  "profileSections": [
    {
      "title": "학력",
      "items": [
        {
          "date": "2026. 03. ~",
          "text": "한신대학교 일반대학원 e스포츠융합(협) 석·박사 통합과정"
        },
        {
          "date": "2022. 03. ~ 2026. 02.",
          "text": "컴퓨터공학부 학사 졸업"
        }
      ]
    },
    {
      "title": "교내 학술활동",
      "items": [
        {
          "date": "2026. 09.",
          "text": "게임 내 유해행동과 제재의 사각지대"
        },
        {
          "date": "2026. 03.",
          "text": "Post-MOBA로서 포켓몬 유나이트의 한계: 기존 MOBA 장르의 성공조건 비교를 중심으로"
        },
        {
          "date": "2024. 09.",
          "text": "e스포츠의 e는 엘리트인가요?"
        }
      ]
    },
    {
      "title": "학술활동 (교외)",
      "items": [
        {
          "date": "2026. 05.",
          "text": "“Post-MOBA로서 포켓몬 유나이트의 한계: 기존 MOBA 장르의 성공조건 비교를 중심으로” 2026 춘계학술발표대회 한국게임학회(시흥, 한국공학대학교)"
        },
        {
          "date": "",
          "text": "“비컨 기반 무자각 인증을 통한 e스포츠 대리 게임 탐지 가능성 탐색” 2025년도 한국디지털콘텐츠학회 하계종합학술대회 및 대학생논문경진대회(제주, 오션스위츠 호텔)"
        },
        {
          "date": "2024. 11.",
          "text": "\"The Time of Dog and Wolf\":The History of Collegiate eSports Leagues in Korea and Beyond the Dawn's Border.\" 2024 1st Esports International Conference, “The Future of Immersive Media and Esports Generation” (Seoul, Four Points Hotel&Chungang Univ.), 우수논문발표상"
        }
      ]
    },
    {
      "title": "경력 (교내)",
      "items": [
        {
          "date": "2026. 06. ~ 2026. 07.",
          "text": "2026 화성오산 디지털 토핑교육 바이브코딩 보조강사"
        },
        {
          "date": "2025. 03. ~ 2025. 06.",
          "text": "한신대학교 제4회 총장배 e스포츠 과학챌린지 MC"
        },
        {
          "date": "2025. 09. ~ 2025. 11.",
          "text": "2025 e스포츠 대학리그 League of Legends 한신대학교 감독"
        },
        {
          "date": "2024. 06. ~ 2025. 11.",
          "text": "한신 배리어프리 e스포츠 대회 진행위원"
        },
        {
          "date": "2024. 12.",
          "text": "한신대-Nottingham Trent University 대학 업무협약체결 특별 강연회 MC"
        },
        {
          "date": "2024. 09. ~ 2024. 12.",
          "text": "한빛두드림 e스포츠 진로동아리 ‘O.E.O.E’ 부대표, ‘최우수 동아리’ 수상"
        },
        {
          "date": "2024. 08.",
          "text": "2024 GEN.G ESPORTS CAMPUS CLASH 대학생 최강자전 League of Legends 8강(감독)"
        },
        {
          "date": "2024. 03. ~ 2024. 11.",
          "text": "2024 e스포츠 대학리그 League of Legends 한신대학교 감독"
        },
        {
          "date": "2024. 03. ~ 2025. 03.",
          "text": "한신대학교 e스포츠 동아리 ‘O.t.h.er’ 회장"
        },
        {
          "date": "2024. 03. ~ 2024. 06.",
          "text": "한신대학교 제3회 총장배 e스포츠 과학챌린지 총괄"
        }
      ]
    },
    {
      "title": "경력 (교외)",
      "items": [
        {
          "date": "2026. 09. ~ 2026. 11.",
          "text": "2026 스포츠에이전트 지도사 자격과정 교육 콘텐츠 제작 프로젝트 인턴"
        },
        {
          "date": "2026. 08.",
          "text": "2026 전국장애인e스포츠대회 운영위원회"
        },
        {
          "date": "2026. 08.",
          "text": "제4회 강남구청장배 어울림 체육대회 휠리엑스 심판"
        },
        {
          "date": "2026. 06.",
          "text": "한신x정진 배리어프리 e스포츠 페스티벌 진행위원"
        },
        {
          "date": "2025. 10.",
          "text": "2025 한국여성커뮤니케이션학회 가을철 정기학술대회 스태프"
        },
        {
          "date": "2025. 05.",
          "text": "2025 구미 아시아육상경기대회 대학생 기자단"
        },
        {
          "date": "2025. 05.",
          "text": "2025 은평대전 대학생 멘토"
        },
        {
          "date": "2025. 04.",
          "text": "2025 한국여성커뮤니케이션학회 봄철 정기학술대회 스태프"
        },
        {
          "date": "2024. 11.",
          "text": "2024 EIC(Esports International Conference) 스태프"
        },
        {
          "date": "2024. 11.",
          "text": "제1회 하나나눔금융재단배 짱짱e게임대회 진행위원"
        },
        {
          "date": "2024. 11.",
          "text": "2024 한국언론정보학회 추계 정기학술대회 스태프"
        },
        {
          "date": "2024. 10.",
          "text": "2024 제1회 시각장애인 e스포츠 경기대회 스태프"
        },
        {
          "date": "2024. 08.",
          "text": "2024 한국우진학교 진로직업체험주간운영 e스포츠 관련 스태프"
        },
        {
          "date": "2024. 07.",
          "text": "2024 제5회 은평구 청소년 e스포츠 대회 ‘페어플레이 은평’ 관전 피드백 코치"
        },
        {
          "date": "2024. 05.",
          "text": "2024 한국언론정보학회 춘계 학술대회 스태프"
        },
        {
          "date": "2021. 10.",
          "text": "2021 전라남도 직장인 e스포츠 대회 스타크래프트 부분 진행위원"
        },
        {
          "date": "2021. 10.",
          "text": "2021 KeG 예선 진행위원"
        },
        {
          "date": "2021. 10.",
          "text": "2021 KPS 카트라이더 대회 진행위원"
        },
        {
          "date": "2021. 10.",
          "text": "2021 곡성 심청축제 e스포츠 체험 부스 진행위원"
        },
        {
          "date": "2020. 11.",
          "text": "2020 KeG 예선 진행위원"
        },
        {
          "date": "2020. 10.",
          "text": "2020Yesports HaLOLween Party – Worlds 결승 중계진"
        },
        {
          "date": "2020. 10.",
          "text": "2021 전남 게임 가족캠프 진행위원"
        },
        {
          "date": "2020. 10.",
          "text": "2020 온라인 전남 게임 가족캠프 진행위원"
        }
      ]
    },
    {
      "title": "수상",
      "items": [
        {
          "date": "2024. 12.",
          "text": "한신대학교 한빛두드림 진로동아리 O.E.O.E 최우수상"
        },
        {
          "date": "2024. 11.",
          "text": "한국게임학회 추계학술발표대회 우수논문발표상"
        },
        {
          "date": "2011. 10.",
          "text": "제12회 동대문구청장기 및 협회장기 태권도 대회 라이트급 금메달"
        },
        {
          "date": "2011. 06.",
          "text": "제10회 대한민국사범회장기 전국태권도 대회 라이트급 은메달"
        }
      ]
    },
    {
      "title": "자격증",
      "items": [
        {
          "date": "",
          "text": "스포츠경영관리사"
        },
        {
          "date": "",
          "text": "e스포츠 지도자(C급, 한국e스포츠협회)"
        },
        {
          "date": "",
          "text": "자동차운전면허 2종 보통"
        },
        {
          "date": "",
          "text": "태권도 3단"
        }
      ]
    }
  ]
},
{
  "name": "이세하",
  "nameEn": "LEE SE-HA",
  "course": "박사과정",
  "admission": "",
  "photo": "",
  "profilePending": true,
  "profileSections": [
    {
      "title": "학력",
      "items": []
    },
    {
      "title": "경력",
      "items": []
    }
  ]
},
{
  "name": "허윤정",
  "nameEn": "HEO YUN-JEONG",
  "course": "박사과정",
  "admission": "2024년 1학기",
  "photo": "",
  "profilePending": true,
  "profileSections": [
    {
      "title": "학력",
      "items": []
    },
    {
      "title": "경력",
      "items": []
    }
  ]
},
{
  "name": "이평호",
  "nameEn": "LEE PYEONG-HO",
  "course": "박사과정",
  "admission": "2026년 1학기",
  "photo": "",
  "profilePending": true,
  "profileSections": [
    {
      "title": "학력",
      "items": []
    },
    {
      "title": "경력",
      "items": []
    }
  ]
},
{
  "name": "김기현",
  "nameEn": "KIM GI-HYEON",
  "course": "박사과정",
  "admission": "2025년 1학기",
  "photo": "",
  "profilePending": true,
  "profileSections": [
    {
      "title": "학력",
      "items": []
    },
    {
      "title": "경력",
      "items": []
    }
  ]
},
{
  "name": "이승연",
  "nameEn": "LEE SEUNG-YEON",
  "course": "석·박사 통합과정",
  "admission": "2024년 1학기",
  "photo": "",
  "profilePending": true,
  "profileSections": [
    {
      "title": "학력",
      "items": []
    },
    {
      "title": "경력",
      "items": []
    }
  ]
},
{
  "name": "유동구",
  "nameEn": "YU DONG-GU",
  "course": "석사과정",
  "admission": "2026년 1학기",
  "photo": "",
  "profilePending": true,
  "profileSections": [
    {
      "title": "학력",
      "items": []
    },
    {
      "title": "경력",
      "items": []
    }
  ]
},
  { name:"박○○", nameEn:"PARK ○○", course:"학부 연구생", photo:"",
    interest:"게임 리터러시 교육 프로그램" },
  { name:"최○○", nameEn:"CHOI ○○", course:"학부 연구생", photo:"",
    interest:"대학 e스포츠 리그 운영" }
];
/* --- 졸업생 ------------------------------------------------------------ */
/* course 에는 "2026 석사 졸업" 처럼 연도와 학위를,
   now 에는 현재 소속이나 하는 일을 적으시면 됩니다. */
const ALUMNI = [
  { name:"정○○", nameEn:"JEONG ○○", course:"2026 석사 졸업", photo:"",
    now:"○○e스포츠협회 연구원",
    intro:"대학 e스포츠 리그의 운영 구조를 주제로 학위논문을 썼습니다.",
    bio:[
      "2026 한신대학교 e스포츠융합대학원 석사 졸업",
      "2025 한국게임학회 추계학술대회 발표",
      "2024 한신대학교 e스포츠융합대학원 입학"
    ] },
  { name:"강○○", nameEn:"KANG ○○", course:"2025 석사 졸업", photo:"",
    now:"○○게임즈 데이터 분석팀",
    intro:"", bio:[] }
];

/* --- 6. Q&A ------------------------------------------------------------ */
/* --- 협력 기관 (페이지 맨 아래 흐르는 띠) -------------------------------- */
/* logo 를 비워 두면 이름이 글자로 나옵니다. url 이 있으면 눌러서 이동합니다. */
const PARTNERS_LABEL = "FAMILY SITE";
// 후원기관이 추가되면 아래 목록에 { name:"기관명", logo:"사진 경로", url:"홈페이지 주소" }를 추가하세요.
// logo와 url은 준비되었을 때 입력하면 됩니다. 빈 값이면 기관명만 표시합니다.
// logoCrop는 원본을 수정하지 않고 화면에 표시할 로고 영역(x, y, 너비, 높이)을 지정합니다.
const PARTNERS = [
  {
    "name": "PLAYBRIDGE",
    "logo": "assets/images/partners/playbridge.png",
    "url": "",
    "logoSize": [
      1500,
      1500
    ],
    "logoCrop": [
      58,
      561,
      1375,
      365
    ]
  },
  {
    "name": "한신대학교",
    "logo": "assets/images/partners/hanshin.png",
    "url": "",
    "logoSize": [
      1314,
      282
    ],
    "logoCrop": [
      4,
      2,
      1307,
      276
    ]
  },
  {
    "name": "DiGRA Korea",
    "logo": "assets/images/partners/digra-korea.png",
    "url": "",
    "logoSize": [
      2048,
      1086
    ],
    "logoCrop": [
      66,
      73,
      1916,
      925
    ]
  },
  {
    "name": "Esports Research Network",
    "logo": "assets/images/partners/ern.png",
    "url": "",
    "logoSize": [
      559,
      258
    ],
    "logoCrop": [
      0,
      0,
      559,
      258
    ]
  },
  {
    "name": "Nottingham Trent University",
    "logo": "assets/images/partners/nottingham-trent.jpg",
    "url": "",
    "logoSize": [
      1209,
      800
    ],
    "logoCrop": [
      202,
      278,
      804,
      244
    ]
  },
  {
    "name": "한국게임학회",
    "logo": "assets/images/partners/korea-game-society.png",
    "url": "",
    "logoSize": [
      2167,
      726
    ],
    "logoCrop": [
      0,
      45,
      2167,
      617
    ]
  },
  {
    "name": "한국방송학회",
    "logo": "assets/images/partners/korean-broadcasting.png",
    "url": "",
    "logoSize": [
      290,
      290
    ],
    "logoCrop": [
      22,
      16,
      246,
      244
    ]
  },
  {
    "name": "한국스포츠엔터테인먼트법학회",
    "logo": "assets/images/partners/sports-entertainment-law.png",
    "url": "",
    "logoSize": [
      598,
      172
    ],
    "logoCrop": [
      0,
      0,
      598,
      172
    ]
  },
  {
    "name": "한국언론법학회",
    "logo": "assets/images/partners/media-law.png",
    "url": "",
    "logoSize": [
      1706,
      922
    ],
    "logoCrop": [
      38,
      181,
      1667,
      588
    ]
  },
  {
    "name": "한국언론학회",
    "logo": "assets/images/partners/journalism-communication.png",
    "url": "",
    "logoSize": [
      266,
      48
    ],
    "logoCrop": [
      0,
      0,
      266,
      48
    ]
  },
  {
    "name": "한국여성커뮤니케이션학회",
    "logo": "assets/images/partners/women-communication.jpg",
    "url": "",
    "logoSize": [
      3700,
      1000
    ],
    "logoCrop": [
      181,
      127,
      3318,
      754
    ]
  },
  {
    "name": "한국인터넷정보학회",
    "logo": "assets/images/partners/internet-information.png",
    "url": "",
    "logoSize": [
      791,
      177
    ],
    "logoCrop": [
      30,
      17,
      730,
      151
    ]
  },
  {
    "name": "한국체육학회",
    "logo": "assets/images/partners/physical-education.png",
    "url": "",
    "logoSize": [
      377,
      115
    ],
    "logoCrop": [
      0,
      3,
      342,
      100
    ]
  },
  {
    "name": "한국특수체육학회",
    "logo": "assets/images/partners/adapted-physical-activity.png",
    "url": "",
    "logoSize": [
      2171,
      724
    ],
    "logoCrop": [
      0,
      64,
      2171,
      592
    ]
  }
];
const FAQ = [];

/* ============================================================================
 * 복사해서 쓰는 틀 (필요할 때 아래를 복사해 위 배열 안에 넣으세요)
 * ----------------------------------------------------------------------------
 * 학술 활동:
 *   { year:"2026", type:"학회 발표", authors:"발표자, 김OO 교수",
 *     title:"논문 제목", venue:"학술대회명", pages:"pp.1-10", award:"" },
 *   ※ type 은 "학회 발표" / "학술지 등재" / "수상" 중 하나
 *
 * 대외 활동:
 *   { date:"2026-05-20", sub:"ECS", title:"활동명",
 *     desc:"한 줄 설명", url:"https://...",
 *     image:"assets/images/파일명.jpg" },
 *   ※ image 는 생략하거나 "" 로 두면 썸네일 없이 글자만 나옵니다 (16:9 권장)
 *   ※ sub 는 각 배열 위에 적어둔 분류명 중 하나 (없으면 "기타")
 *
 * 공지사항:
 *   { date:"2026-09-01", tag:"모집", pinned:false,
 *     title:"짧은 공지 제목", url:"" },
 *   ※ tag 는 "모집" / "행사" / "공지" / "수상" 중 하나
 *   ※ 최근 30일 이내 글에는 NEW 표시가 자동으로 붙습니다
 *
 * 세미나:
 *   { round:"15", date:"2026-09-17", topic:"발표 주제",
 *     speaker:"발표자", status:"예정" },
 *   ※ status 는 "예정" 또는 "완료"
 *
 * 학생:
 *   { name:"이름", nameEn:"NAME", course:"석사 과정",
 *     photo:"assets/images/파일명.jpg", interest:"관심 연구 분야" },
 *   ※ photo 를 "" 로 두면 이름 첫 글자 타일이 대신 표시됩니다
 * ========================================================================== */

/* 대학원소개: 사진 경로와 교수님 소개 글을 준비되면 입력합니다. */
const GRADUATE_WELCOME = {
  photo: "assets/images/choi-eun-kyung.jpeg",
  signature: "", // 교수님 사인 이미지 경로
  paragraphs: [] // 문단마다 "소개 글"을 한 항목씩 추가
};
