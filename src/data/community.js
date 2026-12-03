/* Midtown School of Science & Technology — the student board.
   Every post keeps an English original and a Korean translation; comments use
   the same shape as the YouTube / Safari threads so CommentThread can render
   them unchanged (translate toggle, likes, replies).

   Two eras read this board:
   · 2016 — sophomore year, before the Snap (MIDTOWN_POSTS)
   · 2024 — July 2024, the week his name went public (MIDTOWN_POSTS_2024) */

export const MIDTOWN_POSTS = [
  {
    "id": "flash-parker",
    "tag": "Confessions",
    "author": "DJ_Flash",
    "handle": "@dj_flash",
    "anon": false,
    "hue": "#8a1c2b",
    "role": "Varsity · Decathlon",
    "agoEn": "2h",
    "agoKo": "2시간",
    "likes": 214,
    "titleEn": "Penis Parker strikes again",
    "titleKo": "피똥파커 또 헛소리함 ㅋㅋ",
    "bodyEn": [
      "So Parker told chem class his “internship at Stark Industries” is “classified.” Classified. The guy who fainted during the frog dissection.",
      "He wore a Stark lanyard today. A lanyard. I have a lanyard from my cousin’s wedding. It does not make me married.",
      "If you’re reading this Parker: bring the badge. Not a lanyard. The badge."
    ],
    "bodyKo": [
      "파커가 화학 시간에 자기 “스타크 인더스트리 인턴십”이 “기밀”이래 ㅋㅋ 기밀. 개구리 해부하다 기절한 애가.",
      "오늘 스타크 목걸이 차고 왔음. 목걸이. 나도 사촌 결혼식 목걸이 있는데 그렇다고 내가 결혼한 건 아님.",
      "파커야 이거 보고 있으면 배지 가져와라. 목걸이 말고. 배지."
    ],
    "comments": [
      {
        "user": "@nedleeds",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 96,
        "hue": "#3b5b8c",
        "en": "he actually has one though. I saw the lab. there was a chair with his name on it",
        "ko": "걔 진짜 있음. 나 연구실 봤어. 거기 걔 이름 붙은 의자도 있었음",
        "replies": [
          {
            "user": "@dj_flash",
            "agoEn": "1h",
            "agoKo": "1시간 전",
            "likes": 41,
            "hue": "#8a1c2b",
            "en": "sure Ned. and I’m the pope",
            "ko": "그래 네드. 그리고 나는 교황임"
          },
          {
            "user": "@nedleeds",
            "agoEn": "58m",
            "agoKo": "58분 전",
            "likes": 77,
            "hue": "#3b5b8c",
            "en": "you’re not even catholic",
            "ko": "너 가톨릭도 아니잖아"
          }
        ]
      },
      {
        "user": "@bettybrant",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 132,
        "hue": "#7a3a5a",
        "en": "leave him alone flash. you asked him to get you a badge literally last month",
        "ko": "플래시 그만해. 지난달에 네가 배지 좀 구해달라고 했잖아",
        "replies": [
          {
            "user": "@dj_flash",
            "agoEn": "55m",
            "agoKo": "55분 전",
            "likes": 18,
            "hue": "#8a1c2b",
            "en": "that was a joke",
            "ko": "그건 농담이었음"
          }
        ]
      },
      {
        "user": "@liz_allan",
        "agoEn": "48m",
        "agoKo": "48분 전",
        "likes": 88,
        "hue": "#5a3a7a",
        "en": "flash you literally made a lanyard for spirit week",
        "ko": "플래시 너 스피릿 위크 때 목걸이 직접 만들었잖아"
      },
      {
        "user": "@michelle_j",
        "agoEn": "31m",
        "agoKo": "31분 전",
        "likes": 205,
        "hue": "#2f5a3a",
        "en": "this thread is why I sit in the back",
        "ko": "이 스레드 때문에 내가 맨 뒤에 앉는 거임"
      },
      {
        "user": "@anon_4412",
        "agoEn": "12m",
        "agoKo": "12분 전",
        "likes": 24,
        "hue": "#6a6a72",
        "en": "the lanyard thing is real, my cousin works there and got one",
        "ko": "목걸이 진짜임. 우리 사촌 거기서 일하는데 받았음"
      },
      {
        "user": "@art_room_kid",
        "agoEn": "42m",
        "agoKo": "42분 전",
        "likes": 31,
        "hue": "#5a3a7a",
        "en": "the lanyard-from-a-wedding defence is genuinely the funniest thing I have read on this board",
        "ko": "결혼식 목걸이 변명이 이 게시판에서 읽은 가장 웃긴 글임"
      },
      {
        "user": "@chem_lab_partner",
        "agoEn": "28m",
        "agoKo": "28분 전",
        "likes": 64,
        "hue": "#2f6a7a",
        "en": "I sit next to him in chem. he did not faint during the dissection, he left early. there is a difference",
        "ko": "화학 시간에 옆자리임. 해부 때 기절한 게 아니라 일찍 나간 거임. 차이가 있음",
        "replies": [
          {
            "user": "@dj_flash",
            "agoEn": "20m",
            "agoKo": "20분 전",
            "likes": 12,
            "hue": "#8a1c2b",
            "en": "leaving early is worse",
            "ko": "일찍 나가는 게 더 나쁨"
          }
        ]
      },
      {
        "user": "@mom_of_two",
        "agoEn": "15m",
        "agoKo": "15분 전",
        "likes": 45,
        "hue": "#7a3a5a",
        "en": "Flash, you asked me for a lanyard last week. saying this with love",
        "ko": "플래시, 지난주에 나한테 목걸이 달라고 했잖아. 사랑 담아 말함"
      },
      {
        "user": "@anon_0921",
        "agoEn": "8m",
        "agoKo": "8분 전",
        "likes": 27,
        "hue": "#6a6a72",
        "en": "this thread is 90% people who have never had an internship arguing about internships",
        "ko": "이 스레드 90%가 인턴 해본 적 없는 사람들의 인턴 논쟁임"
      },
      {
        "user": "@sophomore_sleepy",
        "agoEn": "18m",
        "agoKo": "18분 전",
        "likes": 44,
        "hue": "#3b5b8c",
        "en": "someone summarize this thread before 4th period starts",
        "ko": "4교시 시작하기 전에 이 글 누가 3줄 요약 좀"
      },
      {
        "user": "@hallway_locker_12",
        "agoEn": "25m",
        "agoKo": "25분 전",
        "likes": 62,
        "hue": "#5a3a7a",
        "en": "I love how Midtown rumors move faster than the Wi-Fi here",
        "ko": "미드타운 소문이 학교 와이파이보다 빠른 게 너무 웃김",
        "replies": [
          {
            "user": "@tech_club_vp",
            "agoEn": "19m",
            "agoKo": "19분 전",
            "en": "literally anything moves faster than the school Wi-Fi",
            "ko": "솔직히 학교 와이파이보다 느린 게 없음",
            "likes": 29,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@anon_8831",
        "agoEn": "38m",
        "agoKo": "38분 전",
        "likes": 19,
        "hue": "#6a6a72",
        "en": "focus on the calc quiz tomorrow people 💀",
        "ko": "얘들아 내일 미적분 쪽지시험이나 신경 써 💀"
      },
      {
        "user": "@band_room_regular",
        "agoEn": "50m",
        "agoKo": "50분 전",
        "likes": 37,
        "hue": "#7a4a2a",
        "en": "half the school is in this comment section instead of doing bio homework",
        "ko": "전교생 절반이 생물 숙제 안 하고 이 댓글창에 상주 중"
      }
    ]
  },
  {
    "id": "liz-boyfriend",
    "tag": "Confessions",
    "author": "Anonymous",
    "handle": "@anon_0417",
    "anon": true,
    "hue": "#6a6a72",
    "role": "Anonymous",
    "agoEn": "5h",
    "agoKo": "5시간",
    "likes": 341,
    "titleEn": "Does Liz Allan have a boyfriend?? Asking for a friend",
    "titleKo": "익명) 리즈 앨런 남친 있음?? 친구가 궁금해해서",
    "bodyEn": [
      "No reason. Just wondering. For a friend. Who is definitely not me.",
      "She sat with someone at homecoming and they were laughing at something on a phone for like twenty minutes. That’s all I’m saying."
    ],
    "bodyKo": [
      "이유는 없음. 그냥 궁금함. 친구가. 절대 나 아님.",
      "홈커밍 때 누군가랑 앉아 있었는데 핸드폰 보면서 20분 넘게 웃고 있었음. 나는 그냥 그것만 말하는 거임."
    ],
    "comments": [
      {
        "user": "@dj_flash",
        "agoEn": "5h",
        "agoKo": "5시간 전",
        "likes": 156,
        "hue": "#8a1c2b",
        "en": "she’s single. source: me",
        "ko": "걔 싱글임. 출처: 나",
        "replies": [
          {
            "user": "@bettybrant",
            "agoEn": "5h",
            "agoKo": "5시간 전",
            "likes": 210,
            "hue": "#7a3a5a",
            "en": "source: delusion",
            "ko": "출처: 망상"
          },
          {
            "user": "@dj_flash",
            "agoEn": "4h",
            "agoKo": "4시간 전",
            "likes": 39,
            "hue": "#8a1c2b",
            "en": "betty why are you like this",
            "ko": "베티 너 왜 이러는 거야"
          }
        ]
      },
      {
        "user": "@liz_allan",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 402,
        "hue": "#5a3a7a",
        "en": "why is my name in this thread. I can see this. we all go here",
        "ko": "왜 내 이름이 여기 있음. 나 이거 다 보임. 우리 다 같은 학교잖아"
      },
      {
        "user": "@anon_2201",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 61,
        "hue": "#6a6a72",
        "en": "she went to homecoming with someone. saw them by the punch table",
        "ko": "홈커밍 때 누군가랑 같이 왔음. 펀치 테이블 옆에서 봤음",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "3h",
            "agoKo": "3시간 전",
            "likes": 174,
            "hue": "#2f5a3a",
            "en": "that was three years ago bro. the punch is still there too",
            "ko": "그거 3년 전임. 펀치도 아직 거기 있음"
          }
        ]
      },
      {
        "user": "@michelle_j",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 233,
        "hue": "#2f5a3a",
        "en": "this is a public forum and we are all going to nationals together",
        "ko": "여기 공개 게시판이고 우리 다 같이 전국대회 가는 사이고"
      },
      {
        "user": "@homecoming_dj",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 88,
        "hue": "#3a4a6a",
        "en": "I DJ’d that dance. they were laughing at a phone for eighteen minutes. I counted",
        "ko": "그 댄스 DJ 했음. 폰 보면서 18분 웃었음. 세고 있었음"
      },
      {
        "user": "@anon_3391",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 34,
        "hue": "#6a6a72",
        "en": "asking for a friend on a board that everyone can read is the most honest thing here",
        "ko": "모두가 읽는 게시판에서 친구가 궁금해한다는 게 여기서 제일 정직함"
      },
      {
        "user": "@liz_allan",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 512,
        "hue": "#5a3a7a",
        "en": "please stop guessing. he was a nice guy and it did not work out. that is the story",
        "ko": "추측 좀 그만해. 좋은 애였고 잘 안 됐음. 그게 다임",
        "replies": [
          {
            "user": "@dj_flash",
            "agoEn": "2h",
            "agoKo": "2시간 전",
            "likes": 41,
            "hue": "#8a1c2b",
            "en": "so there was a guy",
            "ko": "그럼 있었네"
          }
        ]
      },
      {
        "user": "@guidance_office",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 120,
        "hue": "#3a5a7a",
        "en": "reminder that this board is public and staff can read it. and we do",
        "ko": "이 게시판은 공개고 선생님들도 읽을 수 있음. 그리고 우리는 읽음"
      },
      {
        "user": "@sophomore_sleepy",
        "agoEn": "18m",
        "agoKo": "18분 전",
        "likes": 44,
        "hue": "#3b5b8c",
        "en": "someone summarize this thread before 4th period starts",
        "ko": "4교시 시작하기 전에 이 글 누가 3줄 요약 좀"
      },
      {
        "user": "@hallway_locker_12",
        "agoEn": "25m",
        "agoKo": "25분 전",
        "likes": 62,
        "hue": "#5a3a7a",
        "en": "I love how Midtown rumors move faster than the Wi-Fi here",
        "ko": "미드타운 소문이 학교 와이파이보다 빠른 게 너무 웃김",
        "replies": [
          {
            "user": "@tech_club_vp",
            "agoEn": "19m",
            "agoKo": "19분 전",
            "en": "literally anything moves faster than the school Wi-Fi",
            "ko": "솔직히 학교 와이파이보다 느린 게 없음",
            "likes": 29,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@anon_8831",
        "agoEn": "38m",
        "agoKo": "38분 전",
        "likes": 19,
        "hue": "#6a6a72",
        "en": "focus on the calc quiz tomorrow people 💀",
        "ko": "얘들아 내일 미적분 쪽지시험이나 신경 써 💀"
      },
      {
        "user": "@band_room_regular",
        "agoEn": "50m",
        "agoKo": "50분 전",
        "likes": 37,
        "hue": "#7a4a2a",
        "en": "half the school is in this comment section instead of doing bio homework",
        "ko": "전교생 절반이 생물 숙제 안 하고 이 댓글창에 상주 중"
      }
    ]
  },
  {
    "id": "mj-france",
    "tag": "Repost",
    "author": "michelle_j",
    "handle": "@michelle_j",
    "anon": false,
    "hue": "#2f5a3a",
    "role": "Decathlon",
    "agoEn": "7h",
    "agoKo": "7시간",
    "likes": 97,
    "titleEn": "[Repost] The Washington Monument was built by slaves and the French gave us the Statue of Liberty so we’d forget. Wake up sheeple",
    "titleKo": "[리포스트] 워싱턴 기념탑은 노예가 지었고 프랑스는 우리가 잊게 하려고 자유의 여신상을 줬다. 정신 차려 얘들아",
    "bodyEn": [
      "Reposting because nobody in fourth period government wanted to talk about it.",
      "Also: the Eiffel Tower and the Washington Monument are the same shape. France has been playing the long game since 1886. Do your own research. Or don’t. I’m not your mom."
    ],
    "bodyKo": [
      "4교시 정부 시간에 아무도 얘기 안 하길래 리포스트함.",
      "그리고 에펠탑이랑 워싱턴 기념탑 모양 똑같은 거 봤냐. 프랑스는 1886년부터 장기전 중임. 알아서 찾아봐. 아니면 말고. 나는 너희 엄마 아님."
    ],
    "comments": [
      {
        "user": "@dj_flash",
        "agoEn": "6h",
        "agoKo": "6시간 전",
        "likes": 44,
        "hue": "#8a1c2b",
        "en": "MJ what does this mean",
        "ko": "MJ 이게 무슨 뜻임"
      },
      {
        "user": "@michelle_j",
        "agoEn": "6h",
        "agoKo": "6시간 전",
        "likes": 188,
        "hue": "#2f5a3a",
        "en": "it means read a book flash",
        "ko": "책 읽으라는 뜻임 플래시",
        "replies": [
          {
            "user": "@dj_flash",
            "agoEn": "5h",
            "agoKo": "5시간 전",
            "likes": 52,
            "hue": "#8a1c2b",
            "en": "I read. I read the back of the cereal box every morning",
            "ko": "나 책 읽음. 매일 아침 시리얼 상자 뒷면 읽음"
          }
        ]
      },
      {
        "user": "@bettybrant",
        "agoEn": "5h",
        "agoKo": "5시간 전",
        "likes": 73,
        "hue": "#7a3a5a",
        "en": "I genuinely can’t tell if this is a joke",
        "ko": "진심으로 이게 농담인지 모르겠음"
      },
      {
        "user": "@queens_kidd",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 35,
        "hue": "#2f6a7a",
        "en": "the French thing is a bit much. the rest is literally in the textbook",
        "ko": "프랑스 얘기는 좀 과한데. 나머지는 교과서에 진짜 나옴"
      },
      {
        "user": "@anon_1107",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 58,
        "hue": "#6a6a72",
        "en": "she’s right though. look at the statues. look at them",
        "ko": "그래도 맞는 말임. 동상들 봐. 봐보라고"
      },
      {
        "user": "@history_teacher_mhs",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 76,
        "hue": "#3a5a4a",
        "en": "the Eiffel Tower thing is a coincidence and the Washington Monument thing is in the textbook. both can be true",
        "ko": "에펠탑 얘기는 우연이고 워싱턴 기념탑 얘기는 교과서에 있음. 둘 다 사실일 수 있음"
      },
      {
        "user": "@anon_6620",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 52,
        "hue": "#6a6a72",
        "en": "MJ posting this at 2 a.m. is the most MJ thing",
        "ko": "새벽 2시에 이걸 올리는 게 제일 MJ다움"
      },
      {
        "user": "@debate_team_captain",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 38,
        "hue": "#3a4a6a",
        "en": "I would take this into a round. nobody would know how to answer it. that is the point",
        "ko": "토론에서 이걸 들고 나가면 다들 답을 못 함. 그게 핵심임"
      },
      {
        "user": "@sophomore_sleepy",
        "agoEn": "18m",
        "agoKo": "18분 전",
        "likes": 44,
        "hue": "#3b5b8c",
        "en": "someone summarize this thread before 4th period starts",
        "ko": "4교시 시작하기 전에 이 글 누가 3줄 요약 좀"
      },
      {
        "user": "@hallway_locker_12",
        "agoEn": "25m",
        "agoKo": "25분 전",
        "likes": 62,
        "hue": "#5a3a7a",
        "en": "I love how Midtown rumors move faster than the Wi-Fi here",
        "ko": "미드타운 소문이 학교 와이파이보다 빠른 게 너무 웃김",
        "replies": [
          {
            "user": "@tech_club_vp",
            "agoEn": "19m",
            "agoKo": "19분 전",
            "en": "literally anything moves faster than the school Wi-Fi",
            "ko": "솔직히 학교 와이파이보다 느린 게 없음",
            "likes": 29,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@anon_8831",
        "agoEn": "38m",
        "agoKo": "38분 전",
        "likes": 19,
        "hue": "#6a6a72",
        "en": "focus on the calc quiz tomorrow people 💀",
        "ko": "얘들아 내일 미적분 쪽지시험이나 신경 써 💀"
      },
      {
        "user": "@band_room_regular",
        "agoEn": "50m",
        "agoKo": "50분 전",
        "likes": 37,
        "hue": "#7a4a2a",
        "en": "half the school is in this comment section instead of doing bio homework",
        "ko": "전교생 절반이 생물 숙제 안 하고 이 댓글창에 상주 중"
      }
    ]
  },
  {
    "id": "lunch",
    "tag": "School",
    "author": "Anonymous",
    "handle": "@anon_8830",
    "anon": true,
    "hue": "#6a6a72",
    "role": "Anonymous",
    "agoEn": "9h",
    "agoKo": "9시간",
    "likes": 176,
    "titleEn": "What’s for lunch today?",
    "titleKo": "오늘 급식 뭐 나옴?",
    "bodyEn": [
      "The menu board says “chicken surprise.” The surprise had better not be more chicken.",
      "Also whoever keeps writing “tater tots” on the board when it’s clearly fries: I know what you did."
    ],
    "bodyKo": [
      "식단표에 “치킨 서프라이즈”라고 적혀 있음. 서프라이즈가 치킨 또 나오는 거면 진짜.",
      "그리고 분명 감자인데 칠판에 “해시브라운”이라고 쓰는 사람: 너 한 거 나 알아."
    ],
    "comments": [
      {
        "user": "@nedleeds",
        "agoEn": "8h",
        "agoKo": "8시간 전",
        "likes": 122,
        "hue": "#3b5b8c",
        "en": "it’s always chicken. it has never once been a surprise",
        "ko": "항상 치킨임. 한 번도 서프라이즈였던 적 없음"
      },
      {
        "user": "@bettybrant",
        "agoEn": "8h",
        "agoKo": "8시간 전",
        "likes": 90,
        "hue": "#7a3a5a",
        "en": "tater tots are back. I have this on good authority",
        "ko": "해시브라운 돌아옴. 나 이거 확실한 출처 있음"
      },
      {
        "user": "@dj_flash",
        "agoEn": "7h",
        "agoKo": "7시간 전",
        "likes": 31,
        "hue": "#8a1c2b",
        "en": "off campus. who’s coming",
        "ko": "교외로 나감. 누구 올 사람",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "7h",
            "agoKo": "7시간 전",
            "likes": 84,
            "hue": "#2f5a3a",
            "en": "you’re asking the anonymous lunch thread. nobody here has a car",
            "ko": "익명 급식 스레드에 물어보는 거임. 여기 차 있는 사람 없음"
          }
        ]
      },
      {
        "user": "@anon_2003",
        "agoEn": "6h",
        "agoKo": "6시간 전",
        "likes": 67,
        "hue": "#6a6a72",
        "en": "the surprise is that we still eat it",
        "ko": "서프라이즈는 우리가 아직도 그걸 먹는다는 거임"
      },
      {
        "user": "@cafeteria_worker",
        "agoEn": "6h",
        "agoKo": "6시간 전",
        "likes": 210,
        "hue": "#7a4a2a",
        "en": "it is chicken. it has been chicken since September. please stop asking",
        "ko": "치킨임. 9월부터 계속 치킨임. 그만 물어봐"
      },
      {
        "user": "@anon_4471",
        "agoEn": "5h",
        "agoKo": "5시간 전",
        "likes": 47,
        "hue": "#6a6a72",
        "en": "the surprise is the spelling. it says “chiken surprise” again",
        "ko": "서프라이즈는 철자임. 또 “chiken surprise”라고 써 있음"
      },
      {
        "user": "@line_leader_2",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 95,
        "hue": "#3a5a4a",
        "en": "tater tots came back for one day and the line was out the door. one day",
        "ko": "해시브라운이 하루 돌아왔는데 줄이 문 밖까지였음. 하루"
      },
      {
        "user": "@anon_9910",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 33,
        "hue": "#6a6a72",
        "en": "off campus is a two-block walk and a suspension. worth it",
        "ko": "교외는 두 블록 걸어서 정학임. 그럴 만함"
      },
      {
        "user": "@sophomore_sleepy",
        "agoEn": "18m",
        "agoKo": "18분 전",
        "likes": 44,
        "hue": "#3b5b8c",
        "en": "someone summarize this thread before 4th period starts",
        "ko": "4교시 시작하기 전에 이 글 누가 3줄 요약 좀"
      },
      {
        "user": "@hallway_locker_12",
        "agoEn": "25m",
        "agoKo": "25분 전",
        "likes": 62,
        "hue": "#5a3a7a",
        "en": "I love how Midtown rumors move faster than the Wi-Fi here",
        "ko": "미드타운 소문이 학교 와이파이보다 빠른 게 너무 웃김",
        "replies": [
          {
            "user": "@tech_club_vp",
            "agoEn": "19m",
            "agoKo": "19분 전",
            "en": "literally anything moves faster than the school Wi-Fi",
            "ko": "솔직히 학교 와이파이보다 느린 게 없음",
            "likes": 29,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@anon_8831",
        "agoEn": "38m",
        "agoKo": "38분 전",
        "likes": 19,
        "hue": "#6a6a72",
        "en": "focus on the calc quiz tomorrow people 💀",
        "ko": "얘들아 내일 미적분 쪽지시험이나 신경 써 💀"
      },
      {
        "user": "@band_room_regular",
        "agoEn": "50m",
        "agoKo": "50분 전",
        "likes": 37,
        "hue": "#7a4a2a",
        "en": "half the school is in this comment section instead of doing bio homework",
        "ko": "전교생 절반이 생물 숙제 안 하고 이 댓글창에 상주 중"
      }
    ]
  },
  {
    "id": "decathlon",
    "tag": "Clubs",
    "author": "Academic Decathlon",
    "handle": "@midtown_decathlon",
    "anon": false,
    "hue": "#3a5a80",
    "role": "Club account",
    "agoEn": "1d",
    "agoKo": "1일",
    "likes": 58,
    "titleEn": "When is the Nationals decathlon trip? Need to tell my mom",
    "titleKo": "학력 경시대회 전국대회 날짜 언제임? 엄마한테 말해야 됨",
    "bodyEn": [
      "Mr. Harrington said “soon” three weeks ago. My mom is asking for dates and a permission slip that does not exist.",
      "If anyone has the actual schedule, please post it. I will owe you a tater tot."
    ],
    "bodyKo": [
      "해링턴 쌤이 3주 전에 “곧”이라고만 했음. 엄마는 날짜랑 동의서를 달라고 하는데 그런 서류가 없음.",
      "진짜 일정 아는 사람 있으면 좀 올려줘. 해시브라운 하나 빚질게."
    ],
    "comments": [
      {
        "user": "@nedleeds",
        "agoEn": "1d",
        "agoKo": "1일 전",
        "likes": 74,
        "hue": "#3b5b8c",
        "en": "he also said we were “a lock” for nationals and then we came third",
        "ko": "걔 우리가 전국대회 “확정”이라고도 했는데 우리 3등 했음"
      },
      {
        "user": "@liz_allan",
        "agoEn": "22h",
        "agoKo": "22시간 전",
        "likes": 51,
        "hue": "#5a3a7a",
        "en": "I asked him. he said to check the syllabus. there is no syllabus.",
        "ko": "나 물어봤음. 강의계획서 보라고 함. 강의계획서 없음.",
        "replies": [
          {
            "user": "@bettybrant",
            "agoEn": "21h",
            "agoKo": "21시간 전",
            "likes": 63,
            "hue": "#7a3a5a",
            "en": "my mom called the office. they also said soon",
            "ko": "우리 엄마가 사무실에 전화했는데 거기도 곧이라고 했대"
          }
        ]
      },
      {
        "user": "@anon_5501",
        "agoEn": "15h",
        "agoKo": "15시간 전",
        "likes": 88,
        "hue": "#6a6a72",
        "en": "we’re not going are we",
        "ko": "우리 안 가는 거지?"
      },
      {
        "user": "@michelle_j",
        "agoEn": "12h",
        "agoKo": "12시간 전",
        "likes": 140,
        "hue": "#2f5a3a",
        "en": "we’re going. we’ll just find out the day before, like always",
        "ko": "감. 그냥 항상 그랬던 것처럼 하루 전에 알게 될 뿐임"
      },
      {
        "user": "@harrington_apology",
        "agoEn": "20h",
        "agoKo": "20시간 전",
        "likes": 62,
        "hue": "#3a5a7a",
        "en": "Mr. Harrington will read this and say “soon” in person. that is his whole system",
        "ko": "해링턴 쌤이 이거 읽고 직접 “곧”이라고 말하실 거임. 그게 시스템 전부임"
      },
      {
        "user": "@perm_slip_parent",
        "agoEn": "18h",
        "agoKo": "18시간 전",
        "likes": 84,
        "hue": "#7a3a5a",
        "en": "I am a parent. three weeks ago I was told “soon” too",
        "ko": "저는 학부모입니다. 3주 전에 저도 “곧”이라는 말을 들었어요",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "15h",
            "agoKo": "15시간 전",
            "likes": 130,
            "hue": "#2f5a3a",
            "en": "we know. we are all in the same group chat now",
            "ko": "알아요. 이제 다 같은 단체 채팅방임"
          }
        ]
      },
      {
        "user": "@bus_signup",
        "agoEn": "12h",
        "agoKo": "12시간 전",
        "likes": 29,
        "hue": "#3a4a6a",
        "en": "if we go, I am not sitting at the back again. that is my only condition",
        "ko": "가면 나는 다시 맨 뒤에 안 앉음. 그게 유일한 조건임"
      },
      {
        "user": "@anon_7734",
        "agoEn": "9h",
        "agoKo": "9시간 전",
        "likes": 41,
        "hue": "#6a6a72",
        "en": "the permission slip does not exist. the trip does not exist. we are all going on the same fake trip",
        "ko": "동의서도 없고 여행도 없음. 다 같이 없는 여행 가는 중임"
      },
      {
        "user": "@sophomore_sleepy",
        "agoEn": "18m",
        "agoKo": "18분 전",
        "likes": 44,
        "hue": "#3b5b8c",
        "en": "someone summarize this thread before 4th period starts",
        "ko": "4교시 시작하기 전에 이 글 누가 3줄 요약 좀"
      },
      {
        "user": "@hallway_locker_12",
        "agoEn": "25m",
        "agoKo": "25분 전",
        "likes": 62,
        "hue": "#5a3a7a",
        "en": "I love how Midtown rumors move faster than the Wi-Fi here",
        "ko": "미드타운 소문이 학교 와이파이보다 빠른 게 너무 웃김",
        "replies": [
          {
            "user": "@tech_club_vp",
            "agoEn": "19m",
            "agoKo": "19분 전",
            "en": "literally anything moves faster than the school Wi-Fi",
            "ko": "솔직히 학교 와이파이보다 느린 게 없음",
            "likes": 29,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@anon_8831",
        "agoEn": "38m",
        "agoKo": "38분 전",
        "likes": 19,
        "hue": "#6a6a72",
        "en": "focus on the calc quiz tomorrow people 💀",
        "ko": "얘들아 내일 미적분 쪽지시험이나 신경 써 💀"
      },
      {
        "user": "@band_room_regular",
        "agoEn": "50m",
        "agoKo": "50분 전",
        "likes": 37,
        "hue": "#7a4a2a",
        "en": "half the school is in this comment section instead of doing bio homework",
        "ko": "전교생 절반이 생물 숙제 안 하고 이 댓글창에 상주 중"
      }
    ]
  },
  {
    "id": "fmk",
    "tag": "Games",
    "author": "queens_kidd",
    "handle": "@queens_kidd",
    "anon": false,
    "hue": "#2f6a7a",
    "role": "Sophomore",
    "agoEn": "2d",
    "agoKo": "2일",
    "likes": 389,
    "titleEn": "FMK: Tony Stark, Thor, Spider-Man — go",
    "titleKo": "메리퍽: 아이언맨, 토르, 스파이더맨 — 골라봐",
    "bodyEn": [
      "Rules are rules. One to marry, one to… you know, one to kill. Defend your answer like it’s the essay portion of the decathlon.",
      "No “I refuse to answer” this time. We all saw what happened last time."
    ],
    "bodyKo": [
      "규칙은 규칙임. 하나는 결혼, 하나는 뭐… 알지, 하나는 죽이기. 경시대회 논술 답안 쓰듯 근거를 대라.",
      "이번엔 “난 안 고름” 금지. 지난번에 무슨 일 났는지 다들 봤잖아."
    ],
    "comments": [
      {
        "user": "@bettybrant",
        "agoEn": "2d",
        "agoKo": "2일 전",
        "likes": 312,
        "hue": "#7a3a5a",
        "en": "I actually like Spider-Man tbh. marry.",
        "ko": "난 솔직히 스파이더맨이 좋음 ㅋㅋ 결혼.",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "2d",
            "agoKo": "2일 전",
            "likes": 247,
            "hue": "#2f5a3a",
            "en": "you would marry a guy who swings around in a onesie",
            "ko": "넌 원피스 입고 그네 타고 다니는 사람이랑 결혼하겠다는 거임"
          },
          {
            "user": "@bettybrant",
            "agoEn": "1d",
            "agoKo": "1일 전",
            "likes": 156,
            "hue": "#7a3a5a",
            "en": "he saves people. your guy sells phones",
            "ko": "그 사람은 사람을 살림. 네 사람은 핸드폰 팜"
          }
        ]
      },
      {
        "user": "@liz_allan",
        "agoEn": "2d",
        "agoKo": "2일 전",
        "likes": 198,
        "hue": "#5a3a7a",
        "en": "Tony Stark has money. I’m not proud of my answer.",
        "ko": "토니 스타크는 돈이 많음. 내 답이 자랑스럽진 않음"
      },
      {
        "user": "@dj_flash",
        "agoEn": "1d",
        "agoKo": "1일 전",
        "likes": 176,
        "hue": "#8a1c2b",
        "en": "kill Spider-Man?? he’s the only reason half this city is alive. I’d marry Thor tbh",
        "ko": "스파이더맨을 죽인다고?? 이 도시 절반이 살아있는 이유가 걔임. 나는 토르랑 결혼할래"
      },
      {
        "user": "@anon_7788",
        "agoEn": "1d",
        "agoKo": "1일 전",
        "likes": 94,
        "hue": "#6a6a72",
        "en": "Spider-Man. I’ve seen him. he’s like 5’8”. dealbreaker",
        "ko": "스파이더맨. 나 걔 봤음. 키가 170 정도임. 탈락",
        "replies": [
          {
            "user": "@nedleeds",
            "agoEn": "1d",
            "agoKo": "1일 전",
            "likes": 121,
            "hue": "#3b5b8c",
            "en": "you measured him? from the street?",
            "ko": "길거리에서 키를 쟀다고?"
          }
        ]
      },
      {
        "user": "@michelle_j",
        "agoEn": "20h",
        "agoKo": "20시간 전",
        "likes": 165,
        "hue": "#2f5a3a",
        "en": "you guys know he can read this, right",
        "ko": "얘들아 걔 이거 읽을 수 있는 거 알지"
      },
      {
        "user": "@queens_kidd",
        "agoEn": "18h",
        "agoKo": "18시간 전",
        "likes": 72,
        "hue": "#2f6a7a",
        "en": "I said FMK not a philosophy exam. answer the question",
        "ko": "나는 메리퍽 하자고 했지 철학 시험 보자고 한 거 아님. 답이나 해"
      },
      {
        "user": "@anon_2204",
        "agoEn": "18h",
        "agoKo": "18시간 전",
        "likes": 66,
        "hue": "#6a6a72",
        "en": "the answer is marry Spider-Man, kill the question, and remember this is a school board",
        "ko": "답은 “스파이더맨과 결혼, 질문은 죽이기, 그리고 여긴 학교 게시판이라는 걸 기억하기”"
      },
      {
        "user": "@lunch_table_4",
        "agoEn": "16h",
        "agoKo": "16시간 전",
        "likes": 102,
        "hue": "#3a5a4a",
        "en": "this thread is why we had an assembly about online behaviour. thanks guys",
        "ko": "이 스레드 덕분에 인터넷 예절 교육 받았음. 고맙다 얘들아",
        "replies": [
          {
            "user": "@anon_7788",
            "agoEn": "14h",
            "agoKo": "14시간 전",
            "likes": 31,
            "hue": "#6a6a72",
            "en": "worth it",
            "ko": "그럴 만했음"
          }
        ]
      },
      {
        "user": "@english_teacher_2",
        "agoEn": "10h",
        "agoKo": "10시간 전",
        "likes": 58,
        "hue": "#3a4a6a",
        "en": "nobody has answered the actual question and I have read all forty comments",
        "ko": "아무도 원래 질문에 답을 안 했고 나는 댓글 마흔 개를 다 읽었음"
      },
      {
        "user": "@sophomore_sleepy",
        "agoEn": "18m",
        "agoKo": "18분 전",
        "likes": 44,
        "hue": "#3b5b8c",
        "en": "someone summarize this thread before 4th period starts",
        "ko": "4교시 시작하기 전에 이 글 누가 3줄 요약 좀"
      },
      {
        "user": "@hallway_locker_12",
        "agoEn": "25m",
        "agoKo": "25분 전",
        "likes": 62,
        "hue": "#5a3a7a",
        "en": "I love how Midtown rumors move faster than the Wi-Fi here",
        "ko": "미드타운 소문이 학교 와이파이보다 빠른 게 너무 웃김",
        "replies": [
          {
            "user": "@tech_club_vp",
            "agoEn": "19m",
            "agoKo": "19분 전",
            "en": "literally anything moves faster than the school Wi-Fi",
            "ko": "솔직히 학교 와이파이보다 느린 게 없음",
            "likes": 29,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@anon_8831",
        "agoEn": "38m",
        "agoKo": "38분 전",
        "likes": 19,
        "hue": "#6a6a72",
        "en": "focus on the calc quiz tomorrow people 💀",
        "ko": "얘들아 내일 미적분 쪽지시험이나 신경 써 💀"
      },
      {
        "user": "@band_room_regular",
        "agoEn": "50m",
        "agoKo": "50분 전",
        "likes": 37,
        "hue": "#7a4a2a",
        "en": "half the school is in this comment section instead of doing bio homework",
        "ko": "전교생 절반이 생물 숙제 안 하고 이 댓글창에 상주 중"
      }
    ]
  }
];

export const MIDTOWN_POSTS_2024 = [
  {
    "id": "blip-back-five",
    "tag": "School",
    "author": "Anonymous",
    "handle": "@anon_1022",
    "anon": true,
    "hue": "#6a6a72",
    "role": "Anonymous",
    "agoEn": "6h",
    "agoKo": "6시간",
    "likes": 468,
    "titleEn": "still not processing this. we were gone FIVE years??",
    "titleKo": "아직도 이해 안 됨. 우리 5년 동안 없었던 거 맞음??",
    "bodyEn": [
      "My little brother was eight when I left for school that morning. He picked me up from the return center on Tuesday. He drives now. He has a beard. He asked me if I wanted to pick the music.",
      "Also my room is a home office, and my mom cried for forty minutes and then made me a sandwich, in that order, and then apologized for the sandwich."
    ],
    "bodyKo": [
      "그날 아침 학교 갈 때 내 동생은 여덟 살이었음. 화요일에 복귀 센터에 데리러 왔는데 운전을 함. 수염도 있음. 나한테 음악 뭐 들을래? 물어봄.",
      "그리고 내 방은 이제 재택근무실이 됐고, 엄마는 40분 울고 나서 샌드위치를 만들어 줬음. 그 순서였음. 그리고 샌드위치 때문에 미안하다고 함."
    ],
    "comments": [
      {
        "user": "@nedleeds",
        "agoEn": "5h",
        "agoKo": "5시간 전",
        "likes": 202,
        "hue": "#3b5b8c",
        "en": "my grandma thought I was a scam call. she hung up twice and then called my mom to warn her about me",
        "ko": "우리 할머니는 나를 보이스피싱이라고 생각하셨음. 두 번 끊고 나서 엄마한테 나에 대해 조심하라고 전화하셨음",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "5h",
            "agoKo": "5시간 전",
            "likes": 311,
            "hue": "#2f5a3a",
            "en": "she was right the first time",
            "ko": "처음엔 맞는 말이었음"
          }
        ]
      },
      {
        "user": "@bettybrant",
        "agoEn": "5h",
        "agoKo": "5시간 전",
        "likes": 96,
        "hue": "#7a3a5a",
        "en": "I’m writing about this for the September issue. first names only. dm me, I’m serious",
        "ko": "9월호에 이 얘기 쓸 거임. 이름만 쓸게. 디엠 줘. 진심임"
      },
      {
        "user": "@anon_3141",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 154,
        "hue": "#6a6a72",
        "en": "the time part I can do. it’s the school part that broke me",
        "ko": "시간은 어떻게든 되는데. 학교 쪽이 나를 부숨"
      },
      {
        "user": "@dj_flash",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 88,
        "hue": "#8a1c2b",
        "en": "my little cousin is in my grade now. we have the same lunch. I am not okay",
        "ko": "내 사촌이 이제 내 학년임. 점심도 같이 먹음. 나 괜찮지 않음",
        "replies": [
          {
            "user": "@anon_3141",
            "agoEn": "3h",
            "agoKo": "3시간 전",
            "likes": 120,
            "hue": "#6a6a72",
            "en": "you were never in her grade",
            "ko": "너 처음부터 걔 학년 아니었음"
          }
        ]
      },
      {
        "user": "@queens_kidd",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 74,
        "hue": "#2f6a7a",
        "en": "I keep doing the math in my head and it never gets less weird",
        "ko": "머릿속으로 계속 계산해 보는데 이상한 게 줄어들지 않음"
      },
      {
        "user": "@anon_8862",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 265,
        "hue": "#6a6a72",
        "en": "my dog died in year two of it. they gave me a card at the center. a card. with a paw print on it",
        "ko": "우리 개가 2년째 해에 죽었음. 센터에서 카드를 줬음. 카드를. 발도장 찍힌 거."
      },
      {
        "user": "@guidance_office",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 41,
        "hue": "#3a5a7a",
        "en": "The Reintegration Office is room 114. There is water, and there are forms.",
        "ko": "복귀 지원실은 114호입니다. 물이 있고, 서류가 있습니다."
      },
      {
        "user": "@art_room_kid",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 187,
        "hue": "#5a3a7a",
        "en": "the worst part is other people’s camera rolls. five years of photos I’m not in",
        "ko": "제일 힘든 건 다른 사람들 사진첩임. 내가 없는 5년이 찍혀 있음"
      },
      {
        "user": "@midtown_senior",
        "agoEn": "14m",
        "agoKo": "14분 전",
        "likes": 112,
        "hue": "#8a1c2b",
        "en": "I literally borrowed a pencil from him in 10th grade. my brain is broken",
        "ko": "나 10학년 때 쟤한테 연필 빌렸었는데. 지금 뇌정지 옴"
      },
      {
        "user": "@blip_class_2024",
        "agoEn": "29m",
        "agoKo": "29분 전",
        "likes": 84,
        "hue": "#3b5b8c",
        "en": "everyone arguing in the group chat while our calc teacher is still trying to teach",
        "ko": "단톡방 다 뒤집어졌는데 수학 쌤은 꿋꿋이 수업 중",
        "replies": [
          {
            "user": "@anon_7740",
            "agoEn": "21m",
            "agoKo": "21분 전",
            "en": "respect the grind honestly",
            "ko": "솔직히 쌤 멘탈 존경스러움",
            "likes": 33,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@decathlon_alum",
        "agoEn": "45m",
        "agoKo": "45분 전",
        "likes": 67,
        "hue": "#5a3a7a",
        "en": "remember when he disappeared in Washington DC and we all thought he ditched us?? IT MAKES SENSE NOW",
        "ko": "워싱턴 DC에서 사라졌을 때 다들 짼 줄 알았던 거 기억남?? 이제 다 이해됨"
      },
      {
        "user": "@anon_2024_91",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 51,
        "hue": "#6a6a72",
        "en": "wait so Flash was bullying SPIDER-MAN?!",
        "ko": "잠깐 그럼 플래시가 여태 스파이더맨을 괴롭혔던 거임?!"
      }
    ]
  },
  {
    "id": "semester-again",
    "tag": "School",
    "author": "Anonymous",
    "handle": "@anon_2299",
    "anon": true,
    "hue": "#6a6a72",
    "role": "Anonymous",
    "agoEn": "4h",
    "agoKo": "4시간",
    "likes": 517,
    "titleEn": "we were halfway through SECOND semester and now we start over at FIRST semester??",
    "titleKo": "우리 이미 2학기 중간까지 했는데 이제 1학기부터 다시 다닌다고???",
    "bodyEn": [
      "The office emailed this morning. “Restored students will resume at the beginning of Semester 1 to ensure instructional continuity.” I have the attendance sheet. I sat through the frog unit. Twice. The frog was already dead the second time.",
      "So in September I will sit next to a kid who has never heard of Titan, take the same chem quiz I took in 2018, and my cousin who did not get dusted starts her second year of college."
    ],
    "bodyKo": [
      "오늘 아침 사무실에서 메일이 옴. “복귀 학생은 수업 연속성 보장을 위해 1학기 시작부터 재개합니다.” 출석부 있음. 개구리 해부 단원 다 들었음. 두 번. 두 번째 개구리는 이미 죽어 있었음.",
      "그래서 9월에 나는 티탄이 뭔지도 모르는 애 옆에 앉아서, 2018년에 봤던 화학 쪽지를 또 보고, 블립 안 당한 사촌은 대학 2학년을 시작함."
    ],
    "comments": [
      {
        "user": "@dj_flash",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 233,
        "hue": "#8a1c2b",
        "en": "wait. WE HAVE TO DO THE FROG AGAIN",
        "ko": "잠깐. 우리 개구리 또 해야 됨?"
      },
      {
        "user": "@michelle_j",
        "agoEn": "4h",
        "agoKo": "4시간 전",
        "likes": 401,
        "hue": "#2f5a3a",
        "en": "“instructional continuity.” we already had the instruction. this is the opposite of continuity",
        "ko": "“수업 연속성.” 수업은 이미 들었음. 이건 연속성의 반대임"
      },
      {
        "user": "@bettybrant",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 168,
        "hue": "#7a3a5a",
        "en": "I asked the office what the do-over was for. they said “you’ll see in September.” that’s not an answer, that’s a trailer",
        "ko": "사무실에 뭘 다시 하냐고 물어봤더니 “9월에 알게 될 거예요”래. 그건 답이 아니라 예고편임"
      },
      {
        "user": "@harrington_hive",
        "agoEn": "3h",
        "agoKo": "3시간 전",
        "likes": 142,
        "hue": "#3a5a7a",
        "en": "Mr. Harrington read the email out loud and said “great, everyone’s back.” sir. we never left",
        "ko": "해링턴 쌤이 메일을 소리 내서 읽고 “좋아, 다들 돌아왔네”라고 하셨음. 쌤. 우린 떠난 적이 없는데요",
        "replies": [
          {
            "user": "@bettybrant",
            "agoEn": "2h",
            "agoKo": "2시간 전",
            "likes": 96,
            "hue": "#7a3a5a",
            "en": "he said the same thing in 2018",
            "ko": "2018년에도 같은 말 하셨음"
          }
        ]
      },
      {
        "user": "@anon_5501",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 318,
        "hue": "#6a6a72",
        "en": "my transcript is going to have 2018 and 2024 on the same line for the same class. a college admissions officer is going to cry",
        "ko": "내 생활기록부에 같은 과목이 2018년과 2024년 같은 줄에 찍힐 거임. 입학사정관이 울 거 같음"
      },
      {
        "user": "@anon_7734",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 121,
        "hue": "#6a6a72",
        "en": "second semester was the good one. spring. the fire drill we got out of. gone",
        "ko": "2학기가 좋은 학기였음. 봄. 우리가 빠져나온 소방 대피 훈련. 다 사라짐"
      },
      {
        "user": "@perm_slip_mom",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 87,
        "hue": "#7a3a5a",
        "en": "I am a parent and I have questions",
        "ko": "저는 학부모이고 질문이 있습니다",
        "replies": [
          {
            "user": "@guidance_office",
            "agoEn": "1h",
            "agoKo": "1시간 전",
            "likes": 64,
            "hue": "#3a5a7a",
            "en": "Room 114. Forms. Water.",
            "ko": "114호. 서류. 물."
          }
        ]
      },
      {
        "user": "@nedleeds",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 176,
        "hue": "#3b5b8c",
        "en": "do we still get the DC trip though",
        "ko": "그래도 워싱턴 D.C. 수학여행은 가는 거지?",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "1h",
            "agoKo": "1시간 전",
            "likes": 288,
            "hue": "#2f5a3a",
            "en": "that trip is why we are being punished",
            "ko": "그 여행 때문에 우리가 벌 받는 거임"
          }
        ]
      },
      {
        "user": "@midtown_senior",
        "agoEn": "14m",
        "agoKo": "14분 전",
        "likes": 112,
        "hue": "#8a1c2b",
        "en": "I literally borrowed a pencil from him in 10th grade. my brain is broken",
        "ko": "나 10학년 때 쟤한테 연필 빌렸었는데. 지금 뇌정지 옴"
      },
      {
        "user": "@blip_class_2024",
        "agoEn": "29m",
        "agoKo": "29분 전",
        "likes": 84,
        "hue": "#3b5b8c",
        "en": "everyone arguing in the group chat while our calc teacher is still trying to teach",
        "ko": "단톡방 다 뒤집어졌는데 수학 쌤은 꿋꿋이 수업 중",
        "replies": [
          {
            "user": "@anon_7740",
            "agoEn": "21m",
            "agoKo": "21분 전",
            "en": "respect the grind honestly",
            "ko": "솔직히 쌤 멘탈 존경스러움",
            "likes": 33,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@decathlon_alum",
        "agoEn": "45m",
        "agoKo": "45분 전",
        "likes": 67,
        "hue": "#5a3a7a",
        "en": "remember when he disappeared in Washington DC and we all thought he ditched us?? IT MAKES SENSE NOW",
        "ko": "워싱턴 DC에서 사라졌을 때 다들 짼 줄 알았던 거 기억남?? 이제 다 이해됨"
      },
      {
        "user": "@anon_2024_91",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 51,
        "hue": "#6a6a72",
        "en": "wait so Flash was bullying SPIDER-MAN?!",
        "ko": "잠깐 그럼 플래시가 여태 스파이더맨을 괴롭혔던 거임?!"
      }
    ]
  },
  {
    "id": "peter-spiderman",
    "tag": "News",
    "author": "Anonymous",
    "handle": "@anon_1188",
    "anon": true,
    "hue": "#6a6a72",
    "role": "Anonymous",
    "agoEn": "11h",
    "agoKo": "11시간",
    "likes": 2318,
    "titleEn": "WAIT. PETER PARKER FROM CHEM IS SPIDER-MAN?!",
    "titleKo": "잠깐만. 화학 같이 듣던 피터 파커가 스파이더맨이었다고?!",
    "bodyEn": [
      "The video is everywhere. The Bugle is calling him a murderer. He sat behind me for a whole semester and asked to borrow a pencil every single day. He never gave one back.",
      "I have him on video too. Not the bridge. Him, asleep in the bleachers during decathlon photos, with his mouth open."
    ],
    "bodyKo": [
      "영상이 다 퍼졌음. 데일리 뷰글은 걔를 살인자라고 함. 걔 한 학기 내내 내 뒤에 앉아서 매일 연필 빌려 갔음. 한 번도 안 돌려줌.",
      "나도 걔 영상 있음. 다리 위 영상 말고. 경시대회 단체사진 찍을 때 관중석에서 입 벌리고 자는 거."
    ],
    "comments": [
      {
        "user": "@dj_flash",
        "agoEn": "11h",
        "agoKo": "11시간 전",
        "likes": 702,
        "hue": "#8a1c2b",
        "en": "I have a poster of him on my wall. I have a poster of a guy from my CHEM CLASS on my wall",
        "ko": "우리 집 벽에 걔 포스터 붙어 있음. 화학 같이 듣던 애 포스터가 우리 집 벽에 붙어 있음",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "10h",
            "agoKo": "10시간 전",
            "likes": 894,
            "hue": "#2f5a3a",
            "en": "you have a poster of a guy from your chem class on your wall",
            "ko": "네 벽에 화학 같이 듣는 애 포스터가 있다는 거임"
          },
          {
            "user": "@bettybrant",
            "agoEn": "10h",
            "agoKo": "10시간 전",
            "likes": 377,
            "hue": "#7a3a5a",
            "en": "flash you said it twice and it got worse",
            "ko": "플래시 두 번 말했는데 두 번째가 더 심각함"
          }
        ]
      },
      {
        "user": "@nedleeds",
        "agoEn": "10h",
        "agoKo": "10시간 전",
        "likes": 651,
        "hue": "#3b5b8c",
        "en": "so. hi. I was the guy in the chair. that’s me. the chair. please don’t ask about the chair",
        "ko": "그래서. 안녕. 의자에 앉아 있던 사람이 나임. 나. 그 의자. 의자에 대해선 묻지 마",
        "replies": [
          {
            "user": "@anon_1188",
            "agoEn": "9h",
            "agoKo": "9시간 전",
            "likes": 208,
            "hue": "#6a6a72",
            "en": "what chair",
            "ko": "무슨 의자"
          },
          {
            "user": "@nedleeds",
            "agoEn": "9h",
            "agoKo": "9시간 전",
            "likes": 512,
            "hue": "#3b5b8c",
            "en": "the chair.",
            "ko": "그 의자."
          }
        ]
      },
      {
        "user": "@anon_0417",
        "agoEn": "9h",
        "agoKo": "9시간 전",
        "likes": 289,
        "hue": "#6a6a72",
        "en": "he apologized to me for bumping into me and then he was on the roof. I thought he was just weird",
        "ko": "걔가 나한테 부딪혀서 미안하다고 하고 나서 옥상에 있었음. 나는 걔가 그냥 이상한 애인 줄 알았음"
      },
      {
        "user": "@art_room_kid",
        "agoEn": "8h",
        "agoKo": "8시간 전",
        "likes": 334,
        "hue": "#5a3a7a",
        "en": "he sat for a portrait for forty minutes and never once looked at me. I drew a person who was not in the room",
        "ko": "걔가 40분 동안 초상화 모델 해줬는데 한 번도 나를 안 봤음. 나는 방에 없는 사람을 그렸음"
      },
      {
        "user": "@michelle_j",
        "agoEn": "8h",
        "agoKo": "8시간 전",
        "likes": 812,
        "hue": "#2f5a3a",
        "en": "three years at the same table. “doing an internship.” he was doing a whole other life",
        "ko": "3년 동안 같은 테이블. “인턴 중.” 걔는 완전히 다른 인생을 살고 있었음"
      },
      {
        "user": "@anon_9910",
        "agoEn": "7h",
        "agoKo": "7시간 전",
        "likes": 405,
        "hue": "#6a6a72",
        "en": "the suit in the trophy case. THE SUIT WAS IN THE TROPHY CASE",
        "ko": "진열장에 있던 슈트. 슈트가 진열장에 있었음"
      },
      {
        "user": "@midtown_security",
        "agoEn": "7h",
        "agoKo": "7시간 전",
        "likes": 158,
        "hue": "#3a4a6a",
        "en": "Please do not wait for him in the parking structure. This is not a meet and greet.",
        "ko": "주차장에서 기다리지 마세요. 팬미팅 아닙니다."
      },
      {
        "user": "@queens_kidd",
        "agoEn": "6h",
        "agoKo": "6시간 전",
        "likes": 267,
        "hue": "#2f6a7a",
        "en": "I told my mom I knew him. she asked how. I said school. she said everyone knows someone from school",
        "ko": "엄마한테 걔 안다고 했음. 어떻게 아냐고 묻길래 학교라고 했음. 엄마가 “누구나 학교 다니는 사람 하나쯤 알지”라고 함"
      },
      {
        "user": "@bettybrant",
        "agoEn": "5h",
        "agoKo": "5시간 전",
        "likes": 493,
        "hue": "#7a3a5a",
        "en": "Midtown TV is collecting statements. Do not post his address. I am not joking and I will delete it.",
        "ko": "미드타운 TV에서 진술 받고 있음. 걔 집 주소는 올리지 마. 농담 아님. 올라오면 삭제함."
      },
      {
        "user": "@midtown_senior",
        "agoEn": "14m",
        "agoKo": "14분 전",
        "likes": 112,
        "hue": "#8a1c2b",
        "en": "I literally borrowed a pencil from him in 10th grade. my brain is broken",
        "ko": "나 10학년 때 쟤한테 연필 빌렸었는데. 지금 뇌정지 옴"
      },
      {
        "user": "@blip_class_2024",
        "agoEn": "29m",
        "agoKo": "29분 전",
        "likes": 84,
        "hue": "#3b5b8c",
        "en": "everyone arguing in the group chat while our calc teacher is still trying to teach",
        "ko": "단톡방 다 뒤집어졌는데 수학 쌤은 꿋꿋이 수업 중",
        "replies": [
          {
            "user": "@anon_7740",
            "agoEn": "21m",
            "agoKo": "21분 전",
            "en": "respect the grind honestly",
            "ko": "솔직히 쌤 멘탈 존경스러움",
            "likes": 33,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@decathlon_alum",
        "agoEn": "45m",
        "agoKo": "45분 전",
        "likes": 67,
        "hue": "#5a3a7a",
        "en": "remember when he disappeared in Washington DC and we all thought he ditched us?? IT MAKES SENSE NOW",
        "ko": "워싱턴 DC에서 사라졌을 때 다들 짼 줄 알았던 거 기억남?? 이제 다 이해됨"
      },
      {
        "user": "@anon_2024_91",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 51,
        "hue": "#6a6a72",
        "en": "wait so Flash was bullying SPIDER-MAN?!",
        "ko": "잠깐 그럼 플래시가 여태 스파이더맨을 괴롭혔던 거임?!"
      }
    ]
  },
  {
    "id": "peter-guilty-or-framed",
    "tag": "Debate",
    "author": "queens_kidd",
    "handle": "@queens_kidd",
    "anon": false,
    "hue": "#2f6a7a",
    "role": "Debate",
    "agoEn": "2h",
    "agoKo": "2시간",
    "likes": 894,
    "titleEn": "POLL: is Peter Parker a murderer or did someone set him up? be normal about it",
    "titleKo": "투표: 피터 파커가 진짜 살인자임? 아니면 누가 누명 씌운 거임? 제발 정상적으로 답해",
    "bodyEn": [
      "The Bugle’s clip is 90 seconds long and cut in twelve places. I watched the full feed. Four hours of it. He was the only person on that bridge carrying anybody.",
      "Two boxes. GUILTY. SET UP. Explain your answer. “he was nice in the hallway” is not an explanation, it is a feeling — but I will log it as data."
    ],
    "bodyKo": [
      "뷰글 영상은 90초짜리인데 열두 군데가 잘려 있음. 나는 전체 생중계를 봤음. 네 시간. 그 다리에서 누군가를 안고 있던 건 걔뿐이었음.",
      "선택지는 둘. 유죄. 누명. 이유를 써. “복도에서 착했음”은 이유가 아니라 감정이지만 데이터로 기록은 하겠음."
    ],
    "comments": [
      {
        "user": "@dj_flash",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 388,
        "hue": "#8a1c2b",
        "en": "SET UP. obviously. I have been saying he was special since 2016",
        "ko": "누명. 당연함. 나는 2016년부터 걔가 특별하다고 말해 왔음",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "2h",
            "agoKo": "2시간 전",
            "likes": 512,
            "hue": "#2f5a3a",
            "en": "you posted “penis parker strikes again” on this board",
            "ko": "이 게시판에 “피똥파커 또 헛소리함”이라고 올린 사람이 너임"
          },
          {
            "user": "@dj_flash",
            "agoEn": "1h",
            "agoKo": "1시간 전",
            "likes": 143,
            "hue": "#8a1c2b",
            "en": "that was a bit",
            "ko": "그건 컨셉이었음"
          }
        ]
      },
      {
        "user": "@anon_2244",
        "agoEn": "2h",
        "agoKo": "2시간 전",
        "likes": 241,
        "hue": "#6a6a72",
        "en": "guilty. a man’s head was on the ground and he was standing over it. being nice does not cancel that",
        "ko": "유죄. 사람 머리가 바닥에 있었고 걔가 그 위에 서 있었음. 착한 걸로 그게 상쇄되진 않음",
        "replies": [
          {
            "user": "@nedleeds",
            "agoEn": "2h",
            "agoKo": "2시간 전",
            "likes": 302,
            "hue": "#3b5b8c",
            "en": "you watched a 90 second cut made by the man who filmed the body",
            "ko": "네가 본 건 시신을 찍은 사람이 만든 90초짜리 편집본임"
          },
          {
            "user": "@anon_2244",
            "agoEn": "1h",
            "agoKo": "1시간 전",
            "likes": 88,
            "hue": "#6a6a72",
            "en": "then show me the rest of it",
            "ko": "그럼 나머지를 보여줘"
          },
          {
            "user": "@nedleeds",
            "agoEn": "1h",
            "agoKo": "1시간 전",
            "likes": 274,
            "hue": "#3b5b8c",
            "en": "I can’t. that’s the whole point.",
            "ko": "못 보여줌. 그게 핵심임."
          }
        ]
      },
      {
        "user": "@michelle_j",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 590,
        "hue": "#2f5a3a",
        "en": "both sides keep forgetting the star witness is dead and cannot testify. that is the only fact on this board",
        "ko": "양쪽 다 잊고 있는데, 핵심 증인은 죽어서 증언을 못 함. 이 게시판에서 유일한 사실임"
      },
      {
        "user": "@bettybrant",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 214,
        "hue": "#7a3a5a",
        "en": "I am deleting names of students from this thread. the paper is not doing this.",
        "ko": "이 스레드에서 학생 이름은 삭제함. 신문은 이거 안 함."
      },
      {
        "user": "@anon_0180",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 176,
        "hue": "#6a6a72",
        "en": "my mom says he’s a menace. my mom also thinks the moon landing is a netflix series",
        "ko": "우리 엄마는 걔가 골칫거리래. 우리 엄마는 달 착륙도 넷플릭스 시리즈인 줄 앎"
      },
      {
        "user": "@guidance_office",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 132,
        "hue": "#3a5a7a",
        "en": "This thread is not a court. Neither is that video.",
        "ko": "이 스레드는 법정이 아닙니다. 그 영상도 마찬가지입니다."
      },
      {
        "user": "@queens_kidd",
        "agoEn": "45m",
        "agoKo": "45분 전",
        "likes": 208,
        "hue": "#2f6a7a",
        "en": "current poll: 61% set up, 39% guilty, 3% both. that is 103%. that is this board.",
        "ko": "현재 투표: 누명 61%, 유죄 39%, 둘 다 3%. 합이 103%임. 이게 이 게시판임."
      },
      {
        "user": "@anon_7702",
        "agoEn": "30m",
        "agoKo": "30분 전",
        "likes": 97,
        "hue": "#6a6a72",
        "en": "is he still enrolled here or do we just not say his name now",
        "ko": "걔 아직 우리 학교 다님? 아니면 이제 이름을 안 부르는 건가"
      },
      {
        "user": "@midtown_senior",
        "agoEn": "14m",
        "agoKo": "14분 전",
        "likes": 112,
        "hue": "#8a1c2b",
        "en": "I literally borrowed a pencil from him in 10th grade. my brain is broken",
        "ko": "나 10학년 때 쟤한테 연필 빌렸었는데. 지금 뇌정지 옴"
      },
      {
        "user": "@blip_class_2024",
        "agoEn": "29m",
        "agoKo": "29분 전",
        "likes": 84,
        "hue": "#3b5b8c",
        "en": "everyone arguing in the group chat while our calc teacher is still trying to teach",
        "ko": "단톡방 다 뒤집어졌는데 수학 쌤은 꿋꿋이 수업 중",
        "replies": [
          {
            "user": "@anon_7740",
            "agoEn": "21m",
            "agoKo": "21분 전",
            "en": "respect the grind honestly",
            "ko": "솔직히 쌤 멘탈 존경스러움",
            "likes": 33,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@decathlon_alum",
        "agoEn": "45m",
        "agoKo": "45분 전",
        "likes": 67,
        "hue": "#5a3a7a",
        "en": "remember when he disappeared in Washington DC and we all thought he ditched us?? IT MAKES SENSE NOW",
        "ko": "워싱턴 DC에서 사라졌을 때 다들 짼 줄 알았던 거 기억남?? 이제 다 이해됨"
      },
      {
        "user": "@anon_2024_91",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 51,
        "hue": "#6a6a72",
        "en": "wait so Flash was bullying SPIDER-MAN?!",
        "ko": "잠깐 그럼 플래시가 여태 스파이더맨을 괴롭혔던 거임?!"
      }
    ]
  },
  {
    "id": "europe-trip",
    "tag": "Trips",
    "author": "Ned Leeds",
    "handle": "@nedleeds",
    "anon": false,
    "hue": "#3b5b8c",
    "role": "Decathlon",
    "agoEn": "1d",
    "agoKo": "1일",
    "likes": 673,
    "titleEn": "the Europe trip was supposed to be the normal one",
    "titleKo": "유럽 수학여행은 원래 정상적인 거였음",
    "bodyEn": [
      "Nine days. Venice, Prague, Paris, London. A man in a glass mask fought us on a boat. Then we came home and found out the quiet kid who lost his passport in Venice has his own news page.",
      "I have 412 photos from that trip. In 94 of them there is a guy in the background. My mom says I should stop counting. I have stopped counting. I have a spreadsheet."
    ],
    "bodyKo": [
      "9일. 베네치아, 프라하, 파리, 런던. 유리 가면 쓴 사람이 배 위에서 우리랑 싸웠음. 그리고 집에 와서 알게 됨. 베네치아에서 여권 잃어버린 조용한 애한테 자기 뉴스 페이지가 있다는 걸.",
      "그때 사진 412장 있음. 그중 94장 배경에 어떤 사람이 있음. 엄마는 그만 세라고 함. 그만 셈. 스프레드시트 만듦."
    ],
    "comments": [
      {
        "user": "@michelle_j",
        "agoEn": "1d",
        "agoKo": "1일 전",
        "likes": 402,
        "hue": "#2f5a3a",
        "en": "I got three days of my life ruined and he got a wikipedia page",
        "ko": "나는 인생 3일이 망가졌고 걔는 위키피디아 페이지가 생겼음"
      },
      {
        "user": "@bettybrant",
        "agoEn": "22h",
        "agoKo": "22시간 전",
        "likes": 156,
        "hue": "#7a3a5a",
        "en": "Ned. the photo of the water thing. did you take it or did he",
        "ko": "네드. 물에서 벌어진 그 사진. 네가 찍었어, 걔가 찍었어?"
      },
      {
        "user": "@anon_1130",
        "agoEn": "20h",
        "agoKo": "20시간 전",
        "likes": 231,
        "hue": "#6a6a72",
        "en": "“we ask for privacy for all of them.” all of whom. there is one of him",
        "ko": "“모든 학생의 사생활을 존중해 주세요.” 모든 학생이라니. 걔 한 명인데"
      },
      {
        "user": "@dj_flash",
        "agoEn": "18h",
        "agoKo": "18시간 전",
        "likes": 118,
        "hue": "#8a1c2b",
        "en": "I bought a nine euro mask in Venice and it was the wrong mask",
        "ko": "베네치아에서 9유로짜리 가면 샀는데 그 가면이 아니었음"
      },
      {
        "user": "@nedleeds",
        "agoEn": "16h",
        "agoKo": "16시간 전",
        "likes": 344,
        "hue": "#3b5b8c",
        "en": "I held the thing. I held the actual thing. nobody has asked me one question. do I get a page",
        "ko": "나는 그걸 들었음. 진짜로 그걸 들었음. 아무도 나한테 질문을 안 함. 나도 페이지 생김?",
        "replies": [
          {
            "user": "@michelle_j",
            "agoEn": "15h",
            "agoKo": "15시간 전",
            "likes": 287,
            "hue": "#2f5a3a",
            "en": "you get a nickname",
            "ko": "별명은 생김"
          }
        ]
      },
      {
        "user": "@guidance_office",
        "agoEn": "14h",
        "agoKo": "14시간 전",
        "likes": 92,
        "hue": "#3a5a7a",
        "en": "Students who travelled: return your room keys. Venice has called twice.",
        "ko": "여행 다녀온 학생: 객실 키 반납하세요. 베네치아에서 두 번 전화 왔습니다."
      },
      {
        "user": "@art_room_kid",
        "agoEn": "12h",
        "agoKo": "12시간 전",
        "likes": 168,
        "hue": "#5a3a7a",
        "en": "my sister says the water in those photos looks fake. she’s right. that’s the whole thing",
        "ko": "우리 누나가 그 사진들 물이 가짜 같다고 했음. 맞음. 그게 핵심임"
      },
      {
        "user": "@anon_6602",
        "agoEn": "9h",
        "agoKo": "9시간 전",
        "likes": 143,
        "hue": "#6a6a72",
        "en": "the bus was quiet for six hours on the way back and nobody said why",
        "ko": "돌아오는 버스에서 여섯 시간 동안 아무도 말 안 했고 아무도 이유를 안 물었음"
      },
      {
        "user": "@midtown_senior",
        "agoEn": "14m",
        "agoKo": "14분 전",
        "likes": 112,
        "hue": "#8a1c2b",
        "en": "I literally borrowed a pencil from him in 10th grade. my brain is broken",
        "ko": "나 10학년 때 쟤한테 연필 빌렸었는데. 지금 뇌정지 옴"
      },
      {
        "user": "@blip_class_2024",
        "agoEn": "29m",
        "agoKo": "29분 전",
        "likes": 84,
        "hue": "#3b5b8c",
        "en": "everyone arguing in the group chat while our calc teacher is still trying to teach",
        "ko": "단톡방 다 뒤집어졌는데 수학 쌤은 꿋꿋이 수업 중",
        "replies": [
          {
            "user": "@anon_7740",
            "agoEn": "21m",
            "agoKo": "21분 전",
            "en": "respect the grind honestly",
            "ko": "솔직히 쌤 멘탈 존경스러움",
            "likes": 33,
            "hue": "#2f5a3a"
          }
        ]
      },
      {
        "user": "@decathlon_alum",
        "agoEn": "45m",
        "agoKo": "45분 전",
        "likes": 67,
        "hue": "#5a3a7a",
        "en": "remember when he disappeared in Washington DC and we all thought he ditched us?? IT MAKES SENSE NOW",
        "ko": "워싱턴 DC에서 사라졌을 때 다들 짼 줄 알았던 거 기억남?? 이제 다 이해됨"
      },
      {
        "user": "@anon_2024_91",
        "agoEn": "1h",
        "agoKo": "1시간 전",
        "likes": 51,
        "hue": "#6a6a72",
        "en": "wait so Flash was bullying SPIDER-MAN?!",
        "ko": "잠깐 그럼 플래시가 여태 스파이더맨을 괴롭혔던 거임?!"
      }
    ]
  }
];

export const midtownPosts = (era) => (era === '2024' ? MIDTOWN_POSTS_2024 : MIDTOWN_POSTS);
