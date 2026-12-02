/** 시대별 세계관 · 로어 콘텐츠 데이터 (앱 화면용) */

export const ERAS = {
  '2016': {
    id: '2016',
    year: '2016',
    device: 'iPhone 3GS',
    deviceShort: 'iPhone 3GS',
    tagline: 'HOMECOMING',
    badge: '2016 · FALL',
    badgeKo: '2016 · 가을',
    owner: 'PETER PARKER',
    carrier: 'AT&T',
    clock: '23:12',
    dateLabel: 'Saturday, October 8',
    dateLabelKo: '10월 8일 토요일',
    dateFull: 'October 8, 2016 (Sat)',
    dateFullKo: '2016년 10월 8일 (토)',
    passcode: '0810',
    hint: 'My birthday — August 10 (MMDD)',
    hintKo: '내 생일 — 8월 10일 (MMDD)',
    battery: 62,
    signal: 3,
    location: 'FOREST HILLS, QUEENS',
    subtitle: 'Fifteen, home from the Civil War. Inherited Aunt May’s old phone.',
    subtitleKo: '시빌 워에서 돌아온 15세. 메이 이모의 헌 폰을 물려받았다.',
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
    badge: '2024 · JUNE',
    badgeKo: '2024 · 6월',
    owner: 'PETER PARKER',
    carrier: 'Verizon',
    clock: '23:41',
    dateLabel: 'Wednesday, July 3',
    dateLabelKo: '7월 3일 수요일',
    dateFull: 'July 3, 2024 (Wed)',
    dateFullKo: '2024년 7월 3일 (수)',
    passcode: '0810',
    hint: 'Still my birthday. August 10 (MMDD)',
    hintKo: '아직도 내 생일. 8월 10일 (MMDD)',
    battery: 34,
    signal: 4,
    location: 'FOREST HILLS, QUEENS',
    subtitle: 'Twenty-three, back from the Blip. The day after his identity went public.',
    subtitleKo: '블립에서 돌아온 23세. 정체가 전 세계에 폭로된 다음 날.',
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
    dateLabel: 'Tuesday, June 25',
    dateLabelKo: '6월 25일 화요일',
    dateFull: 'June 25, 2030 (Tue)',
    dateFullKo: '2030년 6월 25일 (화)',
    passcode: '0810',
    hint: 'A number I kept so I wouldn’t forget — August 10 (MMDD)',
    hintKo: '잊지 않으려고 남겨둔 번호 — 8월 10일 (MMDD)',
    battery: 18,
    signal: 0,
    location: 'HELL’S KITCHEN, NYC',
    subtitle: 'After everyone forgot him. Still watching, with no one knowing.',
    subtitleKo: '모두가 그를 잊은 뒤. 아무도 모르는 채로 계속 지키는 중.',
    width: 404,
    height: 900,
    apps: ['messages', 'phone', 'photos', 'notes', 'calendar', 'safari', 'youtube', 'calculator', 'maps', 'music', 'tracker', 'instagram', 'dispatch'],
    dock: ['phone', 'messages', 'safari', 'tracker'],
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
      body: `Batch #7 — viscosity still off. Again tomorrow.

• Salicylic acid 12g
• Toluene 40ml (open a window, seriously)
• Rubber cement 3 drops
• Distilled water 200ml

If Aunt May finds this in the bathroom → say it’s "homework."
Do not put it in the fridge. Last time May mistook it for salad dressing.

※ Suit web-shooter pressure 42psi. Past 45 and the cartridge blows (lesson learned 9/28)`,
    },
    {
      id: 'stark',
      title: 'STARK INTERNSHIP — CHECKLIST',
      date: '2016.09.29',
      body: `☐ Text Happy — sent (32 texts, 0 replies)
☐ Fix the suit (left armpit)
☐ Replace tracker battery
☐ Write the mission report — didn’t
☑ Quit band practice — focus on crime

"Focus on school." — H.H.
I’m doing school too. Both.`,
    },
    {
      id: 'homecoming',
      title: 'HOMECOMING — 10/08',
      date: '2016.10.07',
      body: `Going with Liz.
Where’s the tie → the one May lent me (clip-on)
Pickup at 7. Can’t be late. Seriously.

Do not go as Spider-Man.
Do not go as Spider-Man.
...probably.

Patrol 8th Ave on the way back. Thirty minutes.`,
    },
    {
      id: 'decathlon',
      title: 'DECATHLON — SAMPLE QUESTIONS',
      date: '2016.09.21',
      body: `Q. Who is the founder of quantum theory?
A. Max Planck.

Q. What is the powerhouse of the cell?
A. Mitochondria. I know this one.

Q. Liz’s right cheek lifts first when she smiles.
→ Not a question. Just writing it down.`,
    },
    {
      id: 'may',
      title: 'TO MAY',
      date: '2016.10.01',
      body: `What do I get her for her birthday.
A scarf? Coffee? A new plate? (broke one last week)

...Be home early. That’s the one she’d like most.
Ask her to get shawarma again.`,
    },
  ],
  '2024': [
    {
      id: 'suit',
      title: 'SUIT CHECK — MK IV',
      date: '2024.06.14',
      pinned: true,
      body: `☑ Web cartridges x6 (chest, both wrists, both ankles, 1 spare)
☑ Recalibrate HUD — view off by 3 degrees
☐ Replace glider web
☐ Nano suit charge (60%)
☑ Emergency kit — May packed it

ARC REACTOR?
— Mr. Stark’s. A small sun in his chest. Mine’s just a battery.
— A battery is enough. Seriously.

※ Not taking the suit to Europe. This time for real.`,
    },
    {
      id: 'web4',
      title: 'WEB FLUID — v4.2',
      date: '2024.06.11',
      body: `18% stronger than v3. Dries in 0.4s.

• Salicylic acid 14g
• Toluene 45ml
• Rubber cement 4 drops
• Distilled water 220ml

Failed batches:
#12 — too thin (rainy day)
#15 — too sticky (stuck to my shoe for 20 minutes)
#18 — the smell. School locker smelled. Binned.

Next: water-repellent coating test.`,
    },
    {
      id: 'mit',
      title: 'MIT ESSAY — draft 3',
      date: '2024.05.30',
      body: `"I grew up in Queens, in an apartment where the radiator makes a sound like a distant train..."

...no. I’m trying too hard to sound pretty.

What I actually want to say:
I chose to help people. Some days I didn’t finish my homework. Some days I was late to things I promised. I still don’t know if that choice was right.

...is that too honest. Is that a good thing.

MJ said "just write what you did." Most of what I did, nobody knows.`,
    },
    {
      id: 'maylist',
      title: "MAY'S LIST",
      date: '2024.06.08',
      body: `Milk
Eggs
Detergent
Birthday candles (the pack with 3)
— and Peter, whatever you do, your aunt is on your side.

Not my handwriting. A note May left on her phone.
Don’t delete it.`,
    },
    {
      id: 'mj',
      title: 'MJ',
      date: '2024.06.13',
      body: `Coffee: black. No sugar. (got it wrong once, paid for it all day)
Left cheek lifts first when she smiles.
Doesn’t pretend not to be scared in horror movies. She’s actually scared.
"Don’t text and swing." — she meant it.

...why am I writing this down.
So I don’t forget.`,
    },
  ],
  '2030': [
    {
      id: 'rent',
      title: 'RENT · JUNE',
      date: '2030.06.20',
      pinned: true,
      body: `Rent 1,850
Electric 92
Internet 60
Web supplies 140 (toluene went up)
Film, 2 rolls 36

Income:
Daily Bugle freelance — 900 (1,200 last month, lower rate per shot)
Police scanner repair — 0 (it broke)

Left: 212
Buy 12 packs of ramen.`,
    },
    {
      id: 'web9',
      title: 'WEB v9 — BUDGET CUT',
      date: '2030.06.18',
      body: `Aspirin instead of salicylic acid (lower purity, use double)
Lacquer thinner instead of toluene (smells awful, work on the roof)
Rubber cement as usual

78% of v4.2’s tensile strength. Short trips only.
Two lines between buildings. One line snapped (6/17, left shoulder).

Buy proper supplies next month. Seriously.`,
    },
    {
      id: 'remember',
      title: 'DON’T FORGET',
      date: '2030.06.25',
      body: `MJ — coffee black. Left cheek when she smiles.
NED — LEGO Death Star, still in the basement. Birthday 6/27.
MAY — August 10. She called it "our birthday." Shawarma.
HAPPY — "You did good, kid." The last compliment I heard.

I remember.
That’s enough.

...is it enough?`,
    },
    {
      id: 'shoot',
      title: 'SHOOT DEADLINE',
      date: '2030.06.24',
      body: `6/26 05:00 — Midtown fire scene (Daily Bugle)
35mm lens, f/2.8, ISO 1600
Two rolls of film. Digital backup.

Arrive 20 minutes before.
Tell the firefighters you’re "press" and they let you through. (Not press. Sorry.)

One usable shot out of six is a win.`,
    },
    {
      id: 'dewolff',
      title: 'DEWOLFF',
      date: '2030.06.22',
      body: `Radio frequency 155.475
12th Precinct. Regular contact 21:30 (sometimes 00:03)
Coffee black, two sugars. Ironic.

"Sleep is for people without a police scanner."
— said that, then slept four hours that night.

Kingpin movement: 44th, the docks, 12th.
Keep watching.`,
    },
  ],
}

/* -------------------------------------------------------------- CALENDAR */
export const CALENDARS = {
  '2016': {
    year: 2016,
    month: 10,
    monthLabel: 'October 2016',
    monthLabelKo: '2016년 10월',
    firstDow: 6, // 0=Sun … 6=Sat
    days: 31,
    today: 8,
    events: [
      { day: 1, time: '23:00', title: 'Web fluid batch #7', titleKo: '웹 플루이드 배치 #7', desc: 'Viscosity test. Open a window.', descKo: '점도 테스트. 창문 열기.' },
      { day: 3, time: '15:30', title: 'Decathlon practice', titleKo: '경시대회 연습', desc: 'Library, 2nd floor. Liz is waiting.', descKo: '도서관 2층. 리즈가 기다림.' },
      { day: 5, time: '18:00', title: 'School paper photo deadline', titleKo: '학교 신문 사진 마감', desc: 'Midtown TV — deliver to Betty.', descKo: '미드타운 TV — 베티에게 전달.' },
      { day: 7, time: '21:00', title: 'Homecoming eve — suit check', titleKo: '홈커밍 전야 — 슈트 점검', desc: 'Web cartridges, HUD, tie.', descKo: '웹 카트리지, HUD, 넥타이.' },
      { day: 8, time: '19:00', title: 'Homecoming dance', titleKo: '홈커밍 댄스', desc: 'With Liz. Pickup at 7. Don’t be late.', descKo: '리즈와 함께. 7시 픽업. 늦지 말 것.' },
      { day: 9, time: '18:00', title: 'Dinner with May (shawarma)', titleKo: 'May와 저녁 (랍)', desc: 'Family night. Put the phone down.', descKo: '가족의 밤. 폰 내려놓기.' },
      { day: 12, time: '16:00', title: 'Dumpster diving practice', titleKo: '덤프스터 다이빙 연습', desc: 'Rooftop. Thirty minutes.', descKo: '옥상. 30분만.' },
    ],
    timeslip: {
      to: '2024',
      dateLabel: '2024. 12. 25.',
      title: 'CHRISTMAS',
      titleKo: '크리스마스',
      sub: 'THE BLIP · FIVE YEARS GONE',
      subKo: '블립 · 5년의 공백',
      detail: 'Christmas. The first winter back after Thanos’s snap. Peter, Ned, MJ, May — and half the world.',
      detailKo: '크리스마스. 타노스의 핑거 스냅 이후 처음으로 돌아온 겨울. 피터, 네드, MJ, 메이 — 그리고 세상의 절반.',
    },
  },
  '2024': {
    year: 2024,
    month: 7,
    monthLabel: 'July 2024',
    monthLabelKo: '2024년 7월',
    firstDow: 1, // July 1 2024 = Monday
    days: 31,
    today: 3,
    events: [
      { day: 1, time: '16:00', title: 'Coffee with MJ', titleKo: 'MJ와 커피', desc: 'Peter Pan Donuts. Black, no sugar.', descKo: '피터 팬 도넛. 블랙, 설탕 없음.' },
      { day: 2, time: '06:30', title: 'Back from Europe', titleKo: '유럽에서 귀국', desc: 'London → JFK. Six-hour flight. Didn’t sleep.', descKo: '런던 → JFK. 6시간 비행. 잠 못 잠.' },
      { day: 2, time: '16:03', title: 'Daily Bugle live broadcast', titleKo: '데일리 뷰글 생중계', desc: 'Times Square billboard. Identity exposed.', descKo: '타임스퀘어 전광판. 정체 폭로.' },
      { day: 3, time: '16:30', title: 'Explain it to MJ', titleKo: 'MJ에게 설명하기', desc: 'What do I even say.', descKo: '뭐라고 말해야 하지.' },
      { day: 4, time: '19:00', title: 'Dinner with May & Happy', titleKo: 'May & Happy 저녁', desc: 'Happy says he’s cooking.', descKo: 'Happy가 요리한다고 함.' },
      { day: 9, time: '10:00', title: 'MIT dorm tour', titleKo: 'MIT 기숙사 투어', desc: 'With Ned. Three-hour train.', descKo: 'Ned랑. 기차 3시간.' },
      { day: 15, time: '00:00', title: 'Sanctum visit (planned)', titleKo: '성소 방문 (예정)', desc: '177A Bleecker Street. Doctor Strange.', descKo: '177A 블리커 스트리트. 닥터 스트레인지.' },
    ],
    timeslip: {
      to: '2030',
      dateLabel: '2024. 12. 25.',
      title: 'CHRISTMAS: ON MY OWN',
      titleKo: 'CHRISTMAS: 홀로서기',
      sub: 'FORGET SPELL · EVERYONE FORGETS ME',
      subKo: '망각 주문 · 모두가 나를 잊는다',
      detail: 'Doctor Strange’s forgetting spell. After the battle at the Statue of Liberty, the world erases Peter Parker. All that’s left is the suit and a name.',
      detailKo: '닥터 스트레인지의 망각 주문. 자유의 여신상 결전 이후, 세상은 피터 파커를 지운다. 남은 건 슈트와 이름뿐.',
    },
  },
  '2030': {
    year: 2030,
    month: 6,
    monthLabel: 'June 2030',
    monthLabelKo: '2030년 6월',
    firstDow: 6, // June 1 2030 = Saturday
    days: 30,
    today: 25,
    events: [
      { day: 20, time: '09:00', title: 'Rent autopay', titleKo: '월세 자동이체', desc: '1,850. Check the balance.', descKo: '1,850. 잔고 확인.' },
      { day: 23, time: '09:00', title: 'Buy flowers for Aunt May', titleKo: '메이 숙모 꽃 사다 주기', desc: 'Yearly · Memorial. White ones. She said carnations were for people who forgot.', descKo: '매년 · 기일. 흰 꽃으로. 카네이션은 잊은 사람이나 준다고 하셨으니까.', repeat: 'Yearly · Memorial', repeatKo: '매년 · 기일' },
      { day: 22, time: '12:00', title: 'Order web supplies', titleKo: '웹 원료 주문', desc: 'Aspirin, lacquer thinner. Roof work.', descKo: '아스피린, 라커 신나. 옥상 작업.' },
      { day: 24, time: '05:00', title: 'Daily Bugle shoot deadline', titleKo: '데일리 뷰글 촬영 마감', desc: 'Midtown fire scene. Two rolls.', descKo: '미드타운 화재 현장. 필름 2롤.' },
      { day: 25, time: '00:03', title: 'DeWolff radio check-in', titleKo: 'DeWolff 정기 무전', call: 'dewolff-2030', desc: '155.475 MHz. 12th Precinct.', descKo: '155.475 MHz. 12관할.' },
      { day: 27, time: '—', title: 'Ned’s birthday', titleKo: 'Ned 생일', desc: 'Don’t text him. You can’t.', descKo: '축하 문자는 보내지 않기. 보내면 안 됨.' },
      { day: 30, time: '21:00', title: 'Lens cleaning', titleKo: '렌즈 클리닝', desc: '35mm. Watch for fungus.', descKo: '35mm. 곰팡이 조심.' },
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
        id: 'avengers-split',
        source: 'DAILY BUGLE',
        date: '2016.09.26',
        headline: 'THREE MONTHS AFTER LEIPZIG: ONE AVENGER HAS A SPOKESMAN, THE OTHER HAS A WARRANT',
        dek: 'The Sokovia Accords have 117 signatures. Steve Rogers has an arrest warrant. Both sides still call themselves the Avengers.',
        accent: '#c8102e',
        body: [
          'By BETTY BRANT, Staff Reporter',
          'Three months after the Avengers split, the paperwork has arrived. The Sokovia Accords — the international framework placing every enhanced individual under civilian oversight — have now been ratified by 117 countries. The oversight panel meets for the fourth time next month. It still does not have a chair.',
          'The public remembers June 30: nine minutes on a tarmac in Leipzig, between the most famous team in the world and itself. No deaths were reported. Two dozen vehicles were destroyed. A terminal was evacuated in the middle of the afternoon, and a man in a red and gold suit was filmed flying into a wall.',
          'What followed is the part still being written in courtrooms. Steve Rogers, the man the world still calls Captain America, has not been seen since July, when he and four other prisoners escaped a holding facility at sea. There is a federal warrant for his arrest. Interpol has a notice out. No country has offered him amnesty. Two, according to officials who would not be named, have quietly let it be known that they would not arrest him if he landed.',
          'The other side of the split has a lobby, a legal team and a press officer. Tony Stark operates out of the Avengers Compound with a roster he will not describe. Col. James Rhodes, injured in the Leipzig incident, is walking again and has been cleared for light duty. The Vision has been photographed twice this month, both times hovering over nothing in particular.',
          'Asked how many Avengers are currently cleared for active duty, a Stark Industries spokesman said, “Enough.”',
          'Secretary of State Thaddeus Ross, who presented the Accords to the team in June, declined an interview. In testimony before the panel this spring he described the document as “not a punishment. A signature.” Critics of the Accords have a different sentence: they point out that the countries now demanding a signature are the same countries that spent a decade asking the Avengers to arrive faster.',
          'Mr. Stark’s most public act since Leipzig has not been a rescue. On Saturday he called the press to the compound for a “major Avengers announcement” and announced his engagement to Pepper Potts. Reporters who asked about the status of the team were told there was no announcement to make.',
          'The panel meets again in November. Until then the Avengers exist on paper, and the paper is very specific about which side of it a person is on. Mr. Rogers has a warrant. Mr. Stark has a spokesman. The rest of us have a phone number that nobody has answered since June.',
        ],
      },
      {
        id: 'tony-pepper-marriage',
        source: 'DAILY BUGLE',
        date: '2016.09.24',
        headline: 'STARK CALLS PRESS FOR “MAJOR AVENGERS ANNOUNCEMENT,” ANNOUNCES ENGAGEMENT INSTEAD',
        dek: '“Is that the announcement?” one reporter asked. Mr. Stark said yes. Nobody in the room believed him.',
        accent: '#c8102e',
        thumb: 'assets/safari/tony-pepper-engagement.jpg',
        caption: 'Avengers Compound, upstate New York · Saturday, 10:41 a.m. Photo: Daily Bugle pool',
        captionKo: '어벤져스 컴파운드(북부 뉴욕) · 토요일 오전 10:41. 사진: 데일리 뷰글 공동취재단',
        body: [
          'By ROBBIE ROBERTSON, Managing Editor',
          'Tony Stark summoned the press corps to the Avengers Compound on Saturday morning for what his office billed as a “major Avengers announcement.” Every network sent a crew. Two of them sent a second crew.',
          'What they got, at 10:41 a.m., was a proposal. Mr. Stark walked out twenty minutes late with Pepper Potts, asked his head of security for “the thing,” and watched Happy Hogan fish a small black box out of his jacket pocket, fumble it, and nearly drop it on the stage.',
          '“Happy has been carrying this around since 2008,” Mr. Stark told the room. “I kept forgetting.”',
          'Reporters had spent the previous hour comparing notes on likely rosters. The working theory — encouraged by the photographs that ran in this paper on Tuesday, showing Iron Man flying over Queens beside the masked vigilante known as Spider-Man — was that a new Avenger was about to be named. The press passes for the event read “NEW MEMBER BRIEFING” on the back.',
          'No new member was named. Asked three times whether the Spider-Man announcement had been postponed, Mr. Stark said, “There is no Spider-Man announcement,” and then added, “That’s not my call anymore.”',
          'Ms. Potts, chief executive of Stark Industries, appeared to learn the shape of the event on her way to the podium. “I would like to note that we had not discussed this,” she told the room. Then she smiled, and stayed.',
          'An Avengers staffer, speaking on condition of anonymity, said the room “had been booked for something else” and that the remarks at the podium were “rewritten this morning.”',
          'Happy Hogan declined to comment. He was later seen in the parking lot holding the empty ring box and looking, by several accounts, relieved.',
          'Stark Industries would not confirm a date. A spokesman said only that “any further Avengers personnel news will be communicated when it is news.”',
        ],
      },
      {
        id: 'ironman-patrol',
        source: 'DAILY BUGLE',
        date: '2016.09.20',
        headline: 'IRON MAN & SPIDER-MAN SPOTTED PATROLLING QUEENS TOGETHER',
        dek: '“A blur of red and gold over Forest Hills. Is the Avengers’ newest recruit already on the payroll?”',
        accent: '#c8102e',
        thumb: 'assets/safari/ironman-spidey-patrol.jpg',
        body: [
          'By EDDIE BROCK, Staff Reporter',
          'A reader-submitted photo appears to show Iron Man flying low over Queens with the masked vigilante known as Spider-Man keeping pace along the wall of a building. The image is shaky, grainy, and was taken from a fire escape at 6:12 p.m. on Monday.',
          '“They were just… moving together. Like it was normal,” said the tipster, who asked not to be named. “Iron Man waved at me. At least I think it was him.”',
          'Stark Industries declined to comment. A source close to the company would only say that “Mr. Stark has been taking a personal interest in local outreach lately.”',
          'If the two really are working together, it raises an obvious question: is Spider-Man being considered for the Avengers — or is this another audition that ends badly?',
          'The Daily Bugle will keep asking. Somebody in this city has to.',
        ],
      },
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
          'By KEN ELLIS, Staff Reporter',
          'We told you. WE TOLD YOU. For years this paper has been saying that the masked menace was hiding something, and today, from beyond the grave, a hero named Mysterio has handed us the truth on a silver platter.',
          'The man behind the mask is Peter Parker. A teenager. From Queens.',
          'We have obtained footage of the incident in London, where Mysterio — a hero who gave his life fighting the elementals — was struck down by Spider-Man himself.',
          'Is this the face of a hero? Or the face of a kid who got lucky with a science experiment? You decide. The Bugle has already decided. Menace.',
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
          'By SALLY FLOYD, Staff Reporter',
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
          'By MIT NEWS STAFF',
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
          'By CHRISTINE EVERHART, Contributing Writer',
          'Five years after the Blip, New York is still counting. The returned found their apartments rented, their jobs filled, their siblings older than them.',
          '“I missed my daughter’s whole childhood,” one Queens resident said. “She missed my whole death. We’re even, I guess.”',
          'The city has a word for the returned now: “blipped.” It is not a kind word, but it is a shared one.',
        ],
      },
      {
        id: 'tony-memorial-2024',
        source: 'DAILY BUGLE',
        date: '2024.06.21',
        headline: 'EIGHT MONTHS LATER, NEW YORK IS STILL SAYING THANK YOU',
        dek: '“We miss you, Tony.” On walls and sidewalks across the city, people keep answering a man who is not here to hear it.',
        accent: '#b8860b',
        body: [
          'By JACK McGEE, Staff Reporter',
          'Eight months after the battle, the wall at 42nd Street and 8th Avenue is still covered in flowers. They are not the expensive kind. Mostly they are the ten-dollar bunches from the deli on the corner, wrapped in plastic, and when it rains somebody puts a trash bag over them and takes it off again in the morning.',
          'There is a mural here, painted by people who never met him: a red and gold figure with one hand raised. Under it, in chalk, in marker, in handwriting that changes every week, someone has written WE MISS YOU, TONY. Beside it, smaller, in a child’s letters: PROOF THAT TONY STARK HAS A HEART.',
          'Tony Stark put the armor on for the last time eight months ago and did not come back. He was not the only one who fought that day, but he was the one who decided that half the world was worth more than he was, and then made it true. “My son came back in October,” said Rosa Delgado, who runs the bodega on the corner. “He is twenty-three now. He was eighteen when he left. I don’t care about the why anymore. I care that he is upstairs, asleep.”',
          'The city he saved does not look saved. The trains are late, the rent is impossible, and people are still arguing about baseball and what to have for dinner. That is the point. None of it is extraordinary, and all of it is still here — the ordinary Tuesday he paid for and never got to spend.',
          'The notes are what makes people stop. They are taped to the wall in sandwich bags so the rain will not take them. “Thank you for my mom.” “I was gone five years and my dog remembered me. Thank you.” One, in handwriting that looks like it took a while, says: “You didn’t know me. That’s the whole point.”',
          'At dusk the candles come back out. A boy asks his mother who the man in the painting is. “The one who brought us back,” she says. He thinks about it for a while, then sets down the flower he was carrying, and they walk home. Eight months on, the candles are still burning in the world he kept.',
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
    history: ['dailybugle.net', 'thegratefulned42.com', 'broadcastify.com', 'archiveofourown.org'],
    articles: [
      {
        id: 'spidey-critical',
        source: 'NY1 BREAKING NEWS',
        date: '2030.06.28',
        headline: 'SPIDER-MAN IN CRITICAL CONDITION',
        dek: 'For forty minutes a federal lockdown turned a mile of the city silent. Then Spider-Man came out of it on a stretcher. New York is holding its breath.',
        accent: '#12559b',
        thumb: 'assets/safari/spidey-critical.jpg',
        caption: 'Candles outside Metro-General Hospital early Friday. Photo: NY1',
        captionKo: '금요일 새벽, 메트로제너럴 병원 앞의 촛불. 사진: NY1',
        commentCount: 42819,
        body: [
          'By MAYA MORALES, NY1 Breaking News',
          'Spider-Man is in critical condition at Metro-General Hospital with catastrophic injuries to his back and massive blood loss, according to three officials briefed on his treatment.',
          'The first sign that something was wrong came at 9:38 p.m. Phones across a mile-wide section of Lower Manhattan buzzed with an emergency alert ordering residents indoors, away from windows and off the street. Within minutes every road around the Department of Damage Control’s New York headquarters was closed by federal vehicles. Officers in black tactical gear would not say what they were responding to. “Clear the block,” one of them said. “That is all I can tell you.”',
          'For the next forty minutes, the streets inside that perimeter simply stopped. People who watched from windows describe the same thing, again and again: men and women standing still in the middle of the road, motionless, some of them holding phones that were still ringing. “Nobody was running. Nobody was shouting. They were just standing there,” said a deli worker two blocks away, who asked that her name not be used. “I thought it was a drill until I saw the ambulances.”',
          'At 10:12 p.m. an ambulance left the closed zone with a police escort and reached Metro-General nine minutes later. The crew in the front did not know who was in the back until the doors opened. What the paramedics found, a person with knowledge of the transport said, was a patient who had lost a dangerous amount of blood and could not stand.',
          'The mask stayed on. Hospital officials would say only that they are “respecting the privacy of a patient and a family,” and that no one had tried to identify him.',
          'A federal official, speaking on condition of anonymity because the incident is still under review, confirmed that Damage Control personnel were inside the perimeter and said the agency would not comment further. The NYPD referred every question about the night to the federal government. The mayor’s office did not issue a statement. A person close to the Avengers said only, “No comment.”',
          'A trauma surgeon not involved in his care, who also asked not to be named, said the injuries described to him — severe damage to the back and spine, consistent with a high-energy impact at close range, and blood loss of a kind more often seen in soldiers — were “the kind of thing you see once in a career, and then hope never to see again.” That the patient had reached an operating room at all, he added, was “not nothing.”',
          'A trauma team worked on him for more than five hours. At 3:10 a.m., a hospital spokesperson said: “He is alive. That is all we are saying tonight.”',
          'By midnight a crowd had gathered outside. Nobody organized it. People came with candles, with chalk, with nothing at all. A bodega across the street ran out of candles and started giving away what it had.',
          '“Somebody he carried out of a building is in my ward right now,” a nurse said. She would not give her name. “Tonight we should be doing something, and this is the only thing we can do.”',
          'What happened inside that perimeter is not public. Witnesses were interviewed by federal agents and asked not to describe what they saw; reporters were kept four blocks back. On Friday morning the alert was lifted, the barricades were taken away, and the block looked like a block again. Nobody on it would talk.',
          'Nobody in this city knows his name. That has been true for fourteen years. He has never given a face, a name, or a reason, and New York has learned to accept the trade: he arrives, he carries people out, and he is gone before anyone can thank him.',
          'Surgeons were still with him at dawn. Outside, the candles were still burning. A hero who has fought this city’s crimes alone is being fought for tonight by the best doctors New York has. And a city he has saved more times than anyone can count is standing still, waiting to hear that he woke up.',
        ],
      },
      {
        id: 'spidey-manfredi',
        source: 'NY1 QUEENS',
        date: '2030.06.19',
        headline: 'SPIDER-MAN BUSTS CRIME RING — ELEVEN MANFREDI CREW MEMBERS FOUND WEBBED TO A RAILING',
        dek: 'The Manfredi crew ran stolen goods through Brooklyn and Queens for thirty years. It took one man one night.',
        accent: '#12559b',
        thumb: 'assets/safari/spidey-manfredi-bust.jpg',
        caption: 'NY1 Queens, Wednesday morning. Photo: NY1',
        captionKo: '수요일 아침, NY1 퀸즈. 사진: NY1',
        body: [
          'By NORA REYES, NY1 Queens',
          'Eleven members of the Manfredi crew were arrested before sunrise on Wednesday after officers responding to an anonymous call found them hanging from a railing at the edge of a lot in Maspeth, tied at the wrists and ankles and, according to two officers at the scene, “very quiet.”',
          'The call came in at 4:12 a.m. Nobody on the recording gave a name. The 62nd Precinct says the first unit arrived nine minutes later and found the men already waiting, along with four duffel bags of stolen electronics, a cutting torch, and two handguns.',
          'It has been that kind of spring in Queens and Brooklyn. On June 4, a ring running stolen goods out of a Corona garage was found sitting on the curb on 108th Street. On May 22, three men accused of slashing tires on Roosevelt Avenue for a protection payment spent the night webbed to a lamppost outside the shop of the man they had been threatening. On May 9, a cigarette and weapons smuggling operation near a warehouse in Red Hook was handed over in the same way, with the inventory stacked neatly beside it.',
          'The precinct will not say how many of its recent arrests came from that phone number. A captain who has worked the 62nd for nineteen years put it more simply. “We do not get a name. We get a location and a time and the work is already done. Do you understand how strange that is?” He asked that his name not be used because the department does not comment on the masked figure.',
          'The Manfredi crew is not small. It has moved stolen goods through three boroughs since the 1990s, and two of the men arrested Wednesday were out on bail for charges filed in April. Neighbours on the block said they had stopped calling the police about the lot years ago.',
          '“Somebody came by our store at four in the morning and asked if we were all right,” said Alba Cruz, who has run a bakery on the block for twenty-six years. “I did not see a face. I saw a shadow and a voice.”',
          'By six the webs had dissolved. The bags were tagged and photographed; the men were driven to central booking. A cleaning crew washed the railing before the morning rush, and by eight the block looked like a block again.',
          'Nobody knows where he goes when it is over. He does not give interviews, he does not take pictures, and the only paperwork he leaves behind is whatever the department writes for him.',
          'It was his fourth night of this in eleven days, by the count of the officers who keep one. Nobody at the precinct expects it will be his last.',
        ],
      },
      {
        id: 'ao3-mysterios',
        source: 'ARCHIVE OF OUR OWN',
        date: '2030.06.27',
        headline: '“Spider-Man and the Ten Mysterios” — Archive of Our Own (AO3)',
        dek: 'Spider-Man/Quentin Beck · M/M · RPF · 10/10 chapters · 48,211 words · 9,402 kudos. “London Bridge, ten drones, one very bad idea.”',
        accent: '#8a1c2c',
        ao3: true,
        dislikedByPeter: true,
        meta: 'by mysterio_enthusiast_2016 · Mature · Creator Chose Not To Use Archive Warnings · 10/10 chapters · 48,211 words · 214 comments · 9,402 kudos · 61,208 hits · 1,301 bookmarks',
        tags: ['RPF', 'Marvel Cinematic Universe', 'Spider-Man/Quentin Beck', 'Spider-Man/Mysterio(s)', 'Enemies to Lovers', 'Slow Burn', 'Ten Mysterios (yes, all ten)', 'Post-London (2016)', 'Drone Choreography', 'Hurt/Comfort', 'Spidey Needs a Hug', 'POV Mysterio', 'No Beta We Die Like [REDACTED]'],
        body: [
          'Summary: London Bridge. Ten drones come on at once, and every one of them says his name. Spider-Man knows he should swing the other way. He does not.',
          'Chapter 1 — Ten of Them',
          'The first Mysterio finds him on the bridge at 2 a.m., cape still smoking, illusions folded up like umbrellas. “You came back,” he says. “You always come back.”',
          'Spider-Man is very aware that there are nine more of them, and that at least three are hiding behind a bus.',
          '“I am not here for you,” Spider-Man says. The drone nearest his ear plays a violin. Somewhere behind the fog, a tenth Mysterio laughs, and it is a very familiar laugh.',
          'Author’s note: okay so. this started as a joke. it is 48,000 words now. i have a spreadsheet of the ten mysterios and their individual love languages. i am not well. please be kind in the comments.',
          'Chapter end note: kudos are free. therapy is not. see you next friday.',
        ],
      },
      {
        id: 'fire',
        source: 'DAILY BUGLE',
        date: '2030.06.26',
        headline: 'SPIDER-MAN PULLS 12 FROM MIDTOWN FIRE — “He was gone before we could thank him”',
        dek: 'A masked man with no name. Again.',
        accent: '#c8102e',
        body: [
          'By PHIL URICH, Staff Reporter',
          'A six-story building on West 44th caught fire just after midnight. Twelve residents were carried out. The man who carried them did not stay for pictures.',
          '“He kept saying ‘go, go, go’ and then he was on the roof,” said firefighter Angela Ruiz. “I’ve been doing this nineteen years. I’ve never seen anyone move like that.”',
          'No one has confirmed the identity of the vigilante. No one has confirmed that he exists at all. The Bugle has been asking the same question for fifteen years: who is Spider-Man?',
          'We still do not know. Whoever he is, he was gone before the cameras arrived.',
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
          'By KAREN PAGE, Staff Reporter',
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
    { id: 'v1', kind: 'video', src: 'assets/gallery2016/homecoming-edit.mp4', poster: 'assets/gallery2016/homecoming-edit-poster.jpg', duration: 74, title: 'Homecoming (fan edit)', titleKo: '홈커밍 (팬 에딧)', caption: 'A fan edit of my year. Ned sent it eleven times. The music is too loud and I have watched it more than that.', captionKo: '내 한 해를 담은 팬 에딧. 네드가 열한 번 보냈다. 음악이 너무 크다. 나는 그보다 더 많이 봤다.', date: '2016.10.14' },
    { id: 'p10', kind: 'photo', src: 'assets/gallery2016/01-morita-peter.jpg', title: 'Principal Morita', titleKo: '모리타 교장 선생님', caption: 'He still thinks I am late for something. I was.', captionKo: '아직도 내가 뭔가에 늦은 줄 아신다. 실제로 늦긴 했다.', date: '2016.09.06' },
    { id: 'p11', kind: 'photo', src: 'assets/gallery2016/02-stark-aviation.jpg', title: 'Aviation Division', titleKo: '항공 부문', caption: 'The sign I walked past every day that summer. Nobody ever asked who I was.', captionKo: '그 여름 매일 지나던 간판. 아무도 내가 누군지 묻지 않았다.', date: '2016.08.25' },
    { id: 'p12', kind: 'photo', src: 'assets/gallery2016/03-homemade-gloves.jpg', title: 'Prototype #1', titleKo: '프로토타입 #1', caption: 'Gloves, wires, and a prayer. The web fluid came later.', captionKo: '장갑, 전선, 그리고 기도. 웹 유체는 나중에.', date: '2016.08.20' },
    { id: 'p13', kind: 'photo', src: 'assets/gallery2016/04-queens-skyline.jpg', title: 'Queens, looking west', titleKo: '퀸즈, 서쪽', caption: 'Avengers Tower on the skyline. From up here it looks close enough to touch.', captionKo: '스카이라인 위의 어벤져스 타워. 여기서 보면 손 닿을 듯 가깝다.', date: '2016.09.20' },
    { id: 'p14', kind: 'photo', src: 'assets/gallery2016/05-hoodie-emblem.jpg', title: 'The spider', titleKo: '거미', caption: 'Drew it on with a Sharpie at 2 AM. May thought it was a band logo.', captionKo: '새벽 2시에 매직으로 그렸다. 메이는 밴드 로고인 줄 알았다.', date: '2016.08.21' },
    { id: 'p15', kind: 'photo', src: 'assets/gallery2016/06-peter-hood.jpg', title: 'Hood up', titleKo: '후드', caption: 'Ned took this. Said I looked mysterious. I look like I need sleep.', captionKo: '네드가 찍었다. 신비롭다고 했다. 난 그냥 잠이 필요한 얼굴인데.', date: '2016.09.06' },
    { id: 'p16', kind: 'photo', src: 'assets/gallery2016/07-dc-pool.jpg', title: 'D.C., 11 PM', titleKo: 'D.C., 밤 11시', caption: 'The hotel pool after curfew. We got in trouble. Worth it.', captionKo: '통금 이후 호텔 수영장. 혼났다. 그럴 만했다.', date: '2016.09.16' },
    { id: 'p17', kind: 'photo', src: 'assets/gallery2016/08-homecoming-ned-mj.jpg', title: 'Homecoming', titleKo: '홈커밍', caption: 'Ned and MJ. He wore the hat. She wore the dress. I was late.', captionKo: '네드와 MJ. 걔는 모자를, 걔는 드레스를. 난 늦었다.', date: '2016.09.23' },
    { id: 'p18', kind: 'photo', src: 'assets/gallery2016/09-suit-chair.jpg', title: 'Suit check', titleKo: '슈트 체크', caption: 'Left it on the chair. May almost found it. Almost.', captionKo: '의자에 두고 왔다. 메이가 하마터면 찾을 뻔했다. 하마터면.', date: '2016.09.23' },
    { id: 'p19', kind: 'photo', src: 'assets/gallery2016/10-decathlon-bus.jpg', title: 'Nationals', titleKo: '전국대회', caption: 'Yellow blazers, school bus, 4 AM. I would do it again, even the bus.', captionKo: '노란 블레이저, 스쿨버스, 새벽 4시. 버스까지 다시 탈 수 있다.', date: '2016.09.15' },
    { id: 'p20', kind: 'photo', src: 'assets/gallery2016/11-lockers.jpg', title: 'Before everything', titleKo: '모든 게 시작되기 전', caption: 'Ned, MJ, and me at our lockers. Nobody knew anything yet.', captionKo: '사물함 앞의 네드, MJ, 그리고 나. 아무도 아무것도 몰랐다.', date: '2016.09.01' },
    { id: 'p1', kind: 'mask', title: 'First suit', titleKo: '첫 슈트', caption: 'A selfie taken after May fell asleep. Forgot to turn off the flash.', captionKo: '메이가 잠들고 나서 찍은 셀카. 플래시 끄는 걸 깜빡했다.', date: '2016.09.12' },
    { id: 'p2', kind: 'city', title: 'Queens, 6 PM', titleKo: '퀸즈, 6시', caption: 'From the roof. Didn’t do my homework to be up here.', captionKo: '옥상에서. 숙제 안 하고 올라옴.', date: '2016.09.20' },
    { id: 'p3', kind: 'friends', title: 'Ned & Peter', titleKo: 'Ned & Peter', caption: 'In front of the LEGO Death Star. Ned said close your eyes. I didn’t.', captionKo: '레고 데스스타 앞에서. 네드가 눈 감으라고 했는데 안 감았다.', date: '2016.09.24' },
    { id: 'p4', kind: 'lego', title: 'Death Star', titleKo: '데스스타', caption: '3,000 pieces. Eight months. Almost done.', captionKo: '3,000피스. 8개월. 거의 다 됐다.', date: '2016.09.24' },
    { id: 'p5', kind: 'may', title: 'May', titleKo: 'May', caption: 'Laughing over shawarma. This one doesn’t get deleted.', captionKo: '랍 먹다가 웃는 얼굴. 이건 지우면 안 됨.', date: '2016.09.18' },
    { id: 'p6', kind: 'sunset', title: 'LaGuardia', titleKo: '라과디아', caption: 'Planes landing. Weirdly calming.', captionKo: '비행기 착륙. 이상하게 마음이 놓였다.', date: '2016.08.28' },
    { id: 'p7', kind: 'web', title: 'Test #7', titleKo: '실험 #7', caption: 'Web stuck to the ceiling. Still holding three hours later.', captionKo: '천장에 붙여둔 웹. 3시간 뒤에도 멀쩡했다.', date: '2016.10.03' },
    { id: 'p8', kind: 'letter', title: 'Internship', titleKo: '인턴십', caption: 'Stark Industries intern badge. Why did this photo come out so well.', captionKo: '스타크 인더스트리 인턴증. 사진은 왜 이렇게 잘 나왔지.', date: '2016.08.25' },
    { id: 'p9', kind: 'homecoming', title: 'October 8', titleKo: '10월 8일', caption: 'The tie. Clip-on. Don’t get caught.', captionKo: '넥타이. 클립온. 들키면 안 됨.', date: '2016.10.08' },
  ],
  '2024': [
    { id: 'q10', kind: 'photo', src: 'assets/gallery2024/01-grand-central-flash.jpg', title: 'Grand Central', titleKo: '그랜드 센트럴', caption: 'Flash went live the second we got to the station. Twelve thousand viewers before we found the platform.', captionKo: '역에 도착하자마자 플래시가 라이브를 켰다. 플랫폼 찾기도 전에 시청자 1만 2천.', date: '2024.06.24' },
    { id: 'q11', kind: 'photo', src: 'assets/gallery2024/02-first-class-flash.jpg', title: 'First class', titleKo: '일등석', caption: 'Flash upgraded. He has not stopped mentioning it. We are in coach.', captionKo: '플래시가 좌석을 올렸다. 그 얘기를 안 멈춘다. 우린 이코노미.', date: '2024.06.24' },
    { id: 'q12', kind: 'photo', src: 'assets/gallery2024/03-venice-piazza.jpg', title: 'Venezia', titleKo: '베네치아', caption: 'Piazza San Marco. Half the team in frame, the other half taking the photo.', captionKo: '산 마르코 광장. 절반은 사진에, 절반은 사진을 찍느라 빠졌다.', date: '2024.06.25' },
    { id: 'q13', kind: 'photo', src: 'assets/gallery2024/04-venice-peter-mj.jpg', title: 'MJ & me, Venice', titleKo: 'MJ와 나, 베네치아', caption: 'She made me take it twice. Said the first one looked like I was planning an escape.', captionKo: '사진을 두 번 찍으라고 했다. 처음 건 내가 도망갈 계획 세우는 얼굴이래.', date: '2024.06.26' },
    { id: 'q14', kind: 'photo', src: 'assets/gallery2024/05-venice-pigeons.jpg', title: 'Pigeons', titleKo: '비둘기', caption: 'She stood still for a full minute. I have never seen her stand still that long.', captionKo: '1분 동안 가만히 서 있었다. 걔가 그렇게 오래 서 있는 건 처음 봤다.', date: '2024.06.26' },
    { id: 'q15', kind: 'photo', src: 'assets/gallery2024/06-hotel-101.jpg', title: 'Room 101', titleKo: '101호', caption: 'Ned and Betty outside our room. He had been rehearsing that joke since the airport.', captionKo: '우리 방 앞의 네드와 베티. 그 농담을 공항에서부터 연습했다.', date: '2024.06.25' },
    { id: 'q16', kind: 'photo', src: 'assets/gallery2024/07-prague-festival.jpg', title: 'Praha', titleKo: '프라하', caption: 'The festival lights came on all at once. Ned said it was aliens. It was not.', captionKo: '축제 조명이 한꺼번에 켜졌다. 네드는 외계인이라고 했다. 아니었다.', date: '2024.06.28' },
    { id: 'q17', kind: 'photo', src: 'assets/gallery2024/08-two-faced.jpg', title: 'TWO FACED', titleKo: '두 얼굴', caption: 'A magazine with my face on it. The article was worse than the cover.', captionKo: '내 얼굴이 표지인 잡지. 기사는 표지보다 더 심했다.', date: '2024.07.05' },
    { id: 'q18', kind: 'photo', src: 'assets/gallery2024/09-irish-voice.jpg', title: 'Front page', titleKo: '1면', caption: 'Irish Voice put me above the fold. May framed it. I do not know why.', captionKo: '아이리시 보이스가 1면에 날 올렸다. 메이가 액자에 넣었다. 왜인지는 모르겠다.', date: '2024.07.06' },
    { id: 'q19', kind: 'photo', src: 'assets/gallery2024/10-murderer-sticker.jpg', title: 'MURDERER', titleKo: '살인자', caption: 'Someone stuck this to a wall two blocks from my apartment.', captionKo: '누군가 우리 집 두 블록 떨어진 벽에 이걸 붙였다.', date: '2024.07.06' },
    { id: 'q20', kind: 'photo', src: 'assets/gallery2024/11-no-sticker.jpg', title: 'NO', titleKo: 'NO', caption: 'Just the logo and one word. That was the whole message.', captionKo: '로고와 단어 하나. 그게 전부였다.', date: '2024.07.07' },
    { id: 'q21', kind: 'photo', src: 'assets/gallery2024/12-lock-him-up.jpg', title: 'Lock him up', titleKo: 'Lock him up', caption: 'Spray paint over a Spider-Man sticker. Same wall as the other one.', captionKo: '스파이더맨 스티커 위에 스프레이로 쓴 글씨. 다른 스티커와 같은 벽이다.', date: '2024.07.07' },
    { id: 'q22', kind: 'photo', src: 'assets/gallery2024/13-peter-pan-donuts.jpg', title: 'Peter Pan Donuts', titleKo: '피터 팬 도넛', caption: 'MJ’s shift. She gave me the broken one and called it a discount.', captionKo: 'MJ 근무 시간. 깨진 도넛을 주면서 할인이라 했다.', date: '2024.07.10' },
    { id: 'q23', kind: 'photo', src: 'assets/gallery2024/14-midtown-tribute.jpg', title: 'Midtown display', titleKo: '미드타운 전시관', caption: 'My suit in the trophy case. “Where we shape heroes.” They did not ask me first.', captionKo: '유리장 안의 내 슈트. “우리가 영웅을 만드는 곳.” 나한테 먼저 묻지 않았다.', date: '2024.07.12' },
    { id: 'q24', kind: 'photo', src: 'assets/gallery2024/15-sanctum-mj-beanie.jpg', title: 'Basement', titleKo: '지하실', caption: 'MJ figured out the Sanctum in one afternoon. It took me three visits.', captionKo: 'MJ는 생텀을 하루 만에 알아냈다. 나는 세 번 걸렸다.', date: '2024.10.12' },
    { id: 'q25', kind: 'photo', src: 'assets/gallery2024/16-sanctum-mj-beard.jpg', title: 'Beard template', titleKo: '수염 템플릿', caption: 'She found a disguise kit. Held it up to my face. Did not laugh. That was worse.', captionKo: '변장 세트를 찾아서 내 얼굴에 대봤다. 안 웃었다. 그게 더 무서웠다.', date: '2024.10.12' },
    { id: 'q26', kind: 'photo', src: 'assets/gallery2024/17-sanctum-mj-phone.jpg', title: 'Signal', titleKo: '신호', caption: 'No bars in the basement. She kept checking anyway.', captionKo: '지하실엔 안테나가 없다. 그래도 계속 확인했다.', date: '2024.10.13' },
    { id: 'q27', kind: 'photo', src: 'assets/gallery2024/18-sanctum-mj-laugh.jpg', title: 'Laugh', titleKo: '웃음', caption: 'I do not get to hear that often anymore. Putting it here so I do not forget it.', captionKo: '요즘 그 웃음은 자주 못 듣는다. 잊지 않으려고 여기에 둔다.', date: '2024.10.13' },
    { id: 'q28', kind: 'photo', src: 'assets/gallery2024/19-sanctum-ned-liz.jpg', title: 'Ned & Liz', titleKo: '네드와 리즈', caption: 'They came down to the basement and stayed all day. Nobody asked them to.', captionKo: '지하실까지 내려와서 하루 종일 있었다. 아무도 부탁하지 않았다.', date: '2024.10.14' },
    { id: 'q1', kind: 'friends', title: 'MJ & Ned', titleKo: 'MJ & Ned', caption: 'On the way to the airport. Ned wore three hats.', captionKo: '공항 가는 길. 네드가 모자를 세 개 썼다.', date: '2024.06.17' },
    { id: 'q2', kind: 'letter', title: 'MIT', titleKo: 'MIT', caption: 'Didn’t open the envelope. Not yet.', captionKo: '봉투를 뜯지 않았다. 아직.', date: '2024.06.21' },
    { id: 'q3', kind: 'coffee', title: 'Peter Pan', titleKo: 'Peter Pan', caption: 'Black, no sugar. MJ gets extra cream.', captionKo: '블랙, 설탕 없음. MJ는 크림 많이.', date: '2024.07.01' },
    { id: 'q4', kind: 'city', title: 'Midtown', titleKo: 'Midtown', caption: 'In front of the billboard. Everything changed five minutes after this.', captionKo: '전광판 앞. 이 사진을 찍은 5분 뒤에 모든 게 바뀌었다.', date: '2024.07.02' },
    { id: 'q5', kind: 'mask', title: 'MK IV', titleKo: 'MK IV', caption: 'Suit check. Left armpit still not fixed.', captionKo: '수트 체크. 왼쪽 겨드랑이 아직 안 고침.', date: '2024.06.14' },
    { id: 'q6', kind: 'may', title: 'May', titleKo: 'May', caption: 'Dinner. Happy took the picture. His hands must have been shaking.', captionKo: '저녁. Happy가 사진을 찍어줬다. 손이 떨렸나 보다.', date: '2024.06.06' },
    { id: 'q7', kind: 'europe', title: 'Praha', titleKo: 'Praha', caption: 'Europe. The blue was different.', captionKo: '유럽. 하늘색이 달랐다.', date: '2024.06.27' },
    { id: 'q8', kind: 'web', title: 'v4.2', titleKo: 'v4.2', caption: 'Tensile test. 18% better. (Three failures.)', captionKo: '인장 테스트. 18% 향상. (실패 3번)', date: '2024.06.11' },
    { id: 'q9', kind: 'sunset', title: 'Queens', titleKo: 'Queens', caption: 'Home. The color it was when I came back.', captionKo: '집. 돌아왔을 때의 색.', date: '2024.06.24' },
  ],
  '2030': [
    { id: 'r1', kind: 'neon', title: 'Hell’s Kitchen', titleKo: 'Hell’s Kitchen', caption: '2 AM. Every sign is on.', captionKo: '새벽 2시. 간판이 다 켜져 있다.', date: '2030.06.23' },
    { id: 'r2', kind: 'mask', title: 'MK VII', titleKo: 'MK VII', caption: 'Built it myself. There’s no Tony Stark now.', captionKo: '직접 만들었다. 이제 토니 스타크는 없다.', date: '2030.05.30' },
    { id: 'r3', kind: 'rooftop', title: '44th Street', titleKo: '44번가', caption: 'The building that burned. Twelve people. The cameras were late.', captionKo: '불 난 건물. 12명. 카메라는 늦게 도착했다.', date: '2030.06.26' },
    { id: 'r4', kind: 'coffee', title: 'Coffee', titleKo: '커피', caption: 'Black. No sugar. Not writing down whose.', captionKo: '블랙. 설탕 없음. 누구 생각인지는 안 적는다.', date: '2030.06.10' },
    { id: 'r5', kind: 'may', title: 'From the album', titleKo: '사진첩에서', caption: 'This is the only one left. I remember her face. Sometimes the voice won’t come.', captionKo: '이 사진만 남았다. 얼굴은 기억나는데 목소리가 가끔 안 난다.', date: '2016.09.18' },
    { id: 'r6', kind: 'web', title: 'v9', titleKo: 'v9', caption: 'Budget batch. 78%. Snapped once between buildings.', captionKo: '예산판. 78%. 건물 사이 한 번은 끊어졌다.', date: '2030.06.18' },
    { id: 'r7', kind: 'sunset', title: 'Queens', titleKo: '퀸즈', caption: 'I’d like to go once more. Just to the front door.', captionKo: '한 번만 더 가보고 싶다. 문 앞까지만.', date: '2030.06.02' },
    { id: 'r8', kind: 'lego', title: 'Basement', titleKo: '지하실', caption: 'Ned’s place. Saw it through the window. Still there.', captionKo: '네드네 집. 창문으로 봤다. 아직 거기 있다.', date: '2030.06.28' },
    { id: 'r9', kind: 'letter', title: 'Rent', titleKo: '월세', caption: 'Cash. No name. This is my name.', captionKo: '현금. 이름 없이. 이게 내 이름이다.', date: '2030.06.20' },
  ],
}

/* ------------------------------------------------------------------ MAPS */
export const MAPS = {
  '2016': {
    style: 'paper',
    pins: [
      { id: 'home', x: 31, y: 62, label: 'Forest Hills', sub: 'Apartment', subKo: '아파트', desc: 'Peter and May’s place. The roof is right outside the window.', descKo: '피터와 May의 집. 창문 밖 옥상으로 바로 나갈 수 있음.' },
      { id: 'school', x: 52, y: 40, label: 'Midtown School of Science & Technology', sub: 'School', subKo: '학교', desc: 'Academic decathlon team. Liz, MJ, Ned.', descKo: '학력 경시대회 팀. 리즈, MJ, 네드.' },
      { id: 'delmar', x: 37, y: 55, label: "Delmar's Deli-Grocery", sub: 'Sandwiches', subKo: '샌드위치', desc: 'Mr. Delmar always says hello with a smile. Watch the web-shooters.', descKo: 'Mr. Delmar가 항상 웃으면서 인사한다. 웹슈터 조심.' },
      { id: 'tower', x: 62, y: 33, label: 'Stark Tower', sub: 'Midtown', subKo: '미드타운', desc: 'Moving in. Happy is very busy.', descKo: '이사 중. Happy가 아주 바쁘다.' },
      { id: 'library', x: 45, y: 49, label: 'Queens Library', sub: 'Library', subKo: '도서관', desc: 'Decathlon practice. MJ is waiting.', descKo: '경시대회 연습. MJ가 기다린다.' },
    ],
  },
  '2024': {
    style: 'paper',
    pins: [
      { id: 'home', x: 31, y: 62, label: 'Forest Hills', sub: 'Apartment', subKo: '아파트', desc: 'May and Peter. Happy comes by a lot.', descKo: 'May와 피터. Happy가 자주 온다.' },
      { id: 'school', x: 52, y: 40, label: 'Midtown School of Science & Technology', sub: 'School', subKo: '학교', desc: 'Graduation hasn’t happened yet.', descKo: '졸업식은 아직 안 했다.' },
      { id: 'sanctum', x: 41, y: 68, label: 'Sanctum Sanctorum', sub: '177A Bleecker St', subKo: '177A Bleecker St', desc: 'Strange windows. Doctor Strange.', descKo: '이상한 창문. 닥터 스트레인지.' },
      { id: 'delmar', x: 37, y: 55, label: "Delmar's", sub: 'Deli', subKo: '델리', desc: 'Sandwich #5. Press it twice and the web-shooter comes out.', descKo: '샌드위치 #5. 두 번 눌러야 웹슈터가 나온다.' },
      { id: 'mid', x: 55, y: 34, label: 'Times Square', sub: 'Billboard', subKo: '전광판', desc: '2024.07.02. This is where it all ended.', descKo: '2024.07.02. 이곳에서 모든 게 끝났다.' },
    ],
  },
  '2030': {
    style: 'night',
    pins: [
      { id: 'home', x: 48, y: 58, label: 'Hell’s Kitchen', sub: 'Rent 1,850', subKo: '월세 1,850', desc: 'Camera, nitro, twelve packs of ramen. A home with no name.', descKo: '카메라, 니트로, 라면 12봉. 이름 없는 집.' },
      { id: 'precinct', x: 45, y: 48, label: '12th Precinct', sub: 'DeWolff', subKo: 'DeWolff', desc: 'Radio 155.475. Coffee black, two sugars.', descKo: '무전 155.475. 커피 블랙, 설탕 두 개.' },
      { id: 'fire', x: 60, y: 40, label: 'West 44th', sub: 'Last night’s fire', subKo: '어젯밤 화재', desc: 'Twelve rescued. The cameras were late.', descKo: '12명 구조. 카메라는 늦었다.' },
      { id: 'sanctum', x: 40, y: 66, label: 'Sanctum', sub: 'Out of reach', subKo: '닿지 않는 곳', desc: 'The door opens. Walk in and no one knows me.', descKo: '문은 열린다. 들어가면 아무도 나를 모른다.' },
      { id: 'queens', x: 63, y: 72, label: 'Forest Hills', sub: 'Window only', subKo: '창밖으로만', desc: 'Aunt May’s window. The light is off.', descKo: '메이 이모의 창문. 불이 꺼져 있다.' },
    ],
  },
}

/* ----------------------------------------------------------------- MUSIC */
export const MUSIC = {
  /* Only tracks with a real audio file (src) are kept — the rest were placeholders. */
  '2016': {
    playlist: 'Peter’s Junk Drawer',
    tracks: [
      { id: 't4', title: 'Back In Black', artist: 'AC/DC', album: 'Back In Black', dur: 253, color: '#222222', emoji: '🕶', src: 'audio/back-in-black.mp3' },
    ],
  },
  '2024': {
    playlist: 'Peter’s Junk Drawer (Restored)',
    tracks: [],
  },
  '2030': {
    playlist: 'NO SIGNAL',
    tracks: [],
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
    { id: 'y10', title: 'Ep. 42 — The Guy Who Saved Me (with Betty Brant)', channel: 'The Grateful Ned', views: '2.2M', dur: '42:07', art: 'podcast', desc: 'Episode 42. With Betty Brant. I still don’t know his name.' },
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
    lines: ['Manhattan, 44th St — pursuit of a vehicle carrying heavy weapons', 'Four suspects. Heading east toward the docks.', 'Requesting nearby vigilante assistance (12th Precinct)'],
    linesKo: ['맨해튼 44번가 — 중화기 소지 차량 추격전', '용의자 4명. 동쪽 부두 방향.', '인근 자경단 개입 요청 (12관할)'],
    time: '00:03:12',
  },
  scanner: [
    { t: '00:03:12', freq: '155.475', text: '1WPR1 — 10-33 on 44th. Stolen armored vehicle moving east.', textKo: '1WPR1 — 44번가에서 10-33. 장갑차 탈취 차량 동쪽 이동 중.' },
    { t: '00:03:26', freq: '155.475', text: '12th Precinct — request acknowledged. Linking vigilante channel.', textKo: '12관할 — 요청 확인. 자경단 채널 연계.' },
    { t: '00:03:41', freq: '155.475', text: 'DeWolff: Spider, are you on this frequency?', textKo: 'DeWolff: 스파이더, 이 주파수 듣고 있나?' },
    { t: '00:03:55', freq: '155.475', text: 'Three vehicles. Need the dock approach blocked.', textKo: '차량 3대. 부두 진입로 봉쇄 필요.' },
    { t: '00:04:08', freq: '155.475', text: 'Warning — heavy weapons. Approach with caution.', textKo: '경고 — 중화기. 접근 시 주의.' },
  ],
}

/* --------------------------------------------------------------- TRACKER */
export const TRACKER = {
  targets: [
    { id: 'tg1', label: 'Armored car · 44th', labelKo: '장갑차 · 44th', x: 62, y: 46, type: 'hostile', dist: '0.4 mi' },
    { id: 'tg2', label: 'Dock approach', labelKo: '부두 진입로', x: 74, y: 58, type: 'hostile', dist: '0.9 mi' },
    { id: 'tg3', label: '12th Precinct', labelKo: '12관할', x: 44, y: 40, type: 'friendly', dist: '0.2 mi' },
    { id: 'tg4', label: 'Civilian signal 3', labelKo: '민간인 신호 3', x: 55, y: 66, type: 'civilian', dist: '0.3 mi' },
  ],
  ticker: [
    'SHARE SPIDEY SIGHTINGS ON X',
    'BREAKING — 44TH ST: ARMORED VEHICLE PURSUIT · HEAVY ARTILLERY REPORTED',
    'NYPD 12TH PCT — REQUESTING VIGILANTE ASSISTANCE · CHANNEL 155.475',
    'MIDTOWN: 3 CIVILIANS CLEARED · NO CASUALTIES',
    'KINGPIN NETWORK — MOVEMENT EAST TOWARD THE DOCKS',
  ],
  tickerKo: [
    'X에 스파이디 출몰을 공유하세요 — SHARE SPIDEY SIGHTINGS ON X',
    '속보 — 44번가: 장갑차 추격 · 중화기 신고',
    'NYPD 12관할 — 자경단 지원 요청 · 채널 155.475',
    '미드타운: 민간인 3명 대피 · 사상자 없음',
    '킹핀 조직 — 동쪽 부두 방향 이동',
  ],
}

/* ------------------------------------------------------- TRENDING SEARCHES */
/* Safari home "실시간 검색어" — 1..5 per era. Clicking one opens its results.
   `article` links a result row to a local Daily Bugle article id. */
export const TRENDING = {
  '2016': [
    {
      rank: 1, en: 'Spider-Boy Queens', ko: '스파이더보이 퀸즈', change: 'up',
      results: [
        { src: 'dailybugle.net', article: 'menace', title: 'SPIDER-MAN: THREAT OR MENACE?', titleKo: '스파이더맨: 위협인가, 골칫거리인가?', snippet: '“He wears a mask. What is he hiding?” — J. Jonah Jameson takes on the wall-crawler again.', snippetKo: '“그는 마스크를 쓴다. 무엇을 숨기고 있는 거지?” — J. 조나 제임슨이 다시 벽 타는 영웅을 겨눈다.' },
        { src: 'queenscitizenreport.tumblr.com', title: 'filmed in Queens ten minutes ago (4 seconds)', titleKo: '퀸즈에서 10분 전에 찍힘 (4초)', snippet: 'No edits, no zoom. It is either a person or a very large spider.', snippetKo: '편집도 확대도 없음. 사람이거나 아주 큰 거미다.' },
      ],
    },
    {
      rank: 2, en: 'Stark Internship', ko: '스타크 인턴십', change: 'up',
      results: [
        { src: 'dailybugle.net', article: 'internship', title: 'STARK INDUSTRIES INTERNSHIP APPLICATIONS OPEN', titleKo: '스타크 인더스트리 인턴십 지원 접수 시작', snippet: '“We’re looking for people who look at a problem and see a door.”', snippetKo: '“우리는 문제를 보면 문이 보이는 사람을 찾습니다.”' },
        { src: 'careers.stark.com', title: 'Fall 2016 — Engineering & Applied Figuring-Out', titleKo: '2016 가을 — 공학 및 대충-풀어내기', snippet: 'Applications close in 11 days. Do not call the main office.', snippetKo: '지원 마감까지 11일. 본사로 전화하지 마세요.' },
      ],
    },
    {
      rank: 3, en: 'Midtown Decathlon', ko: '미드타운 십종경기', change: 'same',
      results: [
        { src: 'midtownscience.edu', title: 'Decathlon team places 2nd at nationals', titleKo: '십종경기팀, 전국대회 2위', snippet: 'The team’s captain missed the final round. Nobody will say why.', snippetKo: '주장이 결승 라운드에 불참했다. 아무도 이유를 말하지 않는다.' },
        { src: 'queensweekly.com', title: 'MJ: “We would have won if he showed up”', titleKo: 'MJ: “그 애가 왔으면 우리가 이겼을 것”', snippet: 'The decathlon captain was absent for the third time this month.', snippetKo: '십종경기 주장이 이번 달 세 번째로 불참했다.' },
      ],
    },
    {
      rank: 4, en: 'Homecoming Dance', ko: '홈커밍 댄스', change: 'down',
      results: [
        { src: 'midtownscience.edu', title: 'Homecoming: gym, 8 p.m., yes there is a DJ', titleKo: '홈커밍: 체육관, 오후 8시, DJ 있음', snippet: 'Tickets $12 at the door. Shoes required. No webs.', snippetKo: '현장 판매 12달러. 신발 필수. 거미줄 금지.' },
        { src: 'queensweekly.com', title: '“Everyone is going with someone. I am going with Ned.”', titleKo: '“다들 누구랑 가는데, 나는 네드랑 간다”', snippet: 'A sophomore on why the dance is complicated this year.', snippetKo: '올해 댄스가 왜 복잡한지에 대한 2학년생의 설명.' },
      ],
    },
    {
      rank: 5, en: 'Best Pizza Queens', ko: '퀸즈 최고 피자', change: 'up',
      results: [
        { src: 'queensweekly.com', title: 'The 10 best slices in Queens (yes, #5 is on the list)', titleKo: '퀸즈 최고 피자 10곳 (5번은 당연히 포함)', snippet: 'Mr. Delmar says the secret is the oven and “not talking to reporters.”', snippetKo: '델마르 사장은 비결이 화덕과 “기자와 말 안 섞기”라고 한다.' },
        { src: 'dailybugle.net', title: 'Sandwich shop owner: “the ceiling thing is not my problem”', titleKo: '샌드위치집 사장: “천장 얘기는 내 알 바 아님”', snippet: 'Delmar’s Deli-Grocery has had three unusual incidents this month.', snippetKo: '델마르 델리-그로서리는 이번 달 세 번의 이상한 사건을 겪었다.' },
      ],
    },
  ],
  '2024': [
    {
      rank: 1, en: 'Mysterio', ko: '미스테리오', change: 'up',
      results: [
        { src: 'dailybugle.net', article: 'mysterio', title: 'SPIDER-MAN: MURDERER?', titleKo: '스파이더맨: 살인자인가?', snippet: 'Mysterio’s final message names the wall-crawler: “Peter Parker.”', snippetKo: '미스테리오의 마지막 메시지가 벽 타는 영웅의 이름을 밝힌다: “피터 파커.”' },
        { src: 'thetorch.nyc', title: 'Frame by frame: what the London footage actually shows', titleKo: '런던 영상을 한 프레임씩: 실제로 보이는 것', snippet: 'Two drones appear in the frame 0.4 seconds before the strike.', snippetKo: '타격 0.4초 전, 프레임에 드론 두 대가 나타난다.' },
      ],
    },
    {
      rank: 2, en: 'Peter Parker', ko: '피터 파커', change: 'new',
      results: [
        { src: 'dailybugle.net', title: 'WHO IS PETER PARKER? Everything we know', titleKo: '피터 파커는 누구인가? 우리가 아는 전부', snippet: 'A Queens teenager, a Midtown student, and now a name in a dead man’s video.', snippetKo: '퀸즈의 십 대, 미드타운 학생, 그리고 이제는 죽은 사람의 영상 속 이름.' },
        { src: 'midtownscience.edu', title: 'Statement from Midtown School of Science & Technology', titleKo: '미드타운 과학기술고 성명', snippet: '“We do not comment on individual students. We ask for privacy for all of them.”', snippetKo: '“개별 학생에 대해 언급하지 않습니다. 모든 학생의 사생활을 존중해 주세요.”' },
      ],
    },
    {
      rank: 3, en: 'MIT Early Action', ko: 'MIT 얼리 액션', change: 'same',
      results: [
        { src: 'news.mit.edu', article: 'mit', title: 'EARLY ACTION ADMITS 1,200 STUDENTS', titleKo: '얼리 액션 1200명 합격', snippet: '“The Class of 2029 is our most curious yet.”', snippetKo: '“2029년 졸업반은 우리가 본 가장 호기심 많은 학생들입니다.”' },
        { src: 'collegeconfidential.com', title: 'Class of 2029 EA results thread', titleKo: '2029년 졸업반 얼리 액션 결과 스레드', snippet: '4,112 replies. 90% of them are people asking about the same kid from Queens.', snippetKo: '4,112개 답글. 90%는 퀸즈에서 온 그 학생에 대해 묻는다.' },
      ],
    },
    {
      rank: 4, en: 'Night Monkey', ko: '나이트 몽키', change: 'up',
      results: [
        { src: 'thetorch.nyc', article: 'nightmonkey', title: 'NIGHT MONKEY: HERO OR HOAX?', titleKo: '나이트 몽키: 영웅인가 사기인가?', snippet: 'A masked figure with a magic ring is fighting crime in Hell’s Kitchen. Or is he?', snippetKo: '마법 반지를 낀 가면 쓴 인물이 헬스키친에서 범죄와 싸운다. 정말인가?' },
        { src: 'dailybugle.net', title: 'Bugle fact-check: no, he does not have a cape', titleKo: '뷰글 팩트체크: 아니요, 망토는 없습니다', snippet: 'Three witnesses describe a red suit. Zero describe a cape.', snippetKo: '목격자 셋은 빨간 옷을 말한다. 망토를 말한 사람은 없다.' },
      ],
    },
    {
      rank: 5, en: 'The Blip', ko: '더 블립', change: 'down',
      results: [
        { src: 'theatlantic.com', article: 'blip', title: 'THE BLIP, FIVE YEARS LATER: A CITY THAT CAME BACK', titleKo: '블립 5년 후: 돌아온 도시', snippet: 'What does it mean to return to a world that kept living without you?', snippetKo: '당신 없이 살아간 세계로 돌아온다는 것은 무슨 뜻인가?' },
        { src: 'nyc.gov', title: 'Returned residents: housing assistance still open', titleKo: '돌아온 주민: 주거 지원 접수 중', snippet: 'Applications for the Blip Housing Program close in June.', snippetKo: '블립 주거 지원 프로그램 신청이 6월에 마감된다.' },
      ],
    },
  ],
  '2030': [
    {
      rank: 1, en: '44th Street Fire', ko: '44번가 화재', change: 'up',
      results: [
        { src: 'dailybugle.net', article: 'fire', title: 'SPIDER-MAN PULLS 12 FROM MIDTOWN FIRE', titleKo: '스파이더맨, 미드타운 화재에서 12명 구조', snippet: '“He was gone before we could thank him.”', snippetKo: '“감사 인사를 하기 전에 사라졌다.”' },
        { src: 'nycnow.com', title: 'Six minutes, twelve doors: the fire, mapped', titleKo: '6분, 열두 개의 문: 화재 지도', snippet: 'Firefighter Angela Ruiz walks through the hallway count.', snippetKo: '안젤라 루이스 소방관이 복도 계산을 설명한다.' },
      ],
    },
    {
      rank: 2, en: 'Kingpin Docks', ko: '킹핀 부두', change: 'up',
      results: [
        { src: 'dailybugle.net', article: 'fisk', title: 'KINGPIN’S SHADOW: HELL’S KITCHEN ARMS DEALING SURGES', titleKo: '킹핀의 그림자: 헬스키친 무기 거래 급증', snippet: '“They’re not stealing money. They’re stealing what moves the money.”', snippetKo: '“돈을 훔치는 게 아니다. 돈을 움직이는 것을 훔친다.”' },
        { src: 'broadcastify.com', title: '12th Precinct — live scanner archive', titleKo: '12관할 — 실시간 스캐너 아카이브', snippet: 'Channel 155.475 MHz. Armed robbery, tenant disputes, one “mask situation.”', snippetKo: '155.475 MHz. 무장 강도, 세입자 분쟁, 그리고 “가면 상황” 하나.' },
      ],
    },
    {
      rank: 3, en: 'Queens Vigilante', ko: '퀸즈 자경단', change: 'same',
      results: [
        { src: 'queenscitizenreport.tumblr.com', title: 'SPIDEY SIGHTING — 71st Ave, 2:40 a.m.', titleKo: '스파이디 목격 — 71번가, 새벽 2:40', snippet: 'Four seconds of shaky video. No face, no name, no confirmation.', snippetKo: '흔들리는 4초 영상. 얼굴도, 이름도, 확인도 없다.' },
        { src: 'reddit.com/r/queens', title: 'anyone else see him on the 7 train last week', titleKo: '지난주 7호선에서 그 사람 본 사람?', snippet: 'Thread locked after two hours. Nobody posted a photo.', snippetKo: '2시간 만에 스레드가 잠김. 사진을 올린 사람은 없음.' },
      ],
    },
    {
      rank: 4, en: 'Grateful Ned Ep. 42', ko: '그레이트풀 네드 42화', change: 'up',
      results: [
        { src: 'thegratefulned42.com', article: 'grateful', title: '“The Guy Who Saved Me” — with Betty Brant', titleKo: '“나를 구해준 남자” — 베티 브랜트와 함께', snippet: '“I remember the feeling. I remember he had this stupid backpack.”', snippetKo: '“느낌은 기억해. 그 바보 같은 가방도 기억해.”' },
        { src: 'podcasts.apple.com', title: 'The Grateful Ned — 42 episodes, half a million listens', titleKo: '그레이트풀 네드 — 42화, 50만 청취', snippet: 'A podcast about a best friend whose name the host cannot say.', snippetKo: '진행자가 이름을 말할 수 없는 가장 친한 친구에 관한 팟캐스트.' },
      ],
    },
    {
      rank: 5, en: '155.475 MHz', ko: '155.475 MHz', change: 'new',
      results: [
        { src: 'broadcastify.com', title: 'NYPD 12th Precinct — online scanner', titleKo: 'NYPD 12관할 — 온라인 스캐너', snippet: 'Live. Delays of up to 30 seconds. Do not rely on this feed for emergencies.', snippetKo: '실시간. 최대 30초 지연. 긴급 상황에 의존하지 마세요.' },
        { src: 'dailybugle.net', title: '“We do not endorse vigilantes” — and other things the NYPD says', titleKo: '“우리는 자경단을 지지하지 않습니다” — 경찰이 하는 다른 말들', snippet: 'The department has declined to comment eleven times this month.', snippetKo: '경찰은 이번 달에만 열한 번 언급을 거부했다.' },
      ],
    },
  ],
}
