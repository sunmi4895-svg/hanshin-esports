// 한국어 원문을 키로 사용합니다. 번역 순서: 영어, 일본어, 중국어 간체.
(() => {
  const labels = new Map([
    ["홈", ["Home", "ホーム", "首页"]],
    ["소개", ["About", "概要", "简介"]],
    ["대학원소개", ["Overview", "大学院紹介", "研究生院介绍"]],
    ["연혁", ["History", "沿革", "发展历程"]],
    ["찾아오시는길", ["Directions", "アクセス", "交通指南"]],
    ["e스포츠융합세미나(ECS)", ["Seminar (ECS)", "eスポーツ融合セミナー", "电竞融合研讨会"]],
    ["세미나 일정", ["Schedule", "日程", "研讨会日程"]],
    ["학술활동", ["Research", "学術活動", "学术活动"]],
    ["학술 활동", ["Research", "学術活動", "学术活动"]],
    ["전체", ["All", "すべて", "全部"]],
    ["학회 발표", ["Presentations", "学会発表", "会议报告"]],
    ["학술지 등재", ["Journals", "学術誌掲載", "期刊发表"]],
    ["수상", ["Awards", "受賞", "获奖"]],
    ["EC Lab 연구진", ["EC Lab", "研究室メンバー", "研究团队"]],
    ["교수진", ["Faculty", "教員", "师资队伍"]],
    ["대학원생", ["Students", "大学院生", "研究生"]],
    ["졸업생", ["Alumni", "修了生", "毕业生"]],
    ["소식", ["News", "お知らせ", "动态"]],
    ["미디어", ["Media", "メディア", "媒体"]],
    ["뉴스", ["News", "ニュース", "新闻"]],
    ["메뉴", ["Menu", "メニュー", "菜单"]],
    ["본문 바로가기", ["Skip to content", "本文へ", "跳至正文"]],
    ["주요 메뉴", ["Main menu", "メインメニュー", "主菜单"]],
    ["한신대학교 홈", ["Hanshin University home", "韓神大学校ホーム", "韩神大学首页"]],
    ["한신대학교 로고", ["Hanshin University logo", "韓神大学校ロゴ", "韩神大学标志"]],
    ["한신대학교", ["Hanshin University", "韓神大学校", "韩神大学"]],
    ["한신대학교 e스포츠융합대학원", ["Graduate School of Esports Convergence", "韓神大学校 eスポーツ融合大学院", "韩神大学电竞融合研究生院"]],
    ["e스포츠 융합 일반 대학원", ["Graduate School of Esports Convergence", "一般大学院 eスポーツ融合専攻", "普通研究生院电竞融合专业"]],
    ["한신대학교 일반대학원", ["Hanshin University Graduate School", "韓神大学校 一般大学院", "韩神大学普通研究生院"]],
    ["e스포츠융합(협)", ["Interdisciplinary Program in Esports Convergence", "eスポーツ融合専攻（学科間連携課程）", "电竞融合专业（跨学科项目）"]],
    ["e스포츠 융합(협)", ["Esports Convergence", "eスポーツ融合専攻", "电竞融合专业"]],
    ["주임교수", ["Program Chair", "専攻主任", "专业负责人"]],
    ["최은경", ["Choi Eun-Kyung", "チェ・ウンギョン", "Choi Eun-Kyung"]],
    ["최은경 교수님", ["Professor Choi Eun-Kyung", "チェ・ウンギョン教授", "Choi Eun-Kyung 教授"]],
    ["주소(18101): 경기도 오산시 한신대길 137, 만우관 3516", ["Manu Hall 3516, 137 Hansindae-gil, Osan-si, Gyeonggi-do 18101, Republic of Korea", "〒18101 韓国 京畿道烏山市ハンシンデギル137 マヌ館3516号室", "韩国京畿道乌山市韩神大街137号，Manu馆3516室（18101）"]],
    ["대외 활동", ["Outreach", "対外活動", "对外活动"]],
    ["교내", ["On campus", "学内", "校内"]],
    ["교외", ["Off campus", "学外", "校外"]],
    ["외래", ["External", "学外", "外聘"]],
    ["모든 연도", ["All years", "すべての年", "所有年份"]],
    ["공지", ["Notices", "お知らせ", "公告"]],
    ["동아리", ["Clubs", "サークル", "社团"]],
    ["모집", ["Recruitment", "募集", "招募"]],
    ["학술대회", ["Conferences", "学術大会", "学术会议"]],
    ["행사", ["Events", "イベント", "活动"]],
    ["등록된 공지가 없습니다.", ["No notices yet.", "お知らせはありません。", "暂无公告。"]],
    ["닫기 ×", ["Close ×", "閉じる ×", "关闭 ×"]],
    ["닫기", ["Close", "閉じる", "关闭"]],
    ["사진 닫기", ["Close photo", "写真を閉じる", "关闭照片"]],
    ["이전 사진", ["Previous photo", "前の写真", "上一张"]],
    ["다음 사진", ["Next photo", "次の写真", "下一张"]],
    ["메인 사진 넘기기", ["Slideshow", "スライドショー", "轮播图"]],
    ["공지 분류", ["Notice categories", "お知らせの分類", "公告分类"]],
    ["전체 목록 분류", ["Archive categories", "一覧の分類", "全部分类"]],
    ["소개 하위 메뉴", ["About sections", "概要のメニュー", "简介子菜单"]],
    ["대외 활동 분류", ["Outreach categories", "対外活動の分類", "对外活动分类"]],
    ["랩 구성원", ["Lab Members", "研究室メンバー", "研究室成员"]],
    ["가나다순", ["Korean alphabetical order", "韓国語の字母順", "按韩文音序"]],
    ["박사과정", ["Doctoral program", "博士課程", "博士项目"]],
    ["석·박사 통합과정", ["Combined master’s and doctoral program", "修士・博士一貫課程", "硕博连读项目"]],
    ["석사과정", ["Master’s program", "修士課程", "硕士项目"]],
    ["담당과목", ["Courses", "担当科目", "授课科目"]],
    ["부교수", ["Associate Professor", "准教授", "副教授"]],
    ["겸임교수", ["Adjunct Professor", "兼任教授", "兼职教授"]],
    ["외래 교수진", ["Visiting Faculty", "非常勤講師", "外聘教师"]],
    ["소속", ["Affiliation", "所属", "所属单位"]],
    ["· 한신대학교 일반대학원 e스포츠융합(협)", ["· Hanshin University Graduate School, Esports Convergence", "· 韓神大学校 一般大学院 eスポーツ融合専攻", "· 韩神大学普通研究生院电竞融合专业"]],
    ["학력", ["Education", "学歴", "教育经历"]],
    ["교내 학술활동", ["On-campus academic activities", "学内学術活動", "校内学术活动"]],
    ["대외 학술활동 및 연구", ["External academic activities and research", "学外での学術活動・研究", "校外学术活动与研究"]],
    ["논문", ["Papers", "論文", "论文"]],
    ["경력", ["Experience", "経歴", "工作经历"]],
    ["저서", ["Books", "著書", "著作"]],
    ["자격증", ["Certifications", "資格", "资格证书"]],
    ["현재", ["Present", "現在", "至今"]],
    ["구성원 분류", ["Member groups", "メンバー分類", "成员分类"]],
    ["교수진 구분", ["Faculty groups", "教員区分", "教师分类"]],
    ["대학원생 과정 선택", ["Degree program", "課程選択", "选择学位项目"]],
    ["e스포츠 정기학술세미나", ["Regular Esports Research Seminar", "eスポーツ定期学術セミナー", "电竞定期学术研讨会"]],
    ["학술세미나 일정", ["Seminar Schedule", "学術セミナー日程", "学术研讨会日程"]],
    ["원본 포스터 크게 보기 (새 창)", ["View full poster (new tab)", "ポスターを拡大（別タブ）", "查看原始海报（新标签页）"]],
    ["원본 포스터 다운로드", ["Download poster", "ポスターをダウンロード", "下载原始海报"]],
    ["날짜", ["Date", "日付", "日期"]],
    ["발제", ["Topic", "テーマ", "主题"]],
    ["발표", ["Presenter", "発表者", "报告人"]],
    ["전원", ["All participants", "全員", "全体成员"]],
    ["O.t.h.er (한신대 e스포츠 동아리)", ["O.t.h.er (Hanshin Esports Club)", "O.t.h.er（韓神大学校eスポーツサークル）", "O.t.h.er（韩神大学电竞社团）"]],
    ["최은경 교수", ["Prof. Choi Eun-Kyung", "チェ・ウンギョン教授", "Choi Eun-Kyung 教授"]],
    ["김화룡 교수", ["Prof. Kim Hwa-Ryong", "キム・ファリョン教授", "Kim Hwa-Ryong 教授"]],
    ["김화룡 교수(한체대)", ["Prof. Kim Hwa-Ryong (Korea National Sport University)", "キム・ファリョン教授（韓国体育大学校）", "Kim Hwa-Ryong 教授（韩国体育大学）"]],
    ["대한장애인e스포츠연맹과의 업무협약 주관", ["Program-led MOU with the Korea Esports Association for People with Disabilities", "専攻主導による大韓障害者eスポーツ連盟との業務協約", "电竞融合专业牵头与大韩残疾人电竞联盟签订合作备忘录"]],
    ["서울정진학교와 교육·문화 교류 협약 체결", ["Educational and cultural exchange agreement with Seoul Jeongjin School", "ソウル正進学校と教育・文化交流協定を締結", "与首尔正进学校签署教育文化交流协议"]],
    ["국립한국우진학교와 교류협력 협약 체결", ["Cooperation agreement with Korea National Woojin School", "国立韓国ウジン学校と交流協力協定を締結", "与国立韩国宇进学校签署交流合作协议"]],
    ["2025학년도 전기 석사·박사·석박사통합과정 신입생 모집", ["Spring 2025 admissions for master’s, doctoral and combined degree programs", "2025年度前期の修士・博士・修士博士一貫課程の学生募集", "2025年春季硕士、博士及硕博连读项目招生"]],
    ["영국 노팅엄 트렌트대학교와 학술교류협정 체결", ["Academic exchange agreement with Nottingham Trent University, UK", "英国ノッティンガム・トレント大学と学術交流協定を締結", "与英国诺丁汉特伦特大学签署学术交流协议"]],
    ["박사과정 신설 및 석·박사과정 신입생·편입생 모집 공고", ["Doctoral program launch and admissions notice for new and transfer graduate students", "博士課程新設、修士・博士課程の新入生・編入生募集を公示", "增设博士项目，发布硕博新生和转学生招生公告"]],
    ["전공 교육과정 확대 계획 발표", ["Announcement of plans to expand the curriculum", "専攻カリキュラムの拡充計画を発表", "公布专业课程拓展计划"]],
    ["게임코치아카데미와 산학협력 협약 발표", ["Announcement of an industry–university cooperation agreement with Game Coach Academy", "ゲームコーチアカデミーとの産学連携協定を発表", "公布与Game Coach Academy的产学合作协议"]],
    ["공학석사과정 신입생 모집 시작", ["Start of admissions for the Master of Engineering program", "工学修士課程の新入生募集開始", "工学硕士项目开始招生"]],
    ["일반대학원 학과간협동과정 e스포츠융합전공 신설", ["Establishment of the interdisciplinary Esports Convergence Program at the Graduate School", "一般大学院に学科間連携課程としてeスポーツ融合専攻を新設", "普通研究生院设立跨学科电竞融合专业"]],
    ["2026 동계\n한국스포츠엔터테인먼트법학회\n제92회 학술대회", ["92nd Winter Conference of the Korean Association of Sports and Entertainment Law, 2026", "2026年冬季 韓国スポーツエンターテインメント法学会 第92回学術大会", "2026年冬季韩国体育娱乐法学会第92届学术会议"]],
    ["2026 동계 한국스포츠엔터테인먼트법학회 제92회 학술대회", ["92nd Winter Conference of the Korean Association of Sports and Entertainment Law, 2026", "2026年冬季 韓国スポーツエンターテインメント法学会 第92回学術大会", "2026年冬季韩国体育娱乐法学会第92届学术会议"]],
    ["2026 서울 국제 e스포츠 포럼", ["2026 Seoul International Esports Forum", "2026 ソウル国際eスポーツフォーラム", "2026首尔国际电竞论坛"]],
    ["2026 전국 장애학생 e페스티벌", ["2026 National e-Festival for Students with Disabilities", "2026 全国障害学生eフェスティバル", "2026全国残疾学生电子节"]],
    ["2026 전국장애인e스포츠대회", ["2026 National Esports Tournament for People with Disabilities", "2026 全国障害者eスポーツ大会", "2026全国残疾人电竞大赛"]],
    ["제4회 강남구청장배\n어울림 체육대회", ["4th Gangnam District Mayor’s Inclusive Sports Festival", "第4回江南区長杯インクルーシブスポーツ大会", "第4届江南区区长杯融合运动会"]],
    ["제4회 강남구청장배 어울림 체육대회", ["4th Gangnam District Mayor’s Inclusive Sports Festival", "第4回江南区長杯インクルーシブスポーツ大会", "第4届江南区区长杯融合运动会"]],
    ["한신×정진 배리어프리\ne스포츠 페스티벌", ["Hanshin × Jeongjin Accessible Esports Festival", "韓神×正進 バリアフリーeスポーツフェスティバル", "韩神×正进无障碍电竞节"]],
    ["한신×정진 배리어프리 e스포츠 페스티벌", ["Hanshin × Jeongjin Accessible Esports Festival", "韓神×正進 バリアフリーeスポーツフェスティバル", "韩神×正进无障碍电竞节"]],
    ["2026 춘계 한국게임학회\n학술발표대회", ["Korea Game Society Spring Conference 2026", "2026年春季 韓国ゲーム学会学術発表大会", "2026年春季韩国游戏学会学术发表大会"]],
    ["2026 춘계 한국게임학회 학술발표대회", ["Korea Game Society Spring Conference 2026", "2026年春季 韓国ゲーム学会学術発表大会", "2026年春季韩国游戏学会学术发表大会"]],
    ["2025 국제 e스포츠\n아이디어 공모전 3위", ["Third Place, 2025 International Esports Idea Competition", "2025 国際eスポーツアイデアコンテスト 第3位", "2025国际电竞创意大赛第三名"]],
    ["2025 국제 e스포츠 아이디어 공모전 3위", ["Third Place, 2025 International Esports Idea Competition", "2025 国際eスポーツアイデアコンテスト 第3位", "2025国际电竞创意大赛第三名"]],
    ["도전은 ON, 한계는 OFF\ne스포츠 대회", ["Challenges ON, Limits OFF Esports Tournament", "挑戦はON、限界はOFF eスポーツ大会", "挑战ON，极限OFF电竞大赛"]],
    ["도전은 ON, 한계는 OFF e스포츠 대회", ["Challenges ON, Limits OFF Esports Tournament", "挑戦はON、限界はOFF eスポーツ大会", "挑战ON，极限OFF电竞大赛"]],
    ["중증중복 뇌병변장애인의\ne스포츠 페스티벌", ["Esports Festival for People with Severe and Multiple Disabilities Related to Brain Lesions", "重度・重複脳病変障害者のためのeスポーツフェスティバル", "重度多重脑病变残疾人电竞节"]],
    ["중증중복 뇌병변장애인의 e스포츠 페스티벌", ["Esports Festival for People with Severe and Multiple Disabilities Related to Brain Lesions", "重度・重複脳病変障害者のためのeスポーツフェスティバル", "重度多重脑病变残疾人电竞节"]],
    ["제6회 은평구 청소년\ne스포츠 대회\n페어플레이 은평-AI시즌", ["6th Eunpyeong Youth Esports Tournament – Fair Play Eunpyeong, AI Season", "第6回恩平区青少年eスポーツ大会 フェアプレー恩平・AIシーズン", "第6届恩平区青少年电竞大赛“公平竞赛恩平”AI赛季"]],
    ["제6회 은평구 청소년 e스포츠 대회 페어플레이 은평-AI시즌", ["6th Eunpyeong Youth Esports Tournament – Fair Play Eunpyeong, AI Season", "第6回恩平区青少年eスポーツ大会 フェアプレー恩平・AIシーズン", "第6届恩平区青少年电竞大赛“公平竞赛恩平”AI赛季"]],
    ["2025 T1 HOMEGROUND 직관", ["2025 T1 HOMEGROUND Live Attendance", "2025 T1 HOMEGROUND 現地観戦", "2025 T1 HOMEGROUND 现场观赛"]],
    ["한국우진학교 e스포츠 체험코스", ["Esports Experience at Korea Woojin School", "韓国ウジン学校 eスポーツ体験コース", "韩国宇进学校电竞体验活动"]],
    ["제4회 한신대학교 총장배\ne스포츠 과학챌린지 대회", ["4th Hanshin University President’s Cup Esports Science Challenge", "第4回韓神大学校総長杯eスポーツ科学チャレンジ大会", "第4届韩神大学校长杯电竞科学挑战赛"]],
    ["제4회 한신대학교 총장배 e스포츠 과학챌린지 대회", ["4th Hanshin University President’s Cup Esports Science Challenge", "第4回韓神大学校総長杯eスポーツ科学チャレンジ大会", "第4届韩神大学校长杯电竞科学挑战赛"]],
    ["2025 구미\n아시아육상경기선수권대회", ["Gumi 2025 Asian Athletics Championships", "2025 亀尾アジア陸上競技選手権大会", "2025龟尾亚洲田径锦标赛"]],
    ["2025 구미 아시아육상경기선수권대회", ["Gumi 2025 Asian Athletics Championships", "2025 亀尾アジア陸上競技選手権大会", "2025龟尾亚洲田径锦标赛"]],
    ["2025 춘계\n한국여성커뮤니케이션학회\n정기학술대회", ["Korean Women’s Association for Communication Studies Spring Conference 2025", "2025年春季 韓国女性コミュニケーション学会定期学術大会", "2025年春季韩国女性传播学会定期学术会议"]],
    ["2025 춘계 한국여성커뮤니케이션학회 정기학술대회", ["Korean Women’s Association for Communication Studies Spring Conference 2025", "2025年春季 韓国女性コミュニケーション学会定期学術大会", "2025年春季韩国女性传播学会定期学术会议"]],
    ["제12회 은평대전\n대학생 멘토 오리엔테이션", ["12th Eunpyeong Daejeon University Mentor Orientation", "第12回恩平大典 大学生メンター説明会", "第12届恩平大典大学生导师说明会"]],
    ["제12회 은평대전 대학생 멘토 오리엔테이션", ["12th Eunpyeong Daejeon University Mentor Orientation", "第12回恩平大典 大学生メンター説明会", "第12届恩平大典大学生导师说明会"]],
    ["세마중학교 AI 캠프", ["Sema Middle School AI Camp", "セマ中学校AIキャンプ", "洗马中学AI训练营"]],
    ["2024 글로벌 게임 챌린지 전시회", ["2024 Global Game Challenge Exhibition", "2024 グローバルゲームチャレンジ展示会", "2024全球游戏挑战展"]],
    ["2024 제1회\ne스포츠 국제학술대회(EIC)", ["1st Esports International Conference (EIC) 2024", "2024 第1回eスポーツ国際学術大会（EIC）", "2024首届电竞国际学术会议（EIC）"]],
    ["2024 제1회 e스포츠 국제학술대회(EIC)", ["1st Esports International Conference (EIC) 2024", "2024 第1回eスポーツ国際学術大会（EIC）", "2024首届电竞国际学术会议（EIC）"]],
    ["2024 e스포츠 대학리그", ["2024 Collegiate Esports League", "2024 eスポーツ大学リーグ", "2024高校电竞联赛"]],
    ["제1회 하나금융나눔재단배\n짱짱e게임대회", ["1st Hana Financial Sharing Foundation Cup Jjangjjang e-Game Tournament", "第1回ハナ金融分かち合い財団杯チャンチャンeゲーム大会", "首届韩亚金融分享财团杯Jjangjjang电子游戏大赛"]],
    ["제1회 하나금융나눔재단배 짱짱e게임대회", ["1st Hana Financial Sharing Foundation Cup Jjangjjang e-Game Tournament", "第1回ハナ金融分かち合い財団杯チャンチャンeゲーム大会", "首届韩亚金融分享财团杯Jjangjjang电子游戏大赛"]],
    ["제1회 종로구 시각장애인\ne스포츠 경기대회", ["1st Jongno Esports Tournament for Players with Visual Impairments", "第1回鍾路区視覚障害者eスポーツ大会", "首届钟路区视障人士电竞大赛"]],
    ["제1회 종로구 시각장애인 e스포츠 경기대회", ["1st Jongno Esports Tournament for Players with Visual Impairments", "第1回鍾路区視覚障害者eスポーツ大会", "首届钟路区视障人士电竞大赛"]],
    ["제5회 은평구 청소년\ne스포츠 대회 페어플레이 은평", ["5th Eunpyeong Youth Esports Tournament – Fair Play Eunpyeong", "第5回恩平区青少年eスポーツ大会 フェアプレー恩平", "第5届恩平区青少年电竞大赛“公平竞赛恩平”"]],
    ["제5회 은평구 청소년 e스포츠 대회 페어플레이 은평", ["5th Eunpyeong Youth Esports Tournament – Fair Play Eunpyeong", "第5回恩平区青少年eスポーツ大会 フェアプレー恩平", "第5届恩平区青少年电竞大赛“公平竞赛恩平”"]],
    ["한국우진학교 e스포츠 진로체험", ["Esports Career Exploration at Korea Woojin School", "韓国ウジン学校 eスポーツ職業体験", "韩国宇进学校电竞职业体验"]],
    ["한신대학교 e스포츠 동아리\nO.t.h.er 워크숍", ["Hanshin University Esports Club O.t.h.er Workshop", "韓神大学校eスポーツサークル O.t.h.er ワークショップ", "韩神大学电竞社团O.t.h.er工作坊"]],
    ["한신대학교 e스포츠 동아리 O.t.h.er 워크숍", ["Hanshin University Esports Club O.t.h.er Workshop", "韓神大学校eスポーツサークル O.t.h.er ワークショップ", "韩神大学电竞社团O.t.h.er工作坊"]],
    ["e스포츠 자율규제의 회색지대와 개선 방안 탐구", ["Gray areas in esports self-regulation and possible reforms", "eスポーツの自主規制におけるグレーゾーンと改善策", "电竞行业自律的灰色地带与改进方案"]],
    ["부정행위 규율의 두 방식: 법적 제재와 윤리적 관습", ["Two approaches to misconduct: legal sanctions and ethical norms", "不正行為を律する二つの方法：法的制裁と倫理的慣習", "规制不当行为的两种方式：法律制裁与伦理惯例"]],
    ["e스포츠의 올림픽 종목 채택 가능성 탐구: IOC 종목 기준을 중심으로", ["Esports as an Olympic sport under IOC criteria", "IOCの採用基準から見たeスポーツの五輪競技化の可能性", "从国际奥委会标准看电竞入奥的可能性"]],
    ["e스포츠의 toxicity 현상과 현실적 대안 논의: LOL, 발로란트, FC온라인 사례를 중심으로", ["Toxicity in esports and practical responses in LoL, Valorant and FC Online", "eスポーツの有害行為と対策：LoL、VALORANT、FC Onlineの事例", "电竞中的有害行为与对策：以英雄联盟、无畏契约和FC Online为例"]],
    ["e스포츠는 Gambling(도박)인가?: 동아시아 사례를 중심으로", ["Is esports gambling? Cases from East Asia", "eスポーツは賭博か：東アジアの事例", "电竞是赌博吗？东亚案例研究"]],
    ["e스포츠 전문경기장의 인정 요건과 등급 분류 가능성 탐구", ["Accreditation and grading of dedicated esports venues", "eスポーツ専用競技場の認定要件と等級分類の可能性", "电竞专业场馆的认定条件与分级可行性"]],
    ["e스포츠 여성 프로게이머와 여성 리그에 관한 탐색적 연구: Game Changers 리그 선수를 중심으로", ["Women in professional esports and women’s leagues: Game Changers players", "女性プロゲーマーと女子リーグの探索的研究：Game Changersの選手を中心に", "女性电竞职业选手与女子联赛探索研究：以Game Changers选手为例"]],
    ["e스포츠 심판의 Toxicity 경험과 대응에 관한 연구 - LCK 및 LCK CL 심판을 중심으로", ["How LCK and LCK CL referees experience and respond to toxicity", "LCK・LCK CL審判員が経験する有害行為とその対応", "LCK与LCK CL裁判遭遇的有害行为及应对"]],
    ["한·중 중등 e스포츠 교육 프로그램 비교 연구", ["Comparing secondary school esports programs in Korea and China", "韓中の中等教育におけるeスポーツ教育プログラムの比較", "中韩中学电竞教育项目比较"]],
    ["버추얼 유튜버(Vtuber)의 오프라인 e스포츠 대회 원격 참여의 절차적 공정성 검토", ["Procedural fairness of VTubers competing remotely in offline esports tournaments", "VTuberのオフラインeスポーツ大会への遠隔参加と手続きの公正性", "虚拟主播远程参加线下电竞赛事的程序公平性"]],
    ["e스포츠 행정 담당자의 직무 역량 분석", ["Job competencies of esports administrators", "eスポーツ行政担当者の職務能力分析", "电竞行政人员岗位能力分析"]],
    ["게임의 시각 기술에 따른 게임의 변천사", ["How visual technologies have shaped games over time", "映像技術によるゲームの変遷", "视觉技术发展与游戏演变史"]],
    ["e스포츠 팬덤 개념 이해를 위한 문헌 탐색", ["A literature review of esports fandom", "eスポーツファンダムの概念に関する文献調査", "电竞粉丝群体概念的文献综述"]],
    ["경쟁형 게임의 대리 게임 현상에 관한 탐색적 연구", ["An exploratory study of account boosting in competitive games", "対戦ゲームにおける代行プレイの探索的研究", "竞技游戏代练现象的探索性研究"]],
    ["e스포츠 팬문화의 지역적 차이 연구", ["Regional differences in esports fan culture", "eスポーツのファン文化の地域差", "电竞粉丝文化的地区差异"]],
    ["e스포츠 산업 국제화에 따른 대학 e스포츠 전공 언어 관한 교육 연구: 제2외국어 교육을 중심으로", ["Second foreign language education in university esports programs as the industry globalizes", "eスポーツ産業の国際化と大学の専攻における第二外国語教育", "电竞产业国际化背景下高校电竞专业第二外语教学研究"]],
    ["e스포츠 선수의 경력 전환에 대한 비판적 고찰", ["A critical review of esports players’ career transitions", "eスポーツ選手のキャリア転換に関する批判的考察", "电竞选手职业转型的批判性研究"]],
    ["국내 e스포츠 경기장 현황 분석", ["Esports venues in Korea today", "韓国のeスポーツ競技場の現状分析", "韩国电竞场馆现状分析"]],
    ["국내 e스포츠 팬의 소비 방식 및 문화", ["Consumption patterns and culture among Korean esports fans", "韓国のeスポーツファンの消費行動と文化", "韩国电竞粉丝的消费方式与文化"]],
    ["e스포츠 전문 교육의 실태와 한계 분석", ["Current practices and limits of professional esports education", "eスポーツ専門教育の実態と限界", "电竞专业教育的现状与局限"]],
    ["청각장애인 e스포츠 대회 접근성 설계를 위한 데플림픽 운영 사례 분석", ["Deaflympics operations as a model for accessible esports tournaments for deaf players", "聴覚障害者のeスポーツ大会のアクセシビリティ設計に向けたデフリンピック運営事例分析", "面向听障选手的电竞无障碍赛事设计：听障奥运会运营案例"]],
    ["e스포츠 대회 운영 인력의 교육 과제 연구", ["Training needs of esports tournament staff", "eスポーツ大会運営スタッフの教育課題", "电竞赛事运营人员培训课题"]],
    ["e스포츠에서의 인지 반응 속도와 스킬 메커니즘 간의 상관관계 분석", ["Correlation between cognitive response speed and skill mechanics in esports", "eスポーツの認知反応速度とスキルの仕組みの相関分析", "电竞认知反应速度与技能机制的相关性分析"]],
    ["고령자와 장애인의 e스포츠 사용 경험을 저해하는 요인과 e스포츠 사용 경험 확대를 위한 방안 연구", ["Barriers to esports for older adults and people with disabilities and ways to expand participation", "高齢者・障害者のeスポーツ体験の障壁と参加拡大策", "老年人与残疾人参与电竞的障碍及改善措施"]],
    ["중국의 e스포츠 대회 및 종목 현황 사례 분석", ["Esports tournaments and game titles in China", "中国のeスポーツ大会と競技種目の事例分析", "中国电竞赛事与比赛项目现状分析"]],
    ["일본의 e스포츠 대회 및 종목 현황 사례 분석", ["Esports tournaments and game titles in Japan", "日本のeスポーツ大会と競技種目の事例分析", "日本电竞赛事与比赛项目现状分析"]],
    ["한국의 e스포츠 대회 및 종목 현황 사례 분석", ["Esports tournaments and game titles in Korea", "韓国のeスポーツ大会と競技種目の事例分析", "韩国电竞赛事与比赛项目现状分析"]],
    ["동남아시아의 e스포츠 대회 및 종목 현황 사례 분석", ["Esports tournaments and game titles in Southeast Asia", "東南アジアのeスポーツ大会と競技種目の事例分析", "东南亚电竞赛事与比赛项目现状分析"]],
    ["북미의 e스포츠 대회 및 종목 현황 사례 분석", ["Esports tournaments and game titles in North America", "北米のeスポーツ大会と競技種目の事例分析", "北美电竞赛事与比赛项目现状分析"]],
    ["유럽의 e스포츠 대회 및 종목 현황 사례 분석", ["Esports tournaments and game titles in Europe", "欧州のeスポーツ大会と競技種目の事例分析", "欧洲电竞赛事与比赛项目现状分析"]],
    ["학교 e스포츠 발전 방안", ["Developing school esports", "学校eスポーツの振興策", "校园电竞发展方案"]],
    ["고령층 e스포츠 시장의 잠재력과 한계", ["Potential and limits of the esports market for older adults", "高齢者向けeスポーツ市場の可能性と限界", "老年电竞市场的潜力与局限"]],
    ["지역 기반 e스포츠 인프라 경쟁: 한국 e스포츠 산업 발전의 기회인가, 위험인가?", ["Regional competition in esports infrastructure: opportunity or risk for Korea?", "地域間のeスポーツインフラ競争：韓国の産業発展の機会かリスクか", "地区电竞基础设施竞争：韩国电竞产业的机遇还是风险？"]],
    ["모두를 위한 게임접근성에 관한 고찰", ["Game accessibility for everyone", "すべての人のためのゲームアクセシビリティ", "面向所有人的游戏无障碍设计"]],
    ["K-게임과 e스포츠, 한류의 새로운 중심", ["Korean games and esports at the heart of the Korean Wave", "韓流の新たな中心となる韓国ゲームとeスポーツ", "韩国游戏与电竞：韩流的新中心"]],
    ["e스포츠 심판 현재와 미래", ["The present and future of esports refereeing", "eスポーツ審判の現在と未来", "电竞裁判的现状与未来"]],
    ["'저는 여자가 아닙니다.' 온라인 게임 내 여성 차별과 성별 위장 현상 연구: 경쟁형 게임을 중심으로", ["“I am not a woman”: discrimination and gender masking in competitive online games", "「私は女性ではありません」対戦型オンラインゲームでの女性差別と性別の偽装", "“我不是女性”：竞技网游中的女性歧视与性别伪装"]],
    ["e스포츠 방송에 재현된 '메일 게이즈'에 관한 연구", ["The male gaze in esports broadcasts", "eスポーツ中継における男性のまなざし", "电竞转播中的男性凝视"]],
    ["한중 대학교 및 전문학교 e스포츠 전공 교육 현황 및 교육 정책 연구", ["Esports education and policy in Korean and Chinese universities and vocational schools", "韓中の大学・専門学校におけるeスポーツ教育の現状と政策", "中韩高校及职业学校电竞专业教育现状与政策"]],
    ["서브컬처 콘텐츠로서의 e스포츠 연구: 국내 게임 및 e스포츠 문화 등장 배경을 중심으로", ["Esports as subculture: the emergence of gaming and esports culture in Korea", "サブカルチャーとしてのeスポーツ：韓国のゲーム・eスポーツ文化の成立背景", "作为亚文化的电竞：韩国游戏与电竞文化的兴起"]],
    ["리그오브레전드 중계 화면의 밴픽 GUI 디자인 변화와 함의", ["Changes in the pick/ban interface in League of Legends broadcasts and their implications", "リーグ・オブ・レジェンド中継におけるバン・ピック画面の変化と意義", "英雄联盟转播中禁选界面的设计变化与意义"]],
    ["한국게임학회 발표 리허설", ["Korea Game Society presentation rehearsal", "韓国ゲーム学会発表リハーサル", "韩国游戏学会报告彩排"]],
    ["무자각지속인증을 통한 e스포츠 공정성 강화 방안", ["Improving esports fairness through unobtrusive continuous authentication", "無意識型継続認証によるeスポーツの公平性向上", "通过无感持续认证提升电竞公平性"]],
    ["생성형 AI활용 개요", ["Introduction to generative AI applications", "生成AI活用の概要", "生成式人工智能应用概述"]],
    ["e스포츠의 'e'는 엘리트인가요?", ["Does the “e” in esports stand for elite?", "eスポーツの「e」はエリートか？", "电竞的“e”代表精英吗？"]],
    ["외부특강: 이종과 혼종 스포츠 산업의 미래", ["Guest lecture on the future of heterogeneous and hybrid sports industries", "特別講演：異種・混合スポーツ産業の未来", "特邀讲座：异质与混合体育产业的未来"]],
    ["e스포츠 대학리그 역사 소개", ["History of the Collegiate Esports League", "eスポーツ大学リーグの歴史", "高校电竞联赛历史"]],
    ["e스포츠 선수의 기술과 신체성 그리고 심리", ["Skills, physicality and psychology of esports athletes", "eスポーツ選手の技術・身体性・心理", "电竞选手的技术、身体性与心理"]],
    ["e스포츠 심판 특징분석", ["Characteristics of esports referees", "eスポーツ審判員の特性分析", "电竞裁判特征分析"]],
    ["FC온라인 게임 경험자의 몰입도가 스포츠 참여에 미치는 영향", ["How immersion in FC Online affects participation in sports", "FC Onlineの没入度がスポーツ参加に及ぼす影響", "FC Online沉浸感对体育参与的影响"]],
    ["영국 Nottingham Trent University 특별 세미나", ["Special seminar with Nottingham Trent University, UK", "英国ノッティンガム・トレント大学特別セミナー", "英国诺丁汉特伦特大学专题研讨会"]],
    ["매주 월요일 · 18:30~21:00 · 한신대학교 필헌관 2209 · 주최·주관: 최은경 주임교수", ["Mondays · 18:30–21:00 · Pilheon Hall 2209 · Program Chair Choi Eun-Kyung", "毎週月曜 · 18:30～21:00 · ピルホン館2209 · 主催：チェ・ウンギョン専攻主任", "每周一 · 18:30–21:00 · 笔轩馆2209 · 主办：Choi Eun-Kyung 专业负责人"]],
    ["2026 하반기 (9월~12월)", ["2026 Fall (Sep–Dec)", "2026年 後期（9～12月）", "2026年下半年（9至12月）"]],
    ["2026 하반기 (9월~12월) 일정표", ["2026 Fall (Sep–Dec) · Seminar Schedule", "2026年 後期（9～12月） · 学術セミナー日程", "2026年下半年（9至12月） · 学术研讨会日程"]],
    ["2026 하반기 (9월~12월) 학술세미나 일정", ["2026 Fall (Sep–Dec) · Seminar Schedule", "2026年 後期（9～12月） · 学術セミナー日程", "2026年下半年（9至12月） · 学术研讨会日程"]],
    ["매주 월요일 · 19:00~20:30 · 한신대학교 필헌관 2209 · 주최·주관: 최은경 주임교수", ["Mondays · 19:00–20:30 · Pilheon Hall 2209 · Program Chair Choi Eun-Kyung", "毎週月曜 · 19:00～20:30 · ピルホン館2209 · 主催：チェ・ウンギョン専攻主任", "每周一 · 19:00–20:30 · 笔轩馆2209 · 主办：Choi Eun-Kyung 专业负责人"]],
    ["2026 상반기 (3월~6월)", ["2026 Spring (Mar–Jun)", "2026年 前期（3～6月）", "2026年上半年（3至6月）"]],
    ["2026 상반기 (3월~6월) 일정표", ["2026 Spring (Mar–Jun) · Seminar Schedule", "2026年 前期（3～6月） · 学術セミナー日程", "2026年上半年（3至6月） · 学术研讨会日程"]],
    ["2026 상반기 (3월~6월) 학술세미나 일정", ["2026 Spring (Mar–Jun) · Seminar Schedule", "2026年 前期（3～6月） · 学術セミナー日程", "2026年上半年（3至6月） · 学术研讨会日程"]],
    ["매주 월요일 · 19:00~20:30 · 한신대학교 필헌관 2307호 · 주최·주관: e스포츠 융합전공(협)", ["Mondays · 19:00–20:30 · Pilheon Hall 2307 · Esports Convergence Program", "毎週月曜 · 19:00～20:30 · ピルホン館2307 · 主催：eスポーツ融合専攻", "每周一 · 19:00–20:30 · 笔轩馆2307 · 主办：电竞融合专业"]],
    ["2025 하반기 (9월~12월)", ["2025 Fall (Sep–Dec)", "2025年 後期（9～12月）", "2025年下半年（9至12月）"]],
    ["2025 하반기 (9월~12월) 일정표", ["2025 Fall (Sep–Dec) · Seminar Schedule", "2025年 後期（9～12月） · 学術セミナー日程", "2025年下半年（9至12月） · 学术研讨会日程"]],
    ["2025 하반기 (9월~12월) 학술세미나 일정", ["2025 Fall (Sep–Dec) · Seminar Schedule", "2025年 後期（9～12月） · 学術セミナー日程", "2025年下半年（9至12月） · 学术研讨会日程"]],
    ["매주 수요일 · 18:40~20:30 · 필헌관 3층 2304 · 학사일정에 따라 진행되지 않는 주 있음", ["Wednesdays · 18:40–20:30 · Pilheon Hall 2304, 3F · Subject to the academic calendar", "毎週水曜 · 18:40～20:30 · ピルホン館3階2304 · 学事日程により休講あり", "每周三 · 18:40–20:30 · 笔轩馆3楼2304 · 部分周次按校历停课"]],
    ["2025 상반기 (3월~6월)", ["2025 Spring (Mar–Jun)", "2025年 前期（3～6月）", "2025年上半年（3至6月）"]],
    ["2025 상반기 (3월~6월) 일정표", ["2025 Spring (Mar–Jun) · Seminar Schedule", "2025年 前期（3～6月） · 学術セミナー日程", "2025年上半年（3至6月） · 学术研讨会日程"]],
    ["2025 상반기 (3월~6월) 학술세미나 일정", ["2025 Spring (Mar–Jun) · Seminar Schedule", "2025年 前期（3～6月） · 学術セミナー日程", "2025年上半年（3至6月） · 学术研讨会日程"]],
    ["매주 수요일 · 18:30~20:00 · 한신대학교 필헌관 2109호 (e스포츠 AI융합 실습실) · 주최·주관: e스포츠융합전공", ["Wednesdays · 18:30–20:00 · Pilheon Hall 2109 (Esports AI Lab) · Esports Convergence Program", "毎週水曜 · 18:30～20:00 · ピルホン館2109（eスポーツAI実習室） · 主催：eスポーツ融合専攻", "每周三 · 18:30–20:00 · 笔轩馆2109（电竞AI实验室） · 主办：电竞融合专业"]],
    ["2024 하반기 (9월~12월)", ["2024 Fall (Sep–Dec)", "2024年 後期（9～12月）", "2024年下半年（9至12月）"]],
    ["2024 하반기 (9월~12월) 일정표", ["2024 Fall (Sep–Dec) · Seminar Schedule", "2024年 後期（9～12月） · 学術セミナー日程", "2024年下半年（9至12月） · 学术研讨会日程"]],
    ["2024 하반기 (9월~12월) 학술세미나 일정", ["2024 Fall (Sep–Dec) · Seminar Schedule", "2024年 後期（9～12月） · 学術セミナー日程", "2024年下半年（9至12月） · 学术研讨会日程"]],
  ]);
  labels.set('주임교수 인사말', ['Message from the Program Chair','専攻主任挨拶','专业负责人致辞']);
  labels.set('최은경 교수님 서명', ['Signature of Choi Eun-Kyung','チェ・ウンギョン教授の署名','Choi Eun-Kyung 教授签名']);
  const codes = ['ko','en','ja','zh-CN'];
  const picker = document.createElement('select');
  const control = document.createElement('label');
  control.className = 'site-language';
  control.setAttribute('translate','no');
  control.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20"/></svg><span lang="en">Language</span>';
  control.append(picker);
  picker.setAttribute('translate','no');
  ['한국어','English','日本語','简体中文'].forEach((name,i) => {
    const option = new Option(name,codes[i]);
    option.lang = codes[i];
    picker.add(option);
  });
  document.querySelector('#navToggle').before(control);
  let lang = 'ko';
  try { lang = localStorage.getItem('les-language') || 'ko'; } catch {}
  if (!codes.includes(lang)) lang = 'ko';
  picker.value = lang;
  const originals = new WeakMap();
  function translate(text) {
    if (lang === 'ko') return text;
    const i = codes.indexOf(lang)-1;
    const key = text.trim();
    let value = labels.get(key)?.[i];
    if (!value && /^\(\d+차\)$/.test(key)) {
      const n = key.match(/\d+/)[0];
      value = ['(Session '+n+')','（第'+n+'回）','（第'+n+'场）'][i];
    }
    if (!value && key.endsWith(' ~ 현재')) value = key.replace('현재',labels.get('현재')[i]);
    if (!value && key.includes(' · ')) value = key.split(' · ').map(part => labels.get(part)?.[i] || part).join(' · ');
    return value ? text.replace(key, () => value) : text;
  }
  // Keep Korean filter values and the original profile data intact.
  function localize(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!root.parentElement || root.parentElement.closest('script,style,[translate="no"],.profile-detail,.st-name,.prof-name,.modal-name')) return;
      const original = originals.get(root) ?? root.data;
      if (!/[가-힣]/.test(original)) return;
      originals.set(root, original);
      const next = translate(original);
      if (next !== root.data) root.data = next;
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.matches('script,style,[translate="no"]')) return;
    for (const attr of ['aria-label','alt','placeholder']) {
      const current = root.getAttribute(attr);
      if (!current) continue;
      const saved = originals.get(root) || {};
      saved[attr] ??= current;
      originals.set(root,saved);
      const next = translate(saved[attr]);
      if (current !== next) root.setAttribute(attr,next);
    }
    root.childNodes.forEach(localize);
  }
  function apply() {
    document.documentElement.lang = lang;
    picker.setAttribute('aria-label',['Language · 언어 선택','Language','Language · 言語選択','Language · 选择语言'][codes.indexOf(lang)]);
    localize(document.body);
    localize(document.querySelector('title'));
    window.dispatchEvent(new Event('resize'));
  }
  // A versioned link avoids opening a cached page without the selector.
  document.querySelectorAll('#siteHeader a[href*=".html"]').forEach(link => {
    const url = new URL(link.href);
    if (url.origin === location.origin) {
      url.searchParams.set('v','20261225-chair');
      link.href = url.href;
    }
  });
  picker.addEventListener('change', () => {
    lang = picker.value;
    try { localStorage.setItem('les-language',lang); } catch {}
    apply();
  });
  apply();
  // Translate newly rendered cards, dialogs and section titles.
  const updates = new MutationObserver(records => {
    if (lang === 'ko') return;
    for (const record of records) {
      if (record.type === 'attributes') {
        const image = record.target;
        const source = image.alt;
        const match = /^(.+) 사진 (\d+)$/.exec(source);
        if (match) image.alt = translate(match[1]) + ' (' + match[2] + ')';
      } else record.addedNodes.forEach(localize);
    }
  });
  updates.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['alt']});
  updates.observe(document.querySelector('title'),{childList:true});
})();
