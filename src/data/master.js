/**
 * MASTER DATA — MCU 피터 파커 문자 & 통화 전체 데이터
 * 출처 1: 2026-12-02 첨부 "문자목록" (Pasted text-17e6640…, 510줄) — 전체 문자 원본
 * 출처 2: 2026-12-02 첨부 "마스터 타임라인" (Pasted text-4a38d8…, 396줄) — 13건 통화 자막
 * 문자 문구와 통화 대사는 임의로 창작하지 않고 문서의 내용을 그대로 옮겼습니다.
 */

export const CONTACTS = {
  ned: { id: 'ned', name: 'Ned', full: 'Ned Leeds', initial: 'N', phone: '+1 (718) 555-0134', role: 'guy in the chair', hue: '#e0384a', hue2: '#7a1020' },
  mj: { id: 'mj', name: 'MJ', full: 'Michelle Jones', initial: 'MJ', phone: '+1 (718) 555-0177', role: 'decathlon', hue: '#7b5cff', hue2: '#2a1a6e' },
  may: { id: 'may', name: 'May', full: 'May Parker', initial: 'M', phone: '+1 (718) 555-0108', role: 'family', hue: '#f0a536', hue2: '#7a4a08' },
  happy: { id: 'happy', name: 'Happy', full: 'Happy Hogan', initial: 'H', phone: '+1 (917) 555-0141', role: 'Stark Industries', hue: '#5878a8', hue2: '#1b2c46' },
  betty: { id: 'betty', name: 'Betty', full: 'Betty Brant', initial: 'B', phone: '+1 (718) 555-0192', role: 'Midtown TV', hue: '#2fb28a', hue2: '#0b4335' },
  dewolff: { id: 'dewolff', name: 'DeWolff', full: 'Captain DeWolff', initial: 'DW', phone: '155.475 MHz', role: '12th Precinct', hue: '#ff2d78', hue2: '#4a0b24' },
}

const M = (from, t, en, ko, extra = {}) => ({ kind: 'msg', from, t, en, ko, ...extra })
const VM = (call, t) => ({ kind: 'vm', call, t })
const MISSED = (call, t) => ({ kind: 'missed', call, t })
const SUM = (text) => ({ kind: 'summary', text })

export const CHAT_SECTIONS = {
  era2016: '2016년 홈커밍',
  era2024: '2024년 파 프롬 홈',
}

export const CHATS = [
  /* ------------------------------------------------------------ HAPPY */
  {
    id: 'happy',
    contact: 'happy',
    unread: true,
    sections: [
      {
        era: '2016',
        label: '2016년 홈커밍 · 시빌 워 직후 & 개학 직전',
        groups: [
          {
            date: '2016-08-29',
            dow: '월',
            note: '시빌 워 직후 & 개학 직전',
            items: [
              M('me', '16:00', 'Need my assistance?', '도움 필요하신가요?'),
              M('me', '16:01', 'What is Tony up to?', '토니는 뭐해요?'),
              M('me', '16:02', 'Tell him i say hi!', '저 안부 전해주세요!'),
              M('me', '16:03', '😎', '😎'),
              M('me', '16:04', 'Hey Happy!', '해피 아저씨!'),
              M('me', '16:05', 'Just checking in again.', '그냥 다시 연락드려요.'),
              M('me', '16:06', 'Really miss our missions, hoping to do one soon!', '우리 임무 진짜 그리워요, 조만간 또 했으면 좋겠어요!'),
              M('me', '16:07', "You think you'll need me today?", '오늘 저 필요할 것 같으세요?'),
              M('me', '16:08', 'Out of school at 2:45', '학교 2시 45분에 끝나요'),
              M('me', '16:09', 'PM', '오후요'),
              M('me', '16:10', 'Ready when you are!', '언제든 준비되어 있어요!'),
              M('me', '16:11', 'Hey Happy', '해피 아저씨'),
              M('me', '16:12', 'Just updating you on the latest!', '최신 소식 업데이트해 드려요!'),
              M('me', '16:13', 'Helped clear the road for an ambulance', '구급차 길 터줬고요'),
              M('me', '16:14', 'Stopped a guy trying to mug an old man', '노인 털려던 강도 잡았어요'),
              M('me', '16:15', 'Just being me, cleaning up Queens!', '퀸즈 정화 작업 중이에요!'),
              M('me', '16:16', 'School is so boring', '학교 너무 지루해요'),
              M('me', '16:17', 'Wish I could do more', '더 많은 일을 할 수 있으면 좋겠는데'),
              M('me', '16:18', 'Just let me know!', '필요하면 말씀하세요!'),
              M('me', '16:19', 'This is your number right?', '이 번호 맞죠?'),
              M('me', '16:20', 'Happy?', '해피 아저씨?'),
              M('me', '16:21', 'Press 1 if yes, 2 if no', '맞으면 1, 아니면 2 눌러주세요'),
              M('me', '16:22', "How's Black Widow?", '블랙 위도우는 어때요?'),
              M('me', '16:23', 'or should I say "Natasha"', '아니면 "나타샤"라고 불러야 하나요'),
              M('me', '16:24', 'Big news! Quit Band Practice', '대박 뉴스! 밴드부 그만뒀어요'),
              M('me', '16:25', 'so I have more time for crime fighting', '범죄 소탕할 시간 더 내려고요'),
              M('me', '16:26', 'It was a pretty big sacrifice', '꽤 큰 희생이었지만'),
              M('me', '16:27', 'I am completely committed.', '전 완전히 헌신하고 있어요.'),
              M('me', '16:28', "Hey Happy just checking in. I'm out of school!", '해피 아저씨, 저 학교 끝났어요!'),
              M('me', '16:29', 'Ready for my next mission!', '다음 임무 준비 완료!'),
              M('me', '16:30', "It's Peter BTW", '참고로 피터예요'),
              M('me', '16:31', 'Parker', '파커요'),
            ],
          },
        ],
      },
      {
        era: '2024',
        label: '2024년 7월 2일 · 해피와 메이의 썸 & 정체 폭로',
        groups: [
          {
            date: '2024-06-05',
            dow: '수',
            note: '해피와 메이의 썸',
            items: [
              M('me', '16:00', 'Yo. Is something up with May?', '저기요. 메이 숙모랑 무슨 일 있어요?'),
              M('them', '16:01', 'What? Why?', '뭐? 왜?'),
              M('me', '16:02', "I hear you're going to dinner together?", '둘이 같이 저녁 먹으러 간다면서요?'),
              M('them', '16:03', "I can't answer that.", '그건 답변해 줄 수 없다.'),
              M('me', '16:04', 'Where are you going?', '어디 가는데요?'),
              M('me', '16:05', 'Are you going out after?', '밥 먹고 또 어디 가요?'),
              M('me', '16:06', 'What time will you have her back?', '몇 시까지 모셔다줄 건데요?'),
              M('them', '16:07', 'you done?', '질문 다 끝났냐?'),
              M('me', '16:08', '😠', '😠'),
            ],
          },
          {
            date: '2024-07-02',
            dow: '화',
            note: '런던 격려 및 정체 폭로 긴급 수습',
            items: [
              M('them', '21:40', 'Im proud of you. You did good, kid.', '네가 자랑스럽다. 꼬마야, 잘 해냈다.'),
              M('them', '21:41', 'When will you be home? We need to talk', '언제 집에 오니? 우리 당장 얘기 좀 해야겠다.'),
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------ MJ */
  {
    id: 'mj',
    contact: 'mj',
    unread: true,
    choice: true,
    sections: [
      {
        era: '2016',
        label: '2016년 홈커밍',
        groups: [
          {
            date: '2016-08-29',
            dow: '월',
            note: '개학 직전',
            items: [
              M('them', '16:00', 'hey loser', '야 루저'),
              M('them', '16:01', 'hey', '야'),
              M('them', '16:02', 'loser', '루저야'),
              M('them', '16:03', "i'm sitting right next to liz you know", '나 지금 리즈 바로 옆에 앉아 있거든?'),
              M('them', '16:04', 'of course she gets a text back', '당연히 리즈 문자엔 칼답하겠지'),
            ],
          },
          {
            date: '2016-08-31',
            dow: '수',
            items: [
              M('them', '16:00', 'study group tomorrow', '내일 스터디 그룹인 거'),
              M('them', '16:01', 'don’t forget', '잊지 마'),
              M('me', '16:02', 'not sure i can make it, something came up', '갈 수 있을지 모르겠어, 일이 좀 생겨서'),
              M('them', '16:03', 'You’ve been MIA a lot lately. What’s going on?', '너 요즘 자꾸 잠수타더라. 뭔 일 있냐?'),
              M('me', '16:04', 'Can’t make decathlon practice… Internship with Mr. Stark', '데카론 연습 못 갈 것 같아... 스타크 씨 인턴십 때문에'),
              M('me', '16:05', '😭', '😭'),
              M('them', '16:06', 'I’m sure it’s not normal for interns to be working around the clock', '인턴이 24시간 내내 일하는 건 정상이 아닐 텐데'),
              M('me', '16:07', 'Hey, there really value the future over at SI', '야, 스타크 인더스트리는 미래를 엄청 중요하게 보거든'),
              M('me', '16:08', '😎', '😎'),
              M('them', '16:09', "The more you use those emojis the more I think you're lying", '그 이모지 쓸수록 거짓말하는 것 같아 보여'),
              M('them', '16:10', 'hate to make your ego any bigger than it is but we need you', '네 자존심 더 키워주긴 싫지만 너 필요하거든'),
              M('me', '16:11', 'i told you. this internship is killing me', '말했잖아. 이 인턴십 때문에 죽겠다고'),
              M('me', '16:12', "i can't swing it anymore", '더는 감당이 안 돼'),
              M('me', '16:13', 'you guys will do fine without me', '나 없어도 너희 잘할 거야'),
              M('them', '16:14', 'fine', '됐다'),
              M('them', '16:15', 'but flash is insufferable without you here', '근데 네가 없으니까 플래시가 진짜 꼴 보기 싫어'),
              M('them', '16:16', "suddenly he thinks he's the smartest person in the room", '갑자기 자기가 세상에서 제일 똑똑한 줄 알아'),
              M('me', '16:17', 'ha! whatever', '하! 그러든가'),
              M('me', '16:18', "even if he were alone he wouldn't be the smartest person in the room", '걔 혼자 방에 있어도 제일 똑똑한 사람은 아닐걸'),
            ],
          },
          {
            date: '2016-09-02',
            dow: '금',
            note: '학력 경시대회 모임',
            items: [VM('mj-keys', '13:40'), VM('mj-mandatory', '16:20')],
          },
          {
            date: '2016-09-07',
            dow: '수',
            note: '음성사서함',
            items: [VM('mj-notes', '15:50')],
          },
          {
            date: '2016-09-09',
            dow: '금',
            note: '음성사서함',
            items: [VM('mj-absence', '16:45')],
          },
          {
            date: '2016-09-15',
            dow: '목',
            note: '음성사서함',
            items: [VM('mj-harrington', '16:05')],
          },
          {
            date: '2016-09-16',
            dow: '금',
            note: '음성사서함',
            items: [VM('mj-projects', '15:50')],
          },
          {
            date: '2016-09-19',
            dow: '월',
            note: '음성사서함',
            items: [VM('mj-library', '17:10')],
          },
        ],
      },
      {
        era: '2024',
        label: '2024년 7월 2일 · 귀국 & 정체 폭로',
        groups: [
          {
            date: '2024-07-02',
            dow: '화',
            note: '설레는 데이트 약속',
            items: [
              M('me', '09:15', 'are we still on for today?', '우리 오늘 만나기로 한 거 유효하지?'),
              M('them', '09:16', 'yes, cant wait!', '응, 얼른 보고 싶어!'),
              M('me', '09:17', 'On my way:) 2 min', '가는 중이야:) 2분 뒤 도착'),
              M('them', '09:18', 'Dont text and swing', '웹스윙하면서 문자 하지 마라'),
            ],
          },
          {
            date: '2024-07-03',
            dow: '수',
            note: '폭로 다음 날 · 패닉 속 남긴 음성메시지 해명',
            items: [
              M('them', '16:31', "What's wrong?", '무슨 일 있어?'),
              M('them', '16:32', 'Are you okay?', '너 괜찮아?'),
              M('me', '16:33', 'what', '뭐가?'),
              M('them', '16:34', 'You left me a voicemail.', '너 나한테 음성사서함 남겼잖아.'),
              M('them', '16:35', "What's the emergency?", '무슨 비상사태인데 그래?'),
              M('me', '16:36', 'oh', '아'),
              M('me', '16:37', "accident. i forgot to hang up and then it was too late and then i didn't want to be awkward. so i left a message.", '실수야. 끊는 걸 깜빡했고, 그땐 이미 늦었고, 어색해지기 싫어서. 그래서 메시지를 남겼어.'),
              M('them', '16:38', '…', '…'),
              M('me', '16:39', 'sorry for making it weird.', '어색하게 만들어서 미안.'),
              M('them', '16:40', 'making it weirder with every wordddddd', '말할 때마다 점점 더 어색해지고 있거든ㅋㅋㅋ'),
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------ MAY */
  {
    id: 'may',
    contact: 'may',
    sections: [
      {
        era: '2016',
        label: '2016년 홈커밍',
        groups: [
          {
            date: '2016-08-31',
            dow: '수',
            items: [
              M('them', '16:00', "I feel like I haven't seen you in weeks! You're always cooped up in your room at night.", '몇 주 동안 얼굴도 못 본 것 같아! 밤마다 맨날 방에만 틀어박혀 있고.'),
              M('them', '16:01', 'Can we please plan a family night soon?', '우리 조만간 가족의 밤 계획할 수 있을까?'),
              M('me', '16:02', "ok! lots of homework this week but i'll try to make time", '좋아요! 이번 주에 숙제가 많긴 한데 시간 내볼게요'),
              M('them', '16:03', '💗', '💗'),
            ],
          },
          {
            date: '2016-09-02',
            dow: '금',
            items: [
              M('them', '16:00', 'I feel silly asking but...', '이런 거 물어보기 좀 우습긴 한데...'),
              M('them', '16:01', 'Our neighbor Greg said he saw a strange hooded figure outside your window last night...', '이웃 그렉 아저씨가 어젯밤에 네 방 창문 밖에 후드 쓴 이상한 사람을 봤대...'),
              M('them', '16:02', "He's crazy right?", '그 아저씨 헛것 본 거지?'),
              M('me', '16:03', 'yeah that guy is weird', '네, 그 아저씨 원래 이상하잖아요'),
              M('me', '16:04', 'definitely no creepers around', '수상한 사람 전혀 없어요'),
              M('me', '19:24', '😂', '😂'),
              M('them', '19:25', 'LOL!', 'ㅋㅋㅋ!'),
              M('them', '19:26', 'Ok, I’ll tell him to calm down.', '알았어, 아저씨한테 진정하라고 할게.'),
            ],
          },
          {
            date: '2016-09-05',
            dow: '월',
            items: [
              M('them', '16:00', "Call me ASAP. School says you've been tardy 7 times this month. We need to talk.", '당장 전화해. 학교에서 너 이번 달에만 지각 7번 했다고 연락 왔어. 얘기 좀 하자.'),
            ],
          },
          {
            date: '2016-09-08',
            dow: '목',
            items: [
              M('them', '16:00', 'Peter', '피터'),
              M('them', '16:01', 'There’s dirt and scuff marks all over your ceiling...', '네 방 천장에 온통 흙이랑 긁힌 자국투성이야...'),
              M('me', '16:02', "Whoah! That's crazy. An alley cat must've got in or something", '우와! 미쳤네요. 도둑고양이가 들어왔었나 봐요'),
              M('them', '16:03', 'A cat? On your celing?', '고양이가? 네 방 천장에?'),
              M('me', '16:04', '...Yes?', '...네?'),
              M('them', '16:05', "I'm going to go ahead and say that's probably not it.", '그건 절대 아닐 것 같다고 단언할 수 있겠네.'),
            ],
          },
          {
            date: '2016-09-12',
            dow: '월',
            items: [M('them', '16:00', 'Family night this week...?', '이번 주에는 가족의 밤 할 수 있을까...?')],
          },
          {
            date: '2016-09-14',
            dow: '수',
            items: [
              M('them', '16:00', "What's all that noise coming from your room?!", '네 방에서 나는 저 소음들은 다 뭐야?!'),
              M('me', '16:01', 'sorry!', '죄송해요!'),
              M('me', '16:02', "i'll keep it down.", '조용히 할게요.'),
            ],
          },
          {
            date: '2016-09-20',
            dow: '화',
            note: '페리 사건 직후',
            items: [
              M('them', '16:00', 'Peter did you see what happened on the ferry? It’s all over the news.', '피터, 뉴스에 나온 소동 봤니?'),
              M('them', '16:01', 'Please be careful out there!', '밖에서 제발 조심해라!'),
            ],
          },
          {
            date: '2016-09-18',
            dow: '일',
            note: '워싱턴 D.C. 기념탑 엘리베이터 폭발 구출 직후',
            items: [
              M('them', '16:00', 'call me', '전화해'),
              M('them', '16:01', 'call me', '전화해라'),
              M('me', '16:02', 'sorry was in middle of something', '죄송해요 뭘 좀 하느라'),
              M('them', '16:03', 'all day?!!? Peter, we need to talk.', '하루 종일?!!? 피터, 우리 당장 얘기 좀 해.'),
            ],
          },
        ],
      },
      {
        era: '2024',
        label: '2024년 6월 · 유럽 여행 전야',
        groups: [
          {
            date: '2024-06-05',
            dow: '수',
            note: '해피와 메이의 썸',
            items: [
              M('them', '16:00', 'order pizza or something. i have plans tonight', '피자 같은 거 시켜 먹어. 나 오늘 저녁 약속 있어'),
              M('me', '16:01', 'plans?', '약속이요?'),
              M('them', '16:02', 'left cash on table', '식탁에 돈 뒀어'),
              M('me', '16:03', 'like dinner plans?', '저녁 식사 약속이요?'),
              M('them', '16:04', 'yes. love u', '응. 사랑해'),
              M('me', '16:05', 'with who?', '누구랑요?'),
              M('them', '16:06', "it's with whom", "with whom이라고 해야지"),
              M('me', '16:07', 'fine. with whom?', "네. 누구'와' 약속인데요?"),
              M('me', '16:08', 'may?', '메이 숙모?'),
              M('me', '16:09', '?', '?'),
              M('me', '16:10', '😠', '😠'),
            ],
          },
          {
            date: '2024-06-06',
            dow: '목',
            items: [
              M('them', '09:35', 'I got you one of those cash belts that you can strap under your shirt', '셔츠 밑에 찰 수 있는 여행용 복대 하나 사뒀어'),
              M('me', '09:36', 'what?', '네?'),
              M('them', '09:37', 'pickpockets', '소매치기 조심해야지'),
              M('me', '09:38', "I'm good", '전 괜찮아요'),
              M('them', '09:39', "they're very skilled", '걔네 손기술이 장난 아니래'),
              M('me', '09:40', 'May, I think i can handle myself ;)', '숙모, 제 몸은 제가 지킬 수 있어요 ;)'),
              M('me', '09:41', '😉', '😉'),
            ],
          },
          {
            date: '2024-07-02',
            dow: '화',
            note: '정체 폭로 당일 아침',
            items: [
              M('them', '10:37', 'Is your Peter tingle going off because it’s time for you to do your laundry.', '피터 찌릿찌릿 감각 울리는 게 너 빨래할 시간 돼서 그런 거 아냐?'),
              M('them', '10:38', 'So, when are you going to bring MJ around?', '그건 그렇고, MJ는 언제 집에 데려올 거야?'),
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------ BETTY */
  {
    id: 'betty',
    contact: 'betty',
    unread: true,
    sections: [
      {
        era: '2024',
        label: '2024년 7월 2일 · 정체 폭로 당일',
        groups: [
          {
            date: '2024-07-02',
            dow: '화',
            note: '교내 방송국 앵커의 긴급 인터뷰 요청',
            items: [
              M('them', '16:10', 'omg peter, i cant believe it', '세상에 피터, 나 진짜 믿기지가 않아'),
              M('them', '16:11', 'are you going to be at school tomorrow?', '너 내일 학교 올 거야?'),
              M('them', '16:12', 'can i get an interview with you?', '나 너랑 인터뷰 좀 할 수 있을까?'),
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------ NED */
  {
    id: 'ned',
    contact: 'ned',
    sections: [
      {
        era: '2016',
        label: '2016년 홈커밍',
        groups: [
          {
            date: '2016-09-01',
            dow: '목',
            note: '2학년 1학기 개학일',
            items: [
              MISSED('ned-0901-missed', '15:40'),
              M('them', '16:00', "ms. warren wouldn't get off my back about you today", '오늘 워런 선생님이 너 어디 갔냐고 나 엄청 달달 볶았어'),
              M('them', '16:01', "if i tell her you're sick any more times, she's gonna start asking for doctor's notes", '여기서 한 번만 더 아프다고 하면 진단서 떼오라 하실걸'),
              M('me', '16:02', 'sorry man! things are a little crazy.', '미안 친구야! 상황이 좀 정신없네.'),
              M('me', '16:03', "maybe tell her i've got a family emergency next time?", '다음엔 집안에 급한 일 생겼다고 둘러대 주라?'),
              M('them', '16:04', '😒', '😒'),
            ],
          },
          {
            date: '2016-09-02',
            dow: '금',
            note: '학력 경시대회 모임 · 필수',
            items: [VM('ned-decathlon', '16:15')],
          },
          {
            date: '2016-09-03',
            dow: '토',
            items: [
              M('them', '16:00', 'thanks for leaving me hanging at the movies yesterday', '어제 영화관에 나 혼자 덩그러니 남겨둬서 고맙다'),
              M('them', '16:01', 'you know i hate going to movies alone', '나 혼자 영화 보는 거 극혐하는 거 알면서'),
              M('them', '16:02', 'you know the type of person who goes to movies alone?', '혼자 영화 보러 가는 사람이 어떤 부류인지 알아?'),
              M('them', '16:03', 'michelle', '미셸'),
              M('them', '16:04', 'know how i know?', '내가 어떻게 아냐고?'),
              M('them', '16:05', 'cuz she was also there. and saw me. and laughed.', '걔도 거기 와 있었거든. 나 보더니 비웃었어.'),
              M('them', '16:06', "you're buying me popcorn next time", '다음엔 팝콘 네가 사'),
              M('them', '16:07', 'AND JUNIOR MINTS', '주니어 민츠 초콜릿도'),
              M('me', '16:08', 'dude that blows', '야 진짜 미안하다'),
              M('me', '16:09', "i'm really sorry", '진짜 미안해'),
              M('me', '16:10', 'add gummi worms to the IOU', '구미웜 젤리도 외상 장부에 추가해 둬'),
              M('them', '16:11', 'YES. AND GUMMI WORMS', '좋아. 구미웜까지 확정'),
            ],
          },
          {
            date: '2016-09-07',
            dow: '수',
            note: '네드가 스파이더맨 정체를 알게 된 날',
            items: [
              M('them', '16:00', 'dude', '야'),
              M('them', '16:01', 'i need to tell you something...', '나 너한테 할 말 있어...'),
              M('them', '16:02', "i don't know how you're gonna react", '네가 어떻게 반응할지 모르겠는데'),
              M('me', '16:03', 'ok...', '어...'),
              M('me', '16:04', "what's up?", '뭔데?'),
              M('them', '16:05', 'i...killed a spider this morning', '나 오늘 아침에... 거미 한 마리 죽였어', {
                bold: true,
                callTrigger: 'ned-spider',
                hint: '탭하면 네드의 수신 전화',
              }),
              M('them', '16:06', "i don't know if you knew him", '혹시 네가 아는 애인지'),
              M('them', '16:07', 'or', '아니면'),
              M('them', '16:08', 'if you felt it somehow', '너한테 느낌이 전해졌는지 몰라서'),
              M('me', '16:09', 'for real??? lol', '진심이냐??? ㅋㅋㅋ'),
              M('them', '16:10', 'but i feel real bad', '근데 기분 진짜 찝찝해'),
              M('them', '16:11', "i'll never do it again", '다신 안 그럴게'),
            ],
          },
          {
            date: '2016-09-08',
            dow: '목',
            items: [VM('ned-party', '21:00')],
          },
          {
            date: '2016-09-09',
            dow: '금',
            items: [
              M('them', '16:00', 'So wahat are your powers exactly?', '그래서 네 능력이 정확히 뭐야?'),
              M('them', '16:01', 'Can you spit venom?', '독 뱉을 수 있어?'),
              M('them', '16:02', 'Can you summon an army of spiders?', '거미 군단 소환해?'),
              M('them', '16:03', 'Can you lay eggs?', '알 낳을 수 있어?'),
              M('me', '16:04', 'No, ned no', '아니, 네드 제발 아니야'),
              M('them', '16:05', 'Can I try on the suit?', '슈트 한 번만 입어봐도 돼?'),
              M('me', '16:06', 'Only if you stop asking questions.', '질문 그만하는 조건이면.'),
              M('them', '16:07', 'Bad Ass!', '개쩐다!'),
              M('them', '16:08', 'So when can I try it on???', '그래서 언제 입어볼 수 있는데???'),
              VM('ned-antman', '18:20'),
              VM('ned-suit', '21:10'),
            ],
          },
          {
            date: '2016-09-15',
            dow: '목',
            note: '워싱턴 D.C. 출발 전날',
            items: [VM('ned-voicemail', '19:45')],
          },
          {
            date: '2016-09-16',
            dow: '금',
            note: '워싱턴 D.C. 경시대회 당일',
            items: [
              M('them', '16:00', 'should i start talking with a british accent?', '나 영국 억양 쓰기 시작해 볼까?'),
              M('them', '16:01', 'i feel like all superheroes need a british guy in the chair', '모든 슈퍼히어로한텐 본부에서 서포트해 주는 영국인 조수가 필요한 법이잖아'),
              M('me', '16:02', 'please don’t! i have heard your british accent', '제발 그러지 마! 너 영국 억양 쓰는 거 들어봤거든'),
              M('me', '16:03', 'just be you man', '그냥 원래 너답게 해'),
              M('them', '16:04', 'BLIMELY SPIDAH-MAN!', '블라임리 스파이더맨!'),
              M('me', '16:05', 'No!', '하지 말라고!'),
            ],
          },
          {
            date: '2016-09-22',
            dow: '목',
            note: '홈커밍 댄스 전날',
            items: [
              M('them', '16:00', 'we need to make an appearance at the party', '우리 홈커밍 파티에 얼굴 비춰야 해'),
              M('them', '16:01', "spidey should too don't you think?", '스파이디도 와야 한다고 생각하지 않아?'),
              M('me', '16:02', 'no way man', '절대 안 되지'),
              M('them', '16:03', 'come on. it’s be huge!', '에이 왜 그래. 대박 날 텐데!'),
              M('them', '16:04', 'LEGENDARYYY', '전설이 되는 거라고!'),
              M('them', '16:05', 'yo', '야'),
              M('them', '16:06', 'liz just said she stil doesn’t have a date', '리즈 방금 파트너 아직 없다고 했어'),
              M('them', '16:07', 'did she say no or have you still not asked?', '차인 거야 아니면 아직 물어보지도 못한 거야?'),
              M('me', '16:08', 'i’ve been busy!!', '나 바빴단 말이야!!'),
              M('me', '16:09', 'and i’m nervous man!!', '그리고 긴장된다고!!'),
              M('me', '16:10', 'what if she says no?', '거절당하면 어떡해?'),
              M('them', '16:11', 'then i’ll ask her', '그럼 내가 신청할게'),
              M('them', '16:12', '😉', '😉'),
              M('them', '16:13', "ladies can’t resist The Ned", "숙녀들은 '더 네드'를 거부할 수 없지"),
              M('me', '16:14', 'dude… no', '야... 제발'),
              M('me', '16:15', 'never call yourself The Ned again', "다신 네 입으로 '더 네드'라고 부르지 마"),
              M('them', '16:16', 'just Do IT man', '그냥 질러버려 임마'),
              M('them', '16:17', 'sincerely,', '진심을 담아,'),
              M('them', '16:18', 'The Ned', "'더 네드'가"),
            ],
          },
          {
            date: '2016-09-28',
            dow: '수',
            note: '홈커밍 결전 및 에필로그 직후',
            items: [
              M('them', '16:00', 'dude', '야'),
              M('them', '16:01', 'i’ve got it', '나 좋은 생각 났어'),
              M('them', '16:02', 'ask liz to homecoming…', '리즈한테 파트너 신청을...'),
              M('them', '16:03', 'AS SPIDER-MAN', '스파이더맨 모습으로 했어야지!'),
              M('me', '16:04', 'i can’t do that!', '그걸 어떻게 해!'),
              M('them', '16:05', 'but you KNOW she’d say yes to him!!', '하지만 스파이더맨이면 100% 수락했을 거잖아!!'),
              M('me', '16:06', 'true…', '그렇긴 한데...'),
              M('me', '16:07', 'but then i’d have to go to the dance as spider-man', '그럼 댄스파티에도 스파이더맨으로 가야 하잖아'),
              M('them', '16:08', 'YES', '바로 그거지'),
              M('them', '16:09', 'EVEN BETTER', '그게 훨씬 쩔잖아'),
              M('them', '16:10', 'I’M GONNA ROLL UP TO HOMECOMING IN A LIMO', '리무진 타고 홈커밍 파티 등장하는 거였는데'),
              M('them', '16:11', 'REPUTATION MADE', '인생 최고 명성 각이었는데'),
            ],
          },
          {
            date: '2016-10-02',
            dow: '일',
            note: '새 폰 · 유명인 놀이',
            items: [
              M('them', '16:00', 'What is it like being famous but anonymous? Should I just tell everyone? What about just Liz?', '"아무도 모르는 유명인이 된 기분이 어때? 다 말해버릴까? 리즈한테만 말하는 건 어때?"'),
              M('me', '16:01', 'No, Ned. Absolutely not.', '"안 돼 네드, 절대 안 돼."'),
            ],
          },
          {
            date: '2016-10-03',
            dow: '월',
            note: '새 번호',
            items: [
              M('them', '16:00', 'This u?', '"너 맞지?"'),
              M('me', '16:00', 'New phone, who is this?', '"새 폰인데 누구세요?"'),
              M('them', '16:00', 'Secret agent Peter Parker, right?', '"비밀 요원 피터 파커 맞지?"'),
              M('me', '16:00', "It's Spider-Man. You know that.", '"스파이더-맨이거든 너도 알면서."'),
            ],
          },
          {
            date: '2016-10-08',
            dow: '토',
            note: '정체를 아는 유일한 친구',
            items: [
              M('them', '16:00', 'This u!?', '너 맞아?'),
              M('me', '16:01', "Dude it's not exactly safe to be talking about this stuff over text", '야, 문자로 이런 얘기하면 위험하다고'),
              M('them', '16:02', 'Not even a little bit?', '조금도 안 돼?'),
              M('me', '16:03', '...', '...'),
              M('them', '16:04', '🕷', '🕷'),
              M('them', '16:05', '🕸', '🕸'),
              M('them', '16:06', '🕷', '🕷'),
            ],
          },
        ],
      },
      {
        era: '2024',
        label: '2024년 파 프롬 홈 · 유럽 여행 전야 & 정체 폭로',
        groups: [
          {
            date: '2024-06-07',
            dow: '금',
            items: [
              M('them', '17:33', 'So, did you tell MJ yet?', '그래서, MJ한테 말했어?'),
              M('me', '17:34', 'About what?', '뭐에 대해서?'),
              M('them', '17:35', 'u know.', '알면서 그래.'),
              M('me', '17:36', 'it has not come up.', '말할 기회가 없었어.'),
              M('them', '17:37', '?!?!?!', '?!?!?!'),
              M('them', '17:38', 'This would be like the second thing I tell her.', '나라면 통성명하자마자 바로 두 번째로 말했을걸.'),
              M('them', '17:39', "Hey, I'm ned. I'm SPIDER-MAN.", '"안녕 난 네드고. 내가 스파이더맨이야."'),
              M('them', '17:40', 'typing that just felt so good.', '문자로 치기만 했는데도 기분 개쩐다.'),
            ],
          },
          {
            date: '2024-06-10',
            dow: '월',
            items: [
              M('them', '19:01', 'uomo Ragno', '우오모 라뇨'),
              M('me', '19:02', '?', '?'),
              M('them', '19:03', "i'm practicing my italian", '나 이탈리아어 연습 중이야'),
              M('me', '19:04', 'dove il bagno?', '도베 일 바뇨? / 화장실 어디예요?'),
              M('them', '19:05', 'one sec. translating.', '잠깐 번역기 돌리는 중.'),
              M('me', '19:06', 'you know "spiderman" but not "toilet."', '스파이더맨은 알면서 화장실은 모르네.'),
              M('them', '19:07', 'priorities', '우선순위의 차이지'),
            ],
          },
          {
            date: '2024-06-12',
            dow: '수',
            items: [
              M('them', '16:38', 'Betty is crazy smart.', '베티 진짜 미치도록 똑똑해.'),
              M('me', '16:39', '?', '?'),
              M('them', '16:40', 'She is so hyped on all these museums. She asked me what my favorite period was.', '유럽 박물관 투어에 완전 신났어. 나한테 좋아하는 사조가 뭐냐고 묻더라.'),
              M('me', '16:41', "So what'd you tell her?", '그래서 뭐라고 했는데?'),
              M('them', '16:42', 'I said Monet? But what if there are follow up questions?', '모네라고 했나? 근데 꼬리질문 들어오면 어떡해?'),
              M('me', '16:43', 'HE was an impressionist. You better just tell her.', '모네는 인상파야. 그냥 솔직히 털어놓는 게 나을걸.'),
              M('them', '16:44', 'I am a man of culture! Honesty could ruin this.', '난 교양 있는 남자라고! 솔직함이 다 망칠 수도 있어.'),
              M('me', '16:45', "She's cool. But she will figure it out and it will be worse.", '베티 착해. 근데 금방 들통나서 더 최악 될걸.'),
              M('them', '16:46', "I'm done.", '난 끝났어.'),
              M('them', '16:47', "I'm staying in Queens.", '나 그냥 퀸즈에 남을래.'),
            ],
          },
          {
            date: '2024-06-13',
            dow: '목',
            items: [
              M('them', '16:38', "what's up with you and MJ?", '너랑 MJ 무슨 사이야?'),
              M('me', '16:39', "i don't understand the question", '무슨 질문인지 이해를 못 하겠는데'),
              M('them', '16:40', "c'mon bro I'll tell you all about Betty if you tell me about MJ.", '에이 왜 그래. 너 MJ 얘기해 주면 나도 베티 얘기 다 해줄게.'),
              M('me', '16:41', "you know MJ. she's chill.", 'MJ 알잖아. 그냥 털털해.'),
              M('them', '16:42', 'are you guys like official?', '너희 사귀는 사이야 뭐야?'),
              M('me', '16:43', 'what does that even mean?!!?', '그게 대체 뭔 소리야?!!?'),
              M('them', '16:44', 'nevermind.', '됐다.'),
              M('them', '16:45', 'well, like maybe we could all hang together?', '아니 뭐, 다 같이 더블데이트라도 하면 좋잖아?'),
              M('me', '16:46', 'we do hang. every day.', '우리 매일 어울려 놀잖아.'),
              M('them', '16:47', 'you. are. the. worst.', '너. 진짜. 최악이다.'),
            ],
          },
          {
            date: '2024-06-15',
            dow: '토',
            note: '여행 짐 싸기 & 슈트 고민',
            items: [
              M('them', '21:31', "i'm bringing my own pillow", '나 내 베개 챙겨갈 거야'),
              M('me', '21:32', 'for real?', '진심이야?'),
              M('them', '21:33', 'bed bugs are serious man.', '베드버그는 심각한 문제라고 임마.'),
              M('me', '21:34', "where do you think we're sleeping?", '우리가 어디서 잘 거라고 생각하는 건데?'),
              M('them', '21:35', "i forgot. bug bites don't bother you.", '깜빡했네. 넌 벌레에 물려도 끄떡없지.'),
              M('them', '23:53', "I'm having a hard time fitting all my hats in my bag", '모자 다 챙기느라 가방이 안 닫혀'),
              M('me', '23:54', 'All? How many do you need?', '전부? 모자가 몇 개나 필요한데?'),
              M('them', '23:55', "it's not about need. it's my signature.", '필요의 문제가 아냐. 내 시그니처라고.'),
              M('them', '23:56', 'how is it going for you? Packing your "extra clothes"?', "너는 짐 잘 싸고 있어? '여벌 옷(슈트)'은 챙겼어?"),
              M('me', '23:57', "the suit's staying home this time.", '슈트는 이번에 집에 두고 갈 거야.'),
            ],
          },
          {
            date: '2024-06-16',
            dow: '일',
            note: '비행기 좌석',
            items: [
              M('them', '10:05', 'aisle or window', '복도석 vs 창가석'),
              M('me', '10:06', 'either?', '아무거나?'),
              M('them', '10:07', "cool i'll take aisle", '오키 난 복도석'),
              M('me', '10:08', "Who's in the middle?", '가운데 자리는 누구야?'),
              M('them', '10:09', 'MJ', 'MJ'),
              M('me', '10:10', 'for real?', '진짜로?'),
              M('them', '10:11', "no. there's no middle seat.", '아니. 가운데 자리 없는데.'),
              M('them', '10:12', 'we balling', '우리 개폼나네'),
              M('me', '10:13', 'in coach!', '이코노미석에서!'),
              M('them', '10:14', 'beats the bus!', '버스보단 낫잖아!'),
            ],
          },
          {
            date: '2024-07-02',
            dow: '화',
            note: '정체 폭로 · 타임스퀘어 전광판',
            items: [
              M('them', '15:58', 'yo, wyd', '야 뭐해'),
              M('me', '16:01', 'heading out to meet MJ', 'MJ 만나러 나가는 중'),
              M('them', '16:02', 'cool, catch u later', '오키 이따 봐'),
              M('them', '16:03', 'dudeee', '야야야'),
              M('them', '16:04', 'dudeeeeeee', '야아아아아아'),
              M('them', '16:05', 'DUDEEEE', '야 임마아아아아아악!'),
              M('them', '16:06', 'call me backkkkkkk', '당장 전화받아아아아아아악!'),
            ],
          },
        ],
      },
    ],
  },
]

/* ============================================================
   통화 기록 & 초 단위 자막 — 13건 + 2030년 DeWolff
   ============================================================ */
export const CALLS = [
  {
    id: 'ned-0901-missed',
    person: 'ned',
    kind: 'missed',
    date: '2016-09-01',
    dow: '목',
    time: '15:40',
    duration: 0,
    note: '수업 도중 사라진 피터에게 네드가 건 부재중 통화 (음성 없음 / 부재중 기록)',
    noteEn: 'Ned’s missed call to Peter, who vanished during class (no audio)',
    cues: [],
  },
  {
    id: 'mj-keys',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-02',
    dow: '금',
    time: '13:40',
    duration: 10.99,
    audio: 'mj-keys.mp3',
    note: '점심 식탁에 두고 간 열쇠를 챙겨두었다며 다른 행성에 사는 사람 같다는 미셸',
    noteEn: 'Michelle kept the keys he left at lunch — says he lives on another planet',
    cues: [
      { t: 0.3, s: 'MJ', en: 'Hey loser, it’s Michelle.', ko: '안녕 찌질이, 나 미셸.' },
      { t: 2.76, s: 'MJ', en: 'Ned gave me your number.', ko: 'Ned가 너 번호 알려줬어.' },
      { t: 4.24, s: 'MJ', en: 'I have your keys, your left them on the table at lunch today.', ko: '나한테 네 열쇠있어. 오늘 점심시간 식탁에 두고 갔더라.' },
      { t: 7.08, s: 'MJ', en: 'Hey, what’s your deal lately?', ko: '야, 너 요즘 왜 그러냐?' },
      { t: 8.38, s: 'MJ', en: 'it’s like you’ve been on a different planet.', ko: '마치 다른 행성에서 사는 사람 같아.' },
      { t: 9.68, s: 'MJ', en: 'anyway. Get it together.', ko: '아무튼. 정신 좀 차려.' },
    ],
  },
  {
    id: 'ned-decathlon',
    person: 'ned',
    kind: 'voicemail',
    date: '2016-09-02',
    dow: '금',
    time: '16:15',
    duration: 8.45,
    audio: 'ned-decathlon.mp3',
    note: '경시대회 모임 필수라며 복도에서 리즈가 찾고 있다고 재촉',
    noteEn: 'The meeting is mandatory, and Liz is looking for him in the hall',
    cues: [
      { t: 0.3, s: 'Ned', en: "Pete. I've texted you 3 times!", ko: '피트. 나 너한테 문자 3번이나 보냈어!' },
      { t: 2.5, s: 'Ned', en: 'The Decathlon meeting is mandatory today.', ko: '오늘 학력 경시대회 모임 무조건 참석해야 돼.' },
      { t: 4.4, s: 'Ned', en: 'Liz is out in the hall looking for you.', ko: '리즈가 복도에서 너 찾고 있단 말이야.' },
      { t: 6.56, s: 'Ned', en: 'Get over here man!', ko: '빨리 이쪽으로 와, 친구야!' },
    ],
  },
  {
    id: 'mj-mandatory',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-02',
    dow: '금',
    time: '16:20',
    duration: 11.02,
    audio: 'mj-mandatory.mp3',
    note: '해링턴 선생님이 모임 필수라고 했다며 서둘러 오라는 미셸',
    noteEn: 'Mr. Harrington says the meeting is mandatory — hurry, from Michelle',
    cues: [
      { t: 1.26, s: 'MJ', en: "Hey, it's Michelle. Again.", ko: '야, 나 미셸이야. 또 나야.' },
      { t: 3.8, s: 'MJ', en: 'Are you coming to the Decathlon meeting today because Mr. Harrington said that the meeting was mandatory', ko: '오늘 학력 경시대회 모임 올 거야? 해링턴 선생님이 오늘 모임 필수라고 하셨거든.' },
      { t: 8.26, s: 'MJ', en: 'so you should hurry up and get over here.', ko: '그러니까 서둘러서 이쪽으로 와.' },
    ],
  },
  {
    id: 'mj-notes',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-07',
    dow: '수',
    time: '15:50',
    duration: 5.6,
    note: '오늘 또 빠졌다며 필기 필요하면 알려달라는 미셸',
    noteEn: 'Skipped class again; she’ll share her notes if he wants them',
    cues: [
      { t: 0, s: 'MJ', en: 'Okay… you missed class again today.', ko: '야… 너 오늘 또 수업 빠졌더라.' },
      { t: 2.2, s: 'MJ', en: 'What’s up with you weirdo?', ko: '너 요즘 왜 그러냐, 이상한 녀석아?' },
      { t: 4.62, s: 'MJ', en: 'Let me know if you want my notes.', ko: '내 필기 필요하면 알려줘.' },
    ],
  },
  {
    id: 'ned-spider',
    person: 'ned',
    kind: 'incoming',
    date: '2016-09-07',
    dow: '수',
    time: '22:15',
    duration: 13.84,
    audio: 'ned-spider.mp3',
    note: '정체를 안 직후, 완전한 거미로 변신하는 것 아니냐며 슈퍼 의사에게 가보라는 네드',
    noteEn: 'Right after learning the truth, Ned wonders if he’ll turn into a full spider',
    cues: [
      { t: 0.3, s: 'Ned', en: 'Ok, sorry, last call.', ko: '아 맞다, 미안, 진짜 마지막 통화야.' },
      { t: 3.02, s: 'Ned', en: "But... do you think that over time, you'll transform into a full-blown spider?", ko: '근데... 시간이 지나면 너 진짜 완전한 거미로 변하는 거 아닐까?' },
      { t: 7.26, s: 'Ned', en: "I didn't really think about that until now, but maybe you need to get checked out by a super-doctor or something okay?", ko: '지금까지는 그 생각을 못해봤는데, 너 슈퍼 의사한테라도 가서 검사 한 번 받아봐야 되는 거 아니야?' },
      { t: 12.9, s: 'Ned', en: 'Uh, bye.', ko: '어... 그럼 끊어.' },
    ],
  },
  {
    id: 'ned-party',
    person: 'ned',
    kind: 'voicemail',
    date: '2016-09-08',
    dow: '목',
    time: '21:00',
    duration: 17.52,
    audio: 'ned-party.mp3',
    note: '토니 스타크 파티에 초대받으면 자기를 동반 1인(Plus 1)으로 데려가 달라는 네드',
    noteEn: 'If Tony Stark ever invites him, Ned wants to be the plus one',
    cues: [
      { t: 0.3, s: 'Ned', en: 'Hey Pete.', ko: '야 피트.' },
      { t: 1.88, s: 'Ned', en: 'So, do you think your superhero friends throw parties?', ko: '그, 네 슈퍼히어로 친구들도 파티 같은 거 열까?' },
      { t: 4.6, s: 'Ned', en: 'I would think so right?', ko: '당연히 열겠지, 그렇지?' },
      { t: 5.92, s: 'Ned', en: "I mean Tony Stark is the man, so he'd have to throw some awesome parties for his homies right?", ko: '내 말은, 토니 스타크가 완전 쩌는 사람이니까 친구들 불러서 엄청난 파티를 열 거 아니야, 맞지?' },
      { t: 11.48, s: 'Ned', en: 'Please.', ko: '제발.' },
      { t: 13.7, s: 'Ned', en: 'If he ever invites you...', ko: '혹시라도 그분이 너 초대하면...' },
      { t: 15.72, s: 'Ned', en: 'can I be your plus 1?', ko: '내가 네 동반 1인으로 같이 가도 될까?' },
    ],
  },
  {
    id: 'mj-absence',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-09',
    dow: '금',
    time: '16:45',
    duration: 7.9,
    audio: 'mj-absence.mp3',
    note: '2주 동안 3번 결석해서 워런 선생님이 네드를 들볶았다는 미셸의 경고',
    noteEn: 'Michelle’s warning: three absences in two weeks, and Ms. Warren grilled Ned',
    cues: [
      { t: 0.3, s: 'MJ', en: "That's like, what... 3 absences in 2 weeks?", ko: '그러니까 그게... 2주 동안 결석이 3번이던가?' },
      { t: 2.5, s: 'MJ', en: 'Ms. Warren was not happy today.', ko: '오늘 워런 선생님 엄청 뿔났어.' },
      { t: 4.3, s: 'MJ', en: 'She kinda grilled Ned about it.', ko: 'Ned한테 그 일로 좀 캐묻기도 하고.' },
      { t: 5.4, s: 'MJ', en: 'But uh, anyway... be there next time, dude.', ko: '근데 뭐... 아무튼 다음엔 꼭 와, 친구야.' },
    ],
  },
  {
    id: 'ned-antman',
    person: 'ned',
    kind: 'voicemail',
    date: '2016-09-09',
    dow: '금',
    time: '18:20',
    duration: 6.68,
    audio: 'ned-antman.mp3',
    note: '스파이더맨과 앤트맨 둘 다 곤충이니까 친척이냐고 묻는 네드',
    noteEn: 'Ned asks whether he and Ant-Man are relatives, since they’re both bugs',
    cues: [
      { t: 0.3, s: 'Ned', en: 'Hey since you and Ant-Man are both bugs, does that make you relatives?', ko: '야, 너랑 앤트맨 둘 다 벌레(곤충)니까 친척 같은 건가?' },
      { t: 4.72, s: 'Ned', en: 'Text me back.', ko: '답장해 줘.' },
    ],
  },
  {
    id: 'ned-suit',
    person: 'ned',
    kind: 'voicemail',
    date: '2016-09-09',
    dow: '금',
    time: '21:10',
    duration: 6.41,
    audio: 'ned-suit.mp3',
    note: '내일 밤 슈트를 빌려도 되냐고 묻는 네드의 음성사서함',
    noteEn: 'Ned’s voicemail asking to borrow the suit tomorrow night',
    cues: [
      { t: 0.3, s: 'Ned', en: "Dude, what if it's possible to borrow the suit like, tomorrow night?", ko: '야, 혹시 슈트를 내일 밤에 빌리는 거 가능할까?' },
      { t: 4.9, s: 'Ned', en: 'Let me know.', ko: '알려줘.' },
    ],
  },
  {
    id: 'mj-harrington',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-15',
    dow: '목',
    time: '16:05',
    duration: 10.4,
    audio: 'mj-harrington.mp3',
    note: '피터의 열정을 의심하는 해링턴 선생님이 자꾸 들볶는다며 직접 얘기하라는 미셸',
    noteEn: 'Mr. Harrington doubts his commitment and keeps nagging them',
    cues: [
      { t: 0.3, s: 'MJ', en: 'Hey, Mr. Harrington was asking me if I had seen you today.', ko: '야, 해링턴 선생님이 오늘 너 봤냐고 물어보시더라.' },
      { t: 3.76, s: 'MJ', en: "He's wondering if you're really committed to the Decathlon.", ko: '네가 학력 경시대회에 진짜 열정이 있는지가 의문이래.' },
      { t: 6.38, s: 'MJ', en: "So, you need talk to him 'cause he's been bugging me and Ned about it.", ko: '그러니까 네가 직접 가서 말씀드려. 자꾸 나랑 Ned를 못 살게 구니까.' },
    ],
  },
  {
    id: 'ned-voicemail',
    person: 'ned',
    kind: 'voicemail',
    date: '2016-09-15',
    dow: '목',
    time: '19:45',
    duration: 14.59,
    audio: 'ned-voicemail.mp3',
    note: '홈커밍 댄스 파티 결전 직전, 연락 두절된 피터를 애타게 찾는 네드의 음성 메시지',
    noteEn: 'Right before the homecoming fight, Ned desperately trying to reach Peter',
    cues: [
      { t: 0.3, s: 'Ned', en: "Pete you've been ignoring my texts and direct messages.", ko: '피트, 너 내 문자랑 디엠 계속 씹고 있잖아.' },
      { t: 3.5, s: 'Ned', en: 'Michelle was looking for you again after class.', ko: '수업 끝나고 미셸이 또 너 찾더라.' },
      { t: 5.02, s: 'Ned', en: "She was talking with Mr. Harrington and they're worried about your dedication to the Academic Decathlon.", ko: '해링턴 선생님이랑 얘기하던데, 네가 학력 경시대회에 열의가 없는 거 아니냐고 다들 걱정하셔.' },
      { t: 9.2, s: 'Ned', en: 'And honestly man, I am too.', ko: '솔직히 말해서 친구야, 나도 걱정돼.' },
      { t: 11.14, s: 'Ned', en: 'You know, I know you have a lot on your plate but we need you man!', ko: '있잖아, 너 바쁘고 할 일 많은 건 아는데 우리한테 네가 꼭 필요해!' },
      { t: 13.92, s: 'Ned', en: 'Call me back.', ko: '다시 전화해 줘.' },
    ],
  },
  {
    id: 'mj-projects',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-16',
    dow: '금',
    time: '15:50',
    duration: 11.44,
    audio: 'mj-projects.mp3',
    note: '걸어 다니는 뇌 수준이면 뭐하냐며, 조별 과제 피하지 말고 나오라는 미셸',
    noteEn: 'Being a walking brain is useless if he doesn’t show up for the group project',
    cues: [
      { t: 0.3, s: 'MJ', en: 'Hey.', ko: '야.' },
      { t: 1.04, s: 'MJ', en: 'Did you know people like you are the reason everyone hates group projects so much?', ko: '너 같은 사람들 때문에 다들 조별 과제를 그렇게 싫어하는 거 아냐?' },
      { t: 4.86, s: 'MJ', en: 'So stop dodging us.', ko: '그러니까 우리 피하는 거 이제 그만해.' },
      { t: 7.2, s: 'MJ', en: "I know you're like a walking brain, so it doesn't help if you don't show up.", ko: '네가 걸어 다니는 뇌 수준인 건 알겠는데, 나타나질 않으면 아무 소용이 없다고.' },
    ],
  },
  {
    id: 'mj-library',
    person: 'mj',
    kind: 'voicemail',
    date: '2016-09-19',
    dow: '월',
    time: '17:10',
    duration: 8.92,
    audio: 'mj-library.mp3',
    note: '도서관 밖에서 1시간째 폰 보는 척 기다렸다며 전화하라는 미셸',
    noteEn: 'She’s waited an hour outside the library pretending to check her phone',
    cues: [
      { t: 0.3, s: 'MJ', en: 'Okay Peter, where are you?', ko: '야 피터, 너 어디야?' },
      { t: 2.08, s: 'MJ', en: "I've been standing outside the library for almost an hour and I can only pretend to look at my phone for so long.", ko: '도서관 밖에서 거의 한 시간째 서 있는데, 휴대폰 보는 척하는 것도 이제 한계거든.' },
      { t: 7.66, s: 'MJ', en: 'Okay? Call me.', ko: '알겠어? 전화해.' },
    ],
  },
  {
    id: 'dewolff-2030',
    person: 'dewolff',
    kind: 'radio',
    date: '2030-06-25',
    dow: '화',
    time: '00:03',
    duration: 26,
    note: '경찰 무전 1WPR1 — 맨해튼 시가지 고속 추격전 및 총격전. 인근 자경단(스파이더맨)의 즉각 개입 요청.',
    noteEn: 'Police radio 1WPR1 — high-speed pursuit and shootout in Manhattan. Immediate vigilante assistance requested.',
    cues: [
      { t: 0.0, s: 'DeWolff', en: 'Spider. You on this frequency?', ko: '스파이더. 이 주파수 듣고 있나?' },
      { t: 2.5, s: 'Spider-Man', en: "Always, Captain. What's the fire?", ko: '언제나요, 경위님. 무슨 불이라도 났나요?' },
      { t: 5.0, s: 'DeWolff', en: '12th precinct just reported a 10-33 on 44th.', ko: '12번 관할구역에서 44번가 긴급 상황(10-33) 보고가 들어왔네.' },
      { t: 8.0, s: 'Spider-Man', en: "Fisk's men?", ko: '피스크(킹핀) 패거리인가요?' },
      { t: 10.0, s: 'DeWolff', en: 'Who else. Heavy artillery, moving east toward the river.', ko: '걔들 말고 누가 있겠나. 중화기를 싣고 강 동쪽으로 이동 중이야.' },
      { t: 13.5, s: 'DeWolff', en: 'You sound tired, kid. When was the last time you slept?', ko: '목소리가 피곤해 보이는데, 꼬마야. 마지막으로 잔 게 언제야?' },
      { t: 17.0, s: 'Spider-Man', en: 'Sleep is for people without a scanner, Captain.', ko: '수면은 경찰 무전기 없는 사람들이나 하는 거죠, 경위님.' },
      { t: 20.0, s: 'DeWolff', en: "Don't get cute. Intercept them before they reach the dock.", ko: '말대꾸 말고. 부두에 닿기 전에 가로채.' },
      { t: 23.0, s: 'Spider-Man', en: 'On my way.', ko: '지금 갑니다.' },
    ],
  },
]

export const getChat = (id) => CHATS.find((c) => c.id === id)
export const getCall = (id) => CALLS.find((c) => c.id === id)
export const callsFor = (year) => CALLS.filter((c) => c.date.startsWith(year))
export const isChatInEra = (chat, era) => chat.sections.some((s) => s.era === era)

export const chatLastTs = (chat, era) => {
  const sections = era === '2024' ? chat.sections : chat.sections.filter((s) => s.era === era)
  let best = ''
  sections.forEach((s) => {
    s.groups.forEach((g) => {
      const times = g.items.filter((i) => i.t).map((i) => i.t)
      const t = times.sort().slice(-1)[0] || '23:59'
      const ts = `${g.date} ${t}`
      if (ts > best) best = ts
    })
  })
  return best
}

export const chatPreview = (chat, era, lang) => {
  const sections = era === '2024' ? chat.sections : chat.sections.filter((s) => s.era === era)
  const groups = sections.flatMap((s) => s.groups)
  const g = groups[groups.length - 1]
  if (!g) return ''
  const last = g.items[g.items.length - 1]
  if (!last) return ''
  if (last.kind === 'vm') return lang === 'ko' ? '🎙 음성사서함' : '🎙 Voicemail'
  if (last.kind === 'missed') return lang === 'ko' ? '📞 부재중 전화' : '📞 Missed call'
  if (last.kind === 'summary') return last.text
  if (lang !== 'ko' && last.en) return last.en
  return last.ko
}
