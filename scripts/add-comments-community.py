# one-off content expansion for src/data/community.js (Midtown board threads, 2016)
import json, io

PATH = 'src/data/community.js'
src = io.open(PATH, encoding='utf-8').read()
def s(v): return json.dumps(v, ensure_ascii=False)

def render(c, indent=6):
    pad = ' ' * indent
    replies = c.get('replies') or []
    if not replies:
        return (f'{pad}{{ user: {s(c["user"])}, agoEn: {s(c["agoEn"])}, agoKo: {s(c["agoKo"])}, likes: {c["likes"]}, hue: {s(c["hue"])},\n'
                f'{pad}  en: {s(c["en"])},\n'
                f'{pad}  ko: {s(c["ko"])} }},')
    out = [f'{pad}{{',
           f'{pad}  user: {s(c["user"])}, agoEn: {s(c["agoEn"])}, agoKo: {s(c["agoKo"])}, likes: {c["likes"]}, hue: {s(c["hue"])},',
           f'{pad}  en: {s(c["en"])},',
           f'{pad}  ko: {s(c["ko"])},',
           f'{pad}  replies: [']
    for r in replies:
        out.append(f'{pad}    {{ user: {s(r["user"])}, agoEn: {s(r["agoEn"])}, agoKo: {s(r["agoKo"])}, likes: {r["likes"]}, hue: {s(r["hue"])}, en: {s(r["en"])}, ko: {s(r["ko"])} }},')
    out += [f'{pad}  ],', f'{pad}}},']
    return '\n'.join(out)

def inject(text, post_id, block):
    start = text.index(f"    id: '{post_id}',")
    cstart = text.index('\n    comments: [', start)
    close = text.index('\n    ],\n', cstart)
    return text[:close + 1] + block + text[close + 1:]

NEW = {}

NEW['flash-parker'] = [
 dict(user='@art_room_kid', agoEn='42m', agoKo='42분 전', likes=31, hue='#5a3a7a',
      en='the lanyard-from-a-wedding defence is genuinely the funniest thing I have read on this board',
      ko='결혼식 목걸이 변명이 이 게시판에서 읽은 가장 웃긴 글임'),
 dict(user='@chem_lab_partner', agoEn='28m', agoKo='28분 전', likes=64, hue='#2f6a7a',
      en='I sit next to him in chem. he did not faint during the dissection, he left early. there is a difference',
      ko='화학 시간에 옆자리임. 해부 때 기절한 게 아니라 일찍 나간 거임. 차이가 있음',
      replies=[dict(user='@dj_flash', agoEn='20m', agoKo='20분 전', likes=12, hue='#8a1c2b',
                    en='leaving early is worse', ko='일찍 나가는 게 더 나쁨')]),
 dict(user='@mom_of_two', agoEn='15m', agoKo='15분 전', likes=45, hue='#7a3a5a',
      en='Flash, you asked me for a lanyard last week. saying this with love',
      ko='플래시, 지난주에 나한테 목걸이 달라고 했잖아. 사랑 담아 말함'),
 dict(user='@anon_0921', agoEn='8m', agoKo='8분 전', likes=27, hue='#6a6a72',
      en='this thread is 90% people who have never had an internship arguing about internships',
      ko='이 스레드 90%가 인턴 해본 적 없는 사람들의 인턴 논쟁임'),
]

NEW['liz-boyfriend'] = [
 dict(user='@homecoming_dj', agoEn='4h', agoKo='4시간 전', likes=88, hue='#3a4a6a',
      en='I DJ’d that dance. they were laughing at a phone for eighteen minutes. I counted',
      ko='그 댄스 DJ 했음. 폰 보면서 18분 웃었음. 세고 있었음'),
 dict(user='@anon_3391', agoEn='3h', agoKo='3시간 전', likes=34, hue='#6a6a72',
      en='asking for a friend on a board that everyone can read is the most honest thing here',
      ko='모두가 읽는 게시판에서 친구가 궁금해한다는 게 여기서 제일 정직함'),
 dict(user='@liz_allan', agoEn='3h', agoKo='3시간 전', likes=512, hue='#5a3a7a',
      en='please stop guessing. he was a nice guy and it did not work out. that is the story',
      ko='추측 좀 그만해. 좋은 애였고 잘 안 됐음. 그게 다임',
      replies=[dict(user='@dj_flash', agoEn='2h', agoKo='2시간 전', likes=41, hue='#8a1c2b',
                    en='so there was a guy', ko='그럼 있었네')]),
 dict(user='@guidance_office', agoEn='1h', agoKo='1시간 전', likes=120, hue='#3a5a7a',
      en='reminder that this board is public and staff can read it. and we do',
      ko='이 게시판은 공개고 선생님들도 읽을 수 있음. 그리고 우리는 읽음'),
]

NEW['mj-france'] = [
 dict(user='@history_teacher_mhs', agoEn='4h', agoKo='4시간 전', likes=76, hue='#3a5a4a',
      en='the Eiffel Tower thing is a coincidence and the Washington Monument thing is in the textbook. both can be true',
      ko='에펠탑 얘기는 우연이고 워싱턴 기념탑 얘기는 교과서에 있음. 둘 다 사실일 수 있음'),
 dict(user='@anon_6620', agoEn='3h', agoKo='3시간 전', likes=52, hue='#6a6a72',
      en='MJ posting this at 2 a.m. is the most MJ thing',
      ko='새벽 2시에 이걸 올리는 게 제일 MJ다움'),
 dict(user='@debate_team_captain', agoEn='2h', agoKo='2시간 전', likes=38, hue='#3a4a6a',
      en='I would take this into a round. nobody would know how to answer it. that is the point',
      ko='토론에서 이걸 들고 나가면 다들 답을 못 함. 그게 핵심임'),
]

NEW['lunch'] = [
 dict(user='@cafeteria_worker', agoEn='6h', agoKo='6시간 전', likes=210, hue='#7a4a2a',
      en='it is chicken. it has been chicken since September. please stop asking',
      ko='치킨임. 9월부터 계속 치킨임. 그만 물어봐'),
 dict(user='@anon_4471', agoEn='5h', agoKo='5시간 전', likes=47, hue='#6a6a72',
      en='the surprise is the spelling. it says “chiken surprise” again',
      ko='서프라이즈는 철자임. 또 “chiken surprise”라고 써 있음'),
 dict(user='@line_leader_2', agoEn='3h', agoKo='3시간 전', likes=95, hue='#3a5a4a',
      en='tater tots came back for one day and the line was out the door. one day',
      ko='해시브라운이 하루 돌아왔는데 줄이 문 밖까지였음. 하루'),
 dict(user='@anon_9910', agoEn='1h', agoKo='1시간 전', likes=33, hue='#6a6a72',
      en='off campus is a two-block walk and a suspension. worth it',
      ko='교외는 두 블록 걸어서 정학임. 그럴 만함'),
]

NEW['decathlon'] = [
 dict(user='@harrington_apology', agoEn='20h', agoKo='20시간 전', likes=62, hue='#3a5a7a',
      en='Mr. Harrington will read this and say “soon” in person. that is his whole system',
      ko='해링턴 쌤이 이거 읽고 직접 “곧”이라고 말하실 거임. 그게 시스템 전부임'),
 dict(user='@perm_slip_parent', agoEn='18h', agoKo='18시간 전', likes=84, hue='#7a3a5a',
      en='I am a parent. three weeks ago I was told “soon” too',
      ko='저는 학부모입니다. 3주 전에 저도 “곧”이라는 말을 들었어요',
      replies=[dict(user='@michelle_j', agoEn='15h', agoKo='15시간 전', likes=130, hue='#2f5a3a',
                    en='we know. we are all in the same group chat now',
                    ko='알아요. 이제 다 같은 단체 채팅방임')]),
 dict(user='@bus_signup', agoEn='12h', agoKo='12시간 전', likes=29, hue='#3a4a6a',
      en='if we go, I am not sitting at the back again. that is my only condition',
      ko='가면 나는 다시 맨 뒤에 안 앉음. 그게 유일한 조건임'),
 dict(user='@anon_7734', agoEn='9h', agoKo='9시간 전', likes=41, hue='#6a6a72',
      en='the permission slip does not exist. the trip does not exist. we are all going on the same fake trip',
      ko='동의서도 없고 여행도 없음. 다 같이 없는 여행 가는 중임'),
]

NEW['fmk'] = [
 dict(user='@anon_2204', agoEn='18h', agoKo='18시간 전', likes=66, hue='#6a6a72',
      en='the answer is marry Spider-Man, kill the question, and remember this is a school board',
      ko='답은 “스파이더맨과 결혼, 질문은 죽이기, 그리고 여긴 학교 게시판이라는 걸 기억하기”'),
 dict(user='@lunch_table_4', agoEn='16h', agoKo='16시간 전', likes=102, hue='#3a5a4a',
      en='this thread is why we had an assembly about online behaviour. thanks guys',
      ko='이 스레드 덕분에 인터넷 예절 교육 받았음. 고맙다 얘들아',
      replies=[dict(user='@anon_7788', agoEn='14h', agoKo='14시간 전', likes=31, hue='#6a6a72',
                    en='worth it', ko='그럴 만했음')]),
 dict(user='@english_teacher_2', agoEn='10h', agoKo='10시간 전', likes=58, hue='#3a4a6a',
      en='nobody has answered the actual question and I have read all forty comments',
      ko='아무도 원래 질문에 답을 안 했고 나는 댓글 마흔 개를 다 읽었음'),
]

for post_id, items in NEW.items():
    block = '\n' + '\n'.join(render(c) for c in items)
    src = inject(src, post_id, block)

io.open(PATH, 'w', encoding='utf-8').write(src)
print('community threads updated')
