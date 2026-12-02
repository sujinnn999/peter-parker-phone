/** 시대별 세계관 · 로어 콘텐츠 데이터 (앱 화면용) */

export const ERAS = {
  '2016': {
    id: '2016',
    year: '2016',
    device: 'iPhone 3GS',
    deviceShort: 'iPhone 3GS',
    tagline: 'HOMECOMING',
    badge: '2016 · 가을',
    owner: 'PETER PARKER',
    carrier: 'AT&T',
    clock: '23:12',
    dateLabel: '10월 8일 토요일',
    dateFull: '2016년 10월 8일 (토)',
    passcode: '0810',
    hint: '내 생일 — 8월 10일 (MMDD)',
    battery: 62,
    signal: 3,
    location: 'FOREST HILLS, QUEENS',
    subtitle: '시빌 워에서 돌아온 15세. 메이 이모의 헌 폰을 물려받았다.',
    width: 404,
    height: 824,
    apps: ['messages', 'phone', 'photos', 'notes', 'calendar', 'safari', 'youtube', 'calculator', 'maps', 'music'],
    dock: ['phone', 'messages', 'safari', 'music'],
    unread: { mj: true, happy: true },
  },
  '2024': {
    id: '2024',
    year: '2024',
    device: 'iPhone 12 Pro',
    deviceShort: 'iPhone 12 Pro',
    tagline: 'FAR FROM HOME',
    badge: '2024 · 6월',
    owner: 'PETER PARKER',
    carrier: 'Verizon',
    clock: '23:41',
    dateLabel: '7월 3일 수요일',
    dateFull: '2024년 7월 3일 (수)',
    passcode: '0810',
    hint: '아직도 내 생일. 8월 10일 (MMDD)',
    battery: 34,
    signal: 4,
    location: 'FOREST HILLS, QUEENS',
    subtitle: '블립에서 돌아온 23세. 정체가 전 세계에 폭로된 다음 날.',
    width: 404,
    height: 824,
    apps: ['messages', 'phone', 'photos', 'notes', 'calendar', 'safari', 'youtube', 'calculator', 'maps', 'music'],
    dock: ['phone', 'messages', 'safari', 'music'],
    unread: { mj: true, betty: true, ned: true },
  },
  '2030': {
    id: '2030',
    year: '2030',
    device: 'Galaxy Z Flip',
    deviceShort: 'Galaxy Z Flip',
    tagline: 'NO WAY HOME',
    badge: '2030',
    owner: 'PETER PARKER',
    carrier: 'NO SERVICE',
    clock: '00:03',
    dateLabel: '6월 25일 화요일',
    dateFull: '2030년 6월 25일 (화)',
    passcode: '0810',
    hint: '잊지 않으려고 남겨둔 번호 — 8월 10일 (MMDD)',
    battery: 18,
    signal: 0,
    location: 'HELL’S KITCHEN, NYC',
    subtitle: '모두가 그를 잊은 뒤. 아무도 모르는 채로 계속 지키는 중.',
    width: 404,
    height: 900,
    apps: ['messages', 'phone', 'photos', 'notes', 'calendar', 'safari', 'youtube', 'calculator', 'maps', 'music', 'tracker', 'instagram', 'dispatch'],
    dock: [],
    unread: {},
  },
}

export const APP_NAMES = {
  messages: '메시지',
  phone: '전화',
  photos: '사진',
  notes: '메모',
  calendar: '캘린더',
  safari: 'Safari',
  youtube: 'YouTube',
  calculator: '계산기',
  maps: '지도',
  music: '음악',
  tracker: '스파이디 트래커',
  instagram: 'Instagram',
  dispatch: '범죄 알림',
}

/* ---------------------------------------------------------------- NOTES */
export const NOTES = {
  '2016': [
    {
      id: 'web3',
      title: 'WEB FLUID — v3',
      date: '2016.10.06',
      pinned: true,
      body: `배치 #7 — 점도가 아직 부족함. 내일 다시.

• 살리실산 12g
• 톨루엔 40ml (창문 열 것, 진짜로)
• 고무 시멘트 3방울
• 증류수 200ml

메이 이모가 화장실에서 찾으면 → "숙제"라고 하기.
냉장고에 넣지 말 것. 지난번에 May가 샐러드 드레싱으로 오해함.

※ 슈트 웹슈터 압력 42psi. 45 넘기면 카트리지 터짐 (9/28 교훈)`,
    },
    {
      id: 'stark',
      title: 'STARK INTERNSHIP — 체크리스트',
      date: '2016.09.29',
      body: `☐ 해피에게 문자 보내기 — 보냄 (32통, 답장 0)
☐ 슈트 수선 (왼쪽 겨드랑이)
☐ 트래커 배터리 교체
☐ 미션 보고서 쓰기 — 안 씀
☑ 밴드부 그만두기 — 범죄 소탕에 집중

"Focus on school." — H.H.
학교도 하고 있어요. 두 개 다요.`,
    },
    {
      id: 'homecoming',
      title: 'HOMECOMING — 10/08',
      date: '2016.10.07',
      body: `리즈랑 같이 감.
넥타이 어디 있지 → May가 빌려준 거 (클립온)
7시에 픽업. 늦으면 안 됨. 진짜로.

스파이더맨으로 가면 안 됨.
스파이더맨으로 가면 안 됨.
...아마도.

돌아오는 길에 8번가 순찰. 30분만.`,
    },
    {
      id: 'decathlon',
      title: 'DECATHLON — 대표 문제',
      date: '2016.09.21',
      body: `Q. Who is the founder of quantum theory?
A. Max Planck. (막스 플랑크)

Q. What is the powerhouse of the cell?
A. Mitochondria. 이건 알아.

Q. 리즈가 웃을 때 오른쪽 볼이 먼저 올라간다.
→ 문제 아님. 그냥 적어봄.`,
    },
    {
      id: 'may',
      title: 'MAY에게',
      date: '2016.10.01',
      body: `생일 선물 뭐 사지.
스카프? 커피? 새 접시? (지난주에 하나 깼음)

...집에 일찍 들어가기. 이게 제일 좋아하실 듯.
랍 한 번 더 먹자고 하기.`,
    },
  ],
  '2024': [
    {
      id: 'suit',
      title: 'SUIT CHECK — MK IV',
      date: '2024.06.14',
      pinned: true,
      body: `☑ 웹 카트리지 x6 (가슴, 양 손목, 양 발목, 예비 1)
☑ HUD 재보정 — 시야 3도 어긋남
☐ 글라이더 웹 교체
☐ 나노 슈트 충전 (60%)
☑ 응급 키트 — May가 넣어줌

ARC REACTOR?
— Mr. Stark's. 가슴에 작은 태양. 내 건 그냥 배터리.
— 배터리로 충분함. 진짜로.

※ 유럽에는 슈트 안 가져감. 이번엔 진짜로.`,
    },
    {
      id: 'web4',
      title: 'WEB FLUID — v4.2',
      date: '2024.06.11',
      body: `v3보다 인장강도 18% 향상. 건조 0.4초.

• 살리실산 14g
• 톨루엔 45ml
• 고무 시멘트 4방울
• 증류수 220ml

실패한 배치:
#12 — 너무 묽음 (비 오는 날)
#15 — 너무 끈적임 (신발에 붙어서 20분 잡혀 있었음)
#18 — 냄새. 학교 사물함에서 냄새남. 폐기.

다음엔 발수 코팅 테스트.`,
    },
    {
      id: 'mit',
      title: 'MIT ESSAY — draft 3',
      date: '2024.05.30',
      body: `"I grew up in Queens, in an apartment where the radiator makes a sound like a distant train..."

...no. 너무 예쁘게 쓰려고 함.

진짜 쓸 것:
나는 남을 돕는 일을 선택했다. 어떤 날은 숙제를 못 끝냈다. 어떤 날은 약속에 늦었다. 그 선택이 옳았는지는 아직 모른다.

...이 문장이 너무 솔직한가. 그게 좋은 건가.

MJ는 "그냥 네가 한 일을 쓰라"고 했다. 내가 한 일은 대부분 아무도 모른다.`,
    },
    {
      id: 'maylist',
      title: "MAY'S LIST",
      date: '2024.06.08',
      body: `우유
계란
세제
생일 촛불 (초 3개짜리)
— 그리고 피터, 네가 뭘 하든 엄마는 네 편이야.

내가 쓴 거 아님. May가 폰에 남겨둔 메모.
지우지 말자.`,
    },
    {
      id: 'mj',
      title: 'MJ',
      date: '2024.06.13',
      body: `커피: 블랙. 설탕 없음. (한 번 잘못 시켜서 하루 종일 눈치 봄)
웃을 때 왼쪽 볼이 먼저 올라감.
무서운 영화에서 무서운 척 안 함. 진짜로 무서워함.
"Don't text and swing." — 진심으로 걱정해서 한 말.

...이걸 왜 적고 있지.
잊지 않으려고.`,
    },
  ],
  '2030': [
    {
      id: 'rent',
      title: '월세 · 6월',
      date: '2030.06.20',
      pinned: true,
      body: `월세 1,850
전기 92
인터넷 60
웹 원료 140 (톨루엔 값 올랐음)
필름 2롤 36

수입:
데일리 뷰글 프리랜스 — 900 (지난달 1,200, 컷당 단가 내림)
경찰 스캐너 수리 — 0 (고장남)

남은 돈: 212
라면 12봉 사두기.`,
    },
    {
      id: 'web9',
      title: '거미줄 v9 — 예산판',
      date: '2030.06.18',
      body: `살리실산 대신 아스피린 (순도 낮음, 2배 넣기)
톨루엔 대신 라커 신나 (냄새 심함, 옥상에서 작업)
고무 시멘트는 그대로

인장강도 v4.2의 78%. 짧은 이동용으로만.
건물 사이는 2줄. 1줄은 끊어짐 (6/17, 왼쪽 어깨).

다음 달엔 제대로 된 원료 사기. 진짜로.`,
    },
    {
      id: 'remember',
      title: '잊지 말 것',
      date: '2030.06.25',
      body: `MJ — 커피는 블랙. 웃을 때 왼쪽 볼.
NED — 레고 데스스타, 아직 지하실에 있음. 생일 6/27.
MAY — 8월 10일. "우리 생일"이라고 했던 말. 랍.
HAPPY — "You did good, kid." 마지막으로 들은 칭찬.

나는 기억해.
그거면 돼.

...그거면 돼?`,
    },
    {
      id: 'shoot',
      title: '촬영 마감',
      date: '2030.06.24',
      body: `6/26 05:00 — 미드타운 화재 현장 (데일리 뷰글)
렌즈 35mm, 조리개 2.8, ISO 1600
필름 두 롤. 디지털 백업.

현장 도착 20분 전에 도착할 것.
소방관에게 "프레스"라고 말하면 통과됨. (프레스 아님. 미안.)

사진 6장 중 1장만 쓸 수 있으면 성공.`,
    },
    {
      id: 'dewolff',
      title: 'DEWOLFF',
      date: '2030.06.22',
      body: `무전 주파수 155.475
12관할. 21:30 정기 연락 (가끔 00:03)
커피는 블랙, 설탕 두 개. 아이러니.

"수면은 경찰 무전기 없는 사람들이나 하는 거죠."
— 말해놓고 그날 밤 4시간 잤다.

Kinpin 쪽 움직임: 44번가, 부두, 12번가.
계속 지켜볼 것.`,
    },
  ],
}

/* -------------------------------------------------------------- CALENDAR */
export const CALENDARS = {
  '2016': {
    year: 2016,
    month: 10,
    monthLabel: '2016년 10월',
    firstDow: 6, // 0=Sun … 6=Sat
    days: 31,
    today: 8,
    events: [
      { day: 1, time: '23:00', title: '웹 플루이드 배치 #7', desc: '점도 테스트. 창문 열기.' },
      { day: 3, time: '15:30', title: '경시대회 연습', desc: '도서관 2층. 리즈가 기다림.' },
      { day: 5, time: '18:00', title: '학교 신문 사진 마감', desc: '미드타운 TV — 베티에게 전달.' },
      { day: 7, time: '21:00', title: '홈커밍 전야 — 슈트 점검', desc: '웹 카트리지, HUD, 넥타이.' },
      { day: 8, time: '19:00', title: '홈커밍 댄스', desc: '리즈와 함께. 7시 픽업. 늦지 말 것.' },
      { day: 9, time: '18:00', title: 'May와 저녁 (랍)', desc: '가족의 밤. 폰 내려놓기.' },
      { day: 12, time: '16:00', title: '덤프스터 다이빙 연습', desc: '옥상. 30분만.' },
    ],
    timeslip: {
      to: '2024',
      dateLabel: '2024. 12. 25.',
      title: 'CHRISTMAS',
      sub: 'THE BLIP · 5년의 공백',
      detail: '크리스마스. 타노스의 핑거 스냅 이후 처음으로 돌아온 겨울. 피터, 네드, MJ, 메이 — 그리고 세상의 절반.',
    },
  },
  '2024': {
    year: 2024,
    month: 7,
    monthLabel: '2024년 7월',
    firstDow: 1, // July 1 2024 = Monday
    days: 31,
    today: 3,
    events: [
      { day: 1, time: '16:00', title: 'MJ와 커피', desc: '피터 팬 도넛. 블랙, 설탕 없음.' },
      { day: 2, time: '06:30', title: '유럽에서 귀국', desc: '런던 → JFK. 6시간 비행. 잠 못 잠.' },
      { day: 2, time: '16:03', title: '데일리 뷰글 생중계', desc: '타임스퀘어 전광판. 정체 폭로.' },
      { day: 3, time: '16:30', title: 'MJ에게 설명하기', desc: '뭐라고 말해야 하지.' },
      { day: 4, time: '19:00', title: 'May & Happy 저녁', desc: 'Happy가 요리한다고 함.' },
      { day: 9, time: '10:00', title: 'MIT 기숙사 투어', desc: 'Ned랑. 기차 3시간.' },
      { day: 15, time: '00:00', title: '성소 방문 (예정)', desc: '177A 블리커 스트리트. 닥터 스트레인지.' },
    ],
    timeslip: {
      to: '2030',
      dateLabel: '2024. 12. 25.',
      title: 'CHRISTMAS: 홀로서기',
      sub: 'FORGET SPELL · 모두가 나를 잊는다',
      detail: '닥터 스트레인지의 망각 주문. 자유의 여신상 결전 이후, 세상은 피터 파커를 지운다. 남은 건 슈트와 이름뿐.',
    },
  },
  '2030': {
    year: 2030,
    month: 6,
    monthLabel: '2030년 6월',
    firstDow: 6, // June 1 2030 = Saturday
    days: 30,
    today: 25,
    events: [
      { day: 20, time: '09:00', title: '월세 자동이체', desc: '1,850. 잔고 확인.' },
      { day: 22, time: '12:00', title: '웹 원료 주문', desc: '아스피린, 라커 신나. 옥상 작업.' },
      { day: 24, time: '05:00', title: '데일리 뷰글 촬영 마감', desc: '미드타운 화재 현장. 필름 2롤.' },
      { day: 25, time: '00:03', title: 'DeWolff 정기 무전', call: 'dewolff-2030', desc: '155.475 MHz. 12관할.' },
      { day: 27, time: '—', title: 'Ned 생일', desc: '축하 문자는 보내지 않기. 보내면 안 됨.' },
      { day: 30, time: '21:00', title: '렌즈 클리닝', desc: '35mm. 곰팡이 조심.' },
    ],
    timeslip: null,
  },
}

/* ---------------------------------------------------------------- SAFARI */
export const SAFARI = {
  '2016': {
    start: 'about:blank',
    bookmarks: [
      { label: 'Daily Bugle', url: 'dailybugle.net' },
      { label: 'Queens Public Library', url: 'queenslibrary.org' },
      { label: 'MIT — Admissions', url: 'mit.edu/admissions' },
      { label: 'Star Wars Wiki', url: 'starwars.fandom.com' },
    ],
    history: ['dailybugle.net', 'queenslibrary.org', 'midtownscience.edu'],
    articles: [
      {
        id: 'menace',
        source: 'DAILY BUGLE',
        date: '2016.10.07',
        headline: 'SPIDER-MAN: THREAT OR MENACE?',
        dek: '“He wears a mask. What is he hiding?” — J. Jonah Jameson',
        accent: '#c8102e',
        body: [
          'By J. JONAH JAMESON, Editor-in-Chief',
          'Let me be clear about something. I have nothing against a man in red and blue spandex who climbs walls and shoots white goo at criminals. Some of my best friends climb walls.',
          'But ask yourself this: why the mask? What is he hiding? A face? A record? A weakness? The people of this city deserve to know who is swinging over their heads at three in the morning.',
          'I am not saying he is a menace. I am saying he is a MENACE. There is a difference, and it is in capital letters.',
          'Also, he keeps leaving webs on the subway. Clean up after yourselves, heroes.',
        ],
      },
      {
        id: 'sciencefair',
        source: 'QUEENS WEEKLY',
        date: '2016.09.30',
        headline: 'QUEENS TEEN WINS SCIENCE FAIR — “It’s just web fluid,” he says',
        dek: 'Midtown School of Science & Technology student takes first prize for a “tensile adhesive polymer.”',
        accent: '#1f7a5a',
        body: [
          'A sophomore at Midtown School of Science & Technology took home first prize at the borough science fair this week with a demonstration of a synthetic polymer that, according to the judges, “should not exist.”',
          'The student, who asked not to be named, told the Bugle that the material was “just web fluid,” and that he had been working on it “in the kitchen, mostly.”',
          'His aunt, who attended the fair, said she was “very proud” and also “very confused about the ceiling.”',
        ],
      },
      {
        id: 'internship',
        source: 'STARK INDUSTRIES',
        date: '2016.08.20',
        headline: 'STARK INDUSTRIES INTERNSHIP APPLICATIONS OPEN',
        dek: '“We’re looking for people who look at a problem and see a door.”',
        accent: '#b8860b',
        body: [
          'Stark Industries is now accepting applications for its Fall 2016 internship program.',
          'Candidates should demonstrate excellence in engineering, physics, or “the general area of figuring things out.”',
          'Please do not call the main office to ask about your application. Please do not call the main office at all.',
        ],
      },
    ],
  },
  '2024': {
    start: 'about:blank',
    bookmarks: [
      { label: 'Daily Bugle', url: 'dailybugle.net' },
      { label: 'MIT — Admissions', url: 'mit.edu/admissions' },
      { label: 'EuroRail', url: 'eurail.com' },
      { label: 'Peter Pan Donuts', url: 'peterpandonuts.com' },
    ],
    history: ['dailybugle.net', 'eurail.com', 'mit.edu'],
    articles: [
      {
        id: 'mysterio',
        source: 'DAILY BUGLE',
        date: '2024.07.02',
        headline: 'SPIDER-MAN: MURDERER?',
        dek: 'Mysterio’s final message names the wall-crawler: “Peter Parker.”',
        accent: '#c8102e',
        body: [
          'By J. JONAH JAMESON',
          'I told you. I TOLD YOU. For years I have been saying that the masked menace was hiding something, and today, from beyond the grave, a hero named Mysterio has handed us the truth on a silver platter.',
          'The man behind the mask is Peter Parker. A teenager. From Queens.',
          'We have obtained footage of the incident in London, where Mysterio — a hero who gave his life fighting the elementals — was struck down by Spider-Man himself.',
          'Is this the face of a hero? Or the face of a kid who got lucky with a science experiment? You decide. I have already decided. Menace.',
        ],
      },
      {
        id: 'nightmonkey',
        source: 'THE NEW YORK TORCH',
        date: '2024.06.28',
        headline: 'NIGHT MONKEY: HERO OR HOAX?',
        dek: 'A masked figure with a magic ring is fighting crime in Hell’s Kitchen. Or is he?',
        accent: '#5b3fa8',
        body: [
          'Residents of Hell’s Kitchen report a new vigilante: a man in a red suit who appears to teleport, or at least to be very good at stairs.',
          '“He told me to stay indoors and then he was gone,” said one witness. “Also he asked me if I had seen a lawyer.”',
          'The 12th Precinct declined to comment, other than to say that “the mask situation is getting out of hand.”',
        ],
      },
      {
        id: 'mit',
        source: 'MIT NEWS',
        date: '2024.06.20',
        headline: 'EARLY ACTION ADMITS 1,200 STUDENTS',
        dek: '“The Class of 2029 is our most curious yet.”',
        accent: '#8b1a1a',
        body: [
          'MIT has admitted 1,200 students in its early action round, including several from New York City public schools.',
          'Admissions officers noted a rise in applicants describing themselves as “self-taught” in fields ranging from robotics to “applied chemistry (kitchen).”',
          'One applicant’s essay reportedly began with the line: “I grew up in Queens, in an apartment where the radiator makes a sound like a distant train.”',
        ],
      },
      {
        id: 'blip',
        source: 'THE ATLANTIC',
        date: '2024.05.12',
        headline: 'THE BLIP, FIVE YEARS LATER: A CITY THAT CAME BACK',
        dek: 'What does it mean to return to a world that kept living without you?',
        accent: '#1f4e79',
        body: [
          'Five years after the Blip, New York is still counting. The returned found their apartments rented, their jobs filled, their siblings older than them.',
          '“I missed my daughter’s whole childhood,” one Queens resident said. “She missed my whole death. We’re even, I guess.”',
          'The city has a word for the returned now: “blipped.” It is not a kind word, but it is a shared one.',
        ],
      },
    ],
  },
  '2030': {
    start: 'about:blank',
    bookmarks: [
      { label: 'Daily Bugle', url: 'dailybugle.net' },
      { label: 'NYPD Scanner', url: 'broadcastify.com' },
      { label: 'The Grateful Ned', url: 'thegratefulned42.com' },
      { label: 'Sanctum', url: '177a.bleecker' },
    ],
    history: ['dailybugle.net', 'thegratefulned42.com', 'broadcastify.com'],
    articles: [
      {
        id: 'fire',
        source: 'DAILY BUGLE',
        date: '2030.06.26',
        headline: 'SPIDER-MAN PULLS 12 FROM MIDTOWN FIRE — “He was gone before we could thank him”',
        dek: 'A masked man with no name. Again.',
        accent: '#c8102e',
        body: [
          'A six-story building on West 44th caught fire just after midnight. Twelve residents were carried out. The man who carried them did not stay for pictures.',
          '“He kept saying ‘go, go, go’ and then he was on the roof,” said firefighter Angela Ruiz. “I’ve been doing this nineteen years. I’ve never seen anyone move like that.”',
          'No one has confirmed the identity of the vigilante. No one has confirmed that he exists at all. The Bugle has been asking the same question for fifteen years: who is Spider-Man?',
          'We still do not know. Whoever he is, he was gone before the cameras arrived.',
        ],
      },
      {
        id: 'nobody',
        source: 'THE NEW YORKER',
        date: '2030.05.04',
        headline: 'THE MAN NO ONE REMEMBERS',
        dek: 'A story with no sources, no photographs, and no one who will confirm it.',
        accent: '#333333',
        body: [
          'There is a story people tell in Queens, usually late, usually after a few drinks. It is about a kid who saved the world and then asked everyone to forget him.',
          'The story has no name in it. When you ask who the kid was, people shrug. “You know,” they say. “The one from the news.” But there is no one from the news.',
          'I spent six months looking for him. I found an apartment in Hell’s Kitchen with a camera on the table, a spare mask in a drawer, and a rent bill paid in cash. No name on the lease.',
          'I am not saying he exists. I am saying the rent gets paid.',
        ],
      },
      {
        id: 'grateful',
        source: 'THE GRATEFUL NED — EP. 42',
        date: '2030.04.18',
        headline: '“The Guy Who Saved Me” — with Betty Brant',
        dek: 'Ned Leeds on the night he says a spider-man saved his life, and why he still leaves the porch light on.',
        accent: '#7b3fa0',
        body: [
          'NED: There was this guy. In high school. He was always late, and he always had a reason, and the reason was never true, and it was also always true. You know?',
          'BETTY: Do you remember his name?',
          'NED: That’s the thing. I don’t. I remember the feeling. I remember he was my best friend. I remember he had this stupid backpack with a broken zipper.',
          'NED: Sometimes I leave the porch light on. I don’t know why. Betty thinks it’s for the mail.',
          'BETTY: It’s not for the mail.',
          'NED: It’s not for the mail.',
        ],
      },
      {
        id: 'fisk',
        source: 'DAILY BUGLE',
        date: '2030.06.20',
        headline: 'KINGPIN’S SHADOW: HELL’S KITCHEN ARMS DEALING SURGES',
        dek: 'Police scanners report “military-grade hardware” moving east toward the docks.',
        accent: '#8a1c1c',
        body: [
          'Sources inside the 12th Precinct say a series of armored-car thefts is connected to a network operating under the name of Wilson Fisk.',
          '“They’re not stealing money,” one detective said. “They’re stealing what moves the money.”',
          'The department has declined to comment on reports of a masked vigilante assisting with the investigation, other than to say that “we do not endorse vigilantes.”',
        ],
      },
    ],
  },
}

/* ---------------------------------------------------------------- PHOTOS */
export const PHOTOS = {
  '2016': [
    { id: 'p1', kind: 'mask', title: '첫 슈트', caption: '메이가 잠들고 나서 찍은 셀카. 플래시 끄는 걸 깜빡했다.', date: '2016.09.12' },
    { id: 'p2', kind: 'city', title: '퀸즈, 6시', caption: '옥상에서. 숙제 안 하고 올라옴.', date: '2016.09.20' },
    { id: 'p3', kind: 'friends', title: 'Ned & Peter', caption: '레고 데스스타 앞에서. 네드가 눈 감으라고 했는데 안 감았다.', date: '2016.09.24' },
    { id: 'p4', kind: 'lego', title: '데스스타', caption: '3,000피스. 8개월. 거의 다 됐다.', date: '2016.09.24' },
    { id: 'p5', kind: 'may', title: 'May', caption: '랍 먹다가 웃는 얼굴. 이건 지우면 안 됨.', date: '2016.09.18' },
    { id: 'p6', kind: 'sunset', title: '라과디아', caption: '비행기 착륙. 이상하게 마음이 놓였다.', date: '2016.08.28' },
    { id: 'p7', kind: 'web', title: '실험 #7', caption: '천장에 붙여둔 웹. 3시간 뒤에도 멀쩡했다.', date: '2016.10.03' },
    { id: 'p8', kind: 'letter', title: '인턴십', caption: '스타크 인더스트리 인턴증. 사진은 왜 이렇게 잘 나왔지.', date: '2016.08.25' },
    { id: 'p9', kind: 'homecoming', title: '10월 8일', caption: '넥타이. 클립온. 들키면 안 됨.', date: '2016.10.08' },
  ],
  '2024': [
    { id: 'q1', kind: 'friends', title: 'MJ & Ned', caption: '공항 가는 길. 네드가 모자를 세 개 썼다.', date: '2024.06.17' },
    { id: 'q2', kind: 'letter', title: 'MIT', caption: '봉투를 뜯지 않았다. 아직.', date: '2024.06.21' },
    { id: 'q3', kind: 'coffee', title: 'Peter Pan', caption: '블랙, 설탕 없음. MJ는 크림 많이.', date: '2024.07.01' },
    { id: 'q4', kind: 'city', title: 'Midtown', caption: '전광판 앞. 이 사진을 찍은 5분 뒤에 모든 게 바뀌었다.', date: '2024.07.02' },
    { id: 'q5', kind: 'mask', title: 'MK IV', caption: '수트 체크. 왼쪽 겨드랑이 아직 안 고침.', date: '2024.06.14' },
    { id: 'q6', kind: 'may', title: 'May', caption: '저녁. Happy가 사진을 찍어줬다. 손이 떨렸나 보다.', date: '2024.06.06' },
    { id: 'q7', kind: 'europe', title: 'Praha', caption: '유럽. 하늘색이 달랐다.', date: '2024.06.27' },
    { id: 'q8', kind: 'web', title: 'v4.2', caption: '인장 테스트. 18% 향상. (실패 3번)', date: '2024.06.11' },
    { id: 'q9', kind: 'sunset', title: 'Queens', caption: '집. 돌아왔을 때의 색.', date: '2024.06.24' },
  ],
  '2030': [
    { id: 'r1', kind: 'neon', title: 'Hell’s Kitchen', caption: '새벽 2시. 간판이 다 켜져 있다.', date: '2030.06.23' },
    { id: 'r2', kind: 'mask', title: 'MK VII', caption: '직접 만들었다. 이제 토니 스타크는 없다.', date: '2030.05.30' },
    { id: 'r3', kind: 'rooftop', title: '44번가', caption: '불 난 건물. 12명. 카메라는 늦게 도착했다.', date: '2030.06.26' },
    { id: 'r4', kind: 'coffee', title: '커피', caption: '블랙. 설탕 없음. 누구 생각인지는 안 적는다.', date: '2030.06.10' },
    { id: 'r5', kind: 'may', title: '사진첩에서', caption: '이 사진만 남았다. 얼굴은 기억나는데 목소리가 가끔 안 난다.', date: '2016.09.18' },
    { id: 'r6', kind: 'web', title: 'v9', caption: '예산판. 78%. 건물 사이 한 번은 끊어졌다.', date: '2030.06.18' },
    { id: 'r7', kind: 'sunset', title: '퀸즈', caption: '한 번만 더 가보고 싶다. 문 앞까지만.', date: '2030.06.02' },
    { id: 'r8', kind: 'lego', title: '지하실', caption: '네드네 집. 창문으로 봤다. 아직 거기 있다.', date: '2030.06.28' },
    { id: 'r9', kind: 'letter', title: '월세', caption: '현금. 이름 없이. 이게 내 이름이다.', date: '2030.06.20' },
  ],
}

/* ------------------------------------------------------------------ MAPS */
export const MAPS = {
  '2016': {
    style: 'paper',
    pins: [
      { id: 'home', x: 31, y: 62, label: 'Forest Hills', sub: '아파트', desc: '피터와 May의 집. 창문 밖 옥상으로 바로 나갈 수 있음.' },
      { id: 'school', x: 52, y: 40, label: 'Midtown School of Science & Technology', sub: '학교', desc: '학력 경시대회 팀. 리즈, MJ, 네드.' },
      { id: 'delmar', x: 37, y: 55, label: "Delmar's Deli-Grocery", sub: '샌드위치', desc: 'Mr. Delmar가 항상 웃으면서 인사한다. 웹슈터 조심.' },
      { id: 'tower', x: 62, y: 33, label: 'Stark Tower', sub: '미드타운', desc: '이사 중. Happy가 아주 바쁘다.' },
      { id: 'library', x: 45, y: 49, label: 'Queens Library', sub: '도서관', desc: '경시대회 연습. MJ가 기다린다.' },
    ],
  },
  '2024': {
    style: 'paper',
    pins: [
      { id: 'home', x: 31, y: 62, label: 'Forest Hills', sub: '아파트', desc: 'May와 피터. Happy가 자주 온다.' },
      { id: 'school', x: 52, y: 40, label: 'Midtown School of Science & Technology', sub: '학교', desc: '졸업식은 아직 안 했다.' },
      { id: 'sanctum', x: 41, y: 68, label: 'Sanctum Sanctorum', sub: '177A Bleecker St', desc: '이상한 창문. 닥터 스트레인지.' },
      { id: 'delmar', x: 37, y: 55, label: "Delmar's", sub: '델리', desc: '샌드위치 #5. 두 번 눌러야 웹슈터가 나온다.' },
      { id: 'mid', x: 55, y: 34, label: 'Times Square', sub: '전광판', desc: '2024.07.02. 이곳에서 모든 게 끝났다.' },
    ],
  },
  '2030': {
    style: 'night',
    pins: [
      { id: 'home', x: 48, y: 58, label: 'Hell’s Kitchen', sub: '월세 1,850', desc: '카메라, 니트로, 라면 12봉. 이름 없는 집.' },
      { id: 'precinct', x: 45, y: 48, label: '12th Precinct', sub: 'DeWolff', desc: '무전 155.475. 커피 블랙, 설탕 두 개.' },
      { id: 'fire', x: 60, y: 40, label: 'West 44th', sub: '어젯밤 화재', desc: '12명 구조. 카메라는 늦었다.' },
      { id: 'sanctum', x: 40, y: 66, label: 'Sanctum', sub: '닿지 않는 곳', desc: '문은 열린다. 들어가면 아무도 나를 모른다.' },
      { id: 'queens', x: 63, y: 72, label: 'Forest Hills', sub: '창밖으로만', desc: '메이 이모의 창문. 불이 꺼져 있다.' },
    ],
  },
}

/* ----------------------------------------------------------------- MUSIC */
export const MUSIC = {
  '2016': {
    playlist: 'Peter’s Junk Drawer',
    tracks: [
      { id: 't1', title: 'Blitzkrieg Bop', artist: 'Ramones', album: 'Ramones', dur: 136, color: '#c8102e', emoji: '⚡', note: '벨소리' },
      { id: 't2', title: 'A-Punk', artist: 'Vampire Weekend', album: 'Vampire Weekend', dur: 139, color: '#e0a030', emoji: '🎸' },
      { id: 't3', title: 'Space Oddity', artist: 'David Bowie', album: 'Space Oddity', dur: 316, color: '#4a6fa5', emoji: '🚀' },
      { id: 't4', title: 'Back In Black', artist: 'AC/DC', album: 'Back In Black', dur: 255, color: '#222222', emoji: '🕶' },
      { id: 't5', title: 'Should I Stay or Should I Go', artist: 'The Clash', album: 'Combat Rock', dur: 187, color: '#7a1f2b', emoji: '🥁' },
    ],
  },
  '2024': {
    playlist: 'Peter’s Junk Drawer (복원됨)',
    tracks: [
      { id: 'u1', title: 'I Wanna Be Your Boyfriend', artist: 'Ramones', album: 'Ramones', dur: 142, color: '#c8102e', emoji: '💌' },
      { id: 'u2', title: 'Mr. Blue Sky', artist: 'Electric Light Orchestra', album: 'Out of the Blue', dur: 303, color: '#4a9fd8', emoji: '☀️' },
      { id: 'u3', title: 'Heroes', artist: 'David Bowie', album: '“Heroes”', dur: 371, color: '#3d4a6b', emoji: '🌌' },
      { id: 'u4', title: 'Under Pressure', artist: 'Queen & David Bowie', album: 'Hot Space', dur: 248, color: '#5c4a8a', emoji: '🌡' },
      { id: 'u5', title: 'Blitzkrieg Bop', artist: 'Ramones', album: 'Ramones', dur: 136, color: '#c8102e', emoji: '⚡' },
    ],
  },
  '2030': {
    playlist: 'NO SIGNAL',
    tracks: [
      { id: 'v1', title: 'Sling Shot', artist: 'NIGHTSHIFT', album: 'Borrowed Light', dur: 214, color: '#00b3c8', emoji: '🌐' },
      { id: 'v2', title: 'Five Years', artist: 'DUST & ECHO', album: 'Dust', dur: 268, color: '#7a2f4a', emoji: '🌫' },
      { id: 'v3', title: 'No Signal', artist: 'K.O.', album: 'Static', dur: 198, color: '#2f4a7a', emoji: '📡' },
      { id: 'v4', title: 'Blitzkrieg Bop', artist: 'Ramones', album: 'Ramones (2016 rip)', dur: 136, color: '#c8102e', emoji: '⚡', note: '다운로드됨 · 2016' },
      { id: 'v5', title: 'Leave The Light On', artist: 'M. JONES', album: 'unreleased', dur: 231, color: '#8a6a2f', emoji: '💡', note: '출처 불명' },
    ],
  },
}

/* --------------------------------------------------------------- YOUTUBE */
export const VIDEOS = {
  '2016': [
    {
      id: 'y0',
      title: 'SPIDEY SIGHTING?? filmed in Queens ten minutes ago 🕷️',
      channel: 'Queens Citizen Report',
      channelKo: '퀸즈 시민 제보',
      views: '12K',
      dur: '00:05',
      art: 'spidey',
      video: 'video/spidey-sighting.mp4',
      poster: 'assets/video/spidey-poster.jpg',
      desc: 'Shot in an alley off 71st in Queens about ten minutes ago. I honestly cannot tell if that is a person or a very large spider. Four seconds of footage, no edits.',
    },
    { id: 'y1', title: 'How to Make Fake Spider Webs (REAL)', channel: 'MakerGuy', views: '2.1M', dur: '12:04', art: 'web', desc: 'Halloween prop webs that actually hold. Do NOT try this at home. Seriously. I got stuck to my ceiling for six hours.' },
    { id: 'y2', title: 'LEGO Death Star: 3,000 Piece Time-Lapse', channel: 'Ned Builds', views: '48K', dur: '18:22', art: 'lego', desc: '8 months. One broken piece. One broken friendship (just kidding).' },
    { id: 'y3', title: 'Physics of a Falling Elevator', channel: 'MIT OpenCourseWare', views: '812K', dur: '47:11', art: 'physics', desc: 'Lecture 12. Watch at 1.5x. Or don’t.' },
    { id: 'y4', title: 'Star Wars: Every Lightsaber Duel Ranked', channel: 'ScreenRank', views: '5.7M', dur: '22:38', art: 'starwars', desc: 'Number one will surprise you (it’s the one you’re thinking of).' },
  ],
  '2024': [
    { id: 'y5', title: 'SPIDER-MAN EXPOSED: The Truth', channel: 'Daily Bugle', views: '19M', dur: '08:12', art: 'bugle', desc: 'J. Jonah Jameson breaks down the footage everyone is talking about.' },
    { id: 'y6', title: 'How I Got Into MIT (honest)', channel: 'Betty Brant', views: '1.4M', dur: '11:46', art: 'mit', desc: 'Essays, interviews, and the one thing nobody tells you.' },
    { id: 'y7', title: 'Europe on $40 a Day: Venice', channel: 'TravelBroke', views: '760K', dur: '15:02', art: 'europe', desc: 'Cheap trains, expensive coffee.' },
    { id: 'y8', title: 'Ned Leeds: Guy in the Chair (Documentary)', channel: 'Midtown TV', views: '92K', dur: '27:19', art: 'ned', desc: 'A student film about the best friend of a certain friendly neighborhood hero.' },
  ],
  '2030': [
    { id: 'y9', title: 'SPIDER-MAN CAUGHT ON CAMERA — 44th ST FIRE', channel: 'NYC NOW', views: '4.8M', dur: '03:41', art: 'fire', desc: 'Twelve people. One mask. No name.' },
    { id: 'y10', title: 'The Man No One Remembers (Full Investigation)', channel: 'The Grateful Ned', views: '2.2M', dur: '42:07', art: 'podcast', desc: 'Episode 42. With Betty Brant. I still don’t know his name.' },
    { id: 'y11', title: 'KINGPIN: The Empire After Fisk', channel: 'Daily Bugle', views: '6.1M', dur: '16:55', art: 'kingpin', desc: 'Who runs Hell’s Kitchen now?' },
    { id: 'y12', title: 'Leaving the Porch Light On', channel: 'Ned Leeds', views: '310K', dur: '05:12', art: 'porch', desc: 'A short film about waiting for someone who isn’t coming.' },
  ],
}

/* ------------------------------------------------------------ INSTAGRAM */
export const REELS = [
  { id: 'reel1', user: 'thegratefulned42', name: 'Ned Leeds', caption: 'grad day 🎓 still can’t believe we made it. MIT class of 2029 (ish)', music: 'original audio — nedleeds', likes: '12.4K', comments: 318, art: 'grad', tags: ['#MIT', '#classof2029'] },
  { id: 'reel2', user: 'thegratefulned42', name: 'Ned Leeds', caption: 'betty said yes to the apartment. and to me. mostly the apartment 🏠', music: 'Mr. Blue Sky — ELO', likes: '8,921', comments: 204, art: 'apartment', tags: ['#betty', '#nyc'] },
  { id: 'reel3', user: 'thegratefulned42', name: 'Ned Leeds', caption: 'still building legos at 26. the death star lives in my basement. it’s a museum now 🧱', music: 'original audio — nedleeds', likes: '21.7K', comments: 903, art: 'lego', tags: ['#lego', '#deathstar'] },
  { id: 'reel4', user: 'thegratefulned42', name: 'Ned Leeds', caption: 'porch light’s still on. don’t know why. betty says it’s for the mail.', music: 'Leave The Light On — M. Jones', likes: '31.2K', comments: 1.2, commentsLabel: '1.2K', art: 'porch', tags: ['#throwback', '#nyc'] },
]

/* -------------------------------------------------------------- DISPATCH */
export const DISPATCH = {
  alert: {
    code: 'ALERT',
    title: '10-33 · 44TH ST',
    lines: ['맨해튼 44번가 — 중화기 소지 차량 추격전', '용의자 4명. 동쪽 부두 방향.', '인근 자경단 개입 요청 (12관할)'],
    time: '00:03:12',
  },
  scanner: [
    { t: '00:03:12', freq: '155.475', text: '1WPR1 — 44번가에서 10-33. 장갑차 탈취 차량 동쪽 이동 중.' },
    { t: '00:03:26', freq: '155.475', text: '12관할 — 요청 확인. 자경단 채널 연계.' },
    { t: '00:03:41', freq: '155.475', text: 'DeWolff: 스파이더, 이 주파수 듣고 있나?' },
    { t: '00:03:55', freq: '155.475', text: '차량 3대. 부두 진입로 봉쇄 필요.' },
    { t: '00:04:08', freq: '155.475', text: '경고 — 중화기. 접근 시 주의.' },
  ],
}

/* --------------------------------------------------------------- TRACKER */
export const TRACKER = {
  targets: [
    { id: 'tg1', label: '장갑차 · 44th', x: 62, y: 46, type: 'hostile', dist: '0.4 mi' },
    { id: 'tg2', label: '부두 진입로', x: 74, y: 58, type: 'hostile', dist: '0.9 mi' },
    { id: 'tg3', label: '12관할', x: 44, y: 40, type: 'friendly', dist: '0.2 mi' },
    { id: 'tg4', label: '민간인 신호 3', x: 55, y: 66, type: 'civilian', dist: '0.3 mi' },
  ],
  ticker: [
    'X에 스파이디 출몰을 공유하세요 — SHARE SPIDEY SIGHTINGS ON X',
    'BREAKING — 44TH ST: ARMORED VEHICLE PURSUIT · HEAVY ARTILLERY REPORTED',
    'NYPD 12TH PCT — REQUESTING VIGILANTE ASSISTANCE · CHANNEL 155.475',
    'MIDTOWN: 3 CIVILIANS CLEARED · NO CASUALTIES',
    'KINGPIN NETWORK — MOVEMENT EAST TOWARD THE DOCKS',
  ],
}
