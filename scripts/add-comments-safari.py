# one-off content expansion for src/data/comments.js (safari article threads)
import json, io

PATH = 'src/data/comments.js'
src = io.open(PATH, encoding='utf-8').read()
def s(v): return json.dumps(v, ensure_ascii=False)

def render(c, indent=4):
    pad = ' ' * indent
    replies = c.get('replies') or []
    if not replies:
        return (f'{pad}{{ user: {s(c["user"])}, agoEn: {s(c["agoEn"])}, agoKo: {s(c["agoKo"])}, '
                f'en: {s(c["en"])}, ko: {s(c["ko"])}, likes: {s(c["likes"])}, hue: {s(c["hue"])} }},')
    out = [f'{pad}{{',
           f'{pad}  user: {s(c["user"])}, agoEn: {s(c["agoEn"])}, agoKo: {s(c["agoKo"])}, likes: {s(c["likes"])}, hue: {s(c["hue"])},',
           f'{pad}  en: {s(c["en"])},',
           f'{pad}  ko: {s(c["ko"])},',
           f'{pad}  replies: [']
    for r in replies:
        out.append(f'{pad}    {{ user: {s(r["user"])}, agoEn: {s(r["agoEn"])}, agoKo: {s(r["agoKo"])}, en: {s(r["en"])}, ko: {s(r["ko"])}, likes: {s(r["likes"])}, hue: {s(r["hue"])} }},')
    out += [f'{pad}  ],', f'{pad}}},']
    return '\n'.join(out)

def inject(text, key, block):
    for pat in (f"\n  '{key}': [", f"\n  {key}: ["):
        if pat in text:
            start = text.index(pat)
            break
    else:
        raise KeyError(key)
    close = text.index('\n  ],\n', start)
    return text[:close + 1] + block + text[close + 1:]

NEW = {}

NEW['avengers-split'] = [
 dict(user='@treaty_lawyer', agoEn='3 hours ago', agoKo='3시간 전', likes='4.4K', hue='#3a4a6a',
      en='a panel with no chair and 117 signatures is not a framework, it is a group chat',
      ko='위원장도 없이 서명만 117개인 위원회는 체제가 아니라 단체 채팅방임'),
 dict(user='@rhodes_watch', agoEn='2 hours ago', agoKo='2시간 전', likes='7.2K', hue='#2a4a5a',
      en='Rhodes walking again after that fall is the only good news in this entire article',
      ko='그 낙상 뒤에 로즈가 다시 걷는다는 게 이 기사 전체에서 유일한 좋은 소식임',
      replies=[dict(user='@veteran_nyc', agoEn='2 hours ago', agoKo='2시간 전', likes='1.8K', hue='#3a5a4a',
                    en='light duty is still duty. ask anyone who has done it',
                    ko='가벼운 임무도 임무임. 해본 사람한테 물어봐')]),
 dict(user='@sokovia_2008', agoEn='2 hours ago', agoKo='2시간 전', likes='5.5K', hue='#6a3a4a',
      en='none of the countries signing this remember Sokovia. the ones who remember are not signing',
      ko='사인한 나라 중 소코비아를 기억하는 나라는 없음. 기억하는 쪽은 사인을 안 함'),
 dict(user='@newspaper_truther', agoEn='1 hour ago', agoKo='1시간 전', likes='2.9K', hue='#3a4a5a',
      en='the last line about a phone nobody has answered since June is the best writing this paper has done all year',
      ko='6월부터 아무도 받지 않는 전화번호로 끝나는 마지막 문장이 올해 이 신문 최고의 글임'),
]

NEW['tony-pepper-marriage'] = [
 dict(user='@press_corps_intern', agoEn='3 hours ago', agoKo='3시간 전', likes='8.4K', hue='#4a3a5a',
      en='I was in that room. the sound when he said “engagement” was twelve people realising they filed the wrong story',
      ko='그 방에 있었음. “약혼”이라고 하는 순간 열두 명이 엉뚱한 기사를 쓴 걸 깨닫는 소리가 났음'),
 dict(user='@rings_honest', agoEn='3 hours ago', agoKo='3시간 전', likes='5.2K', hue='#7a4a2a',
      en='the part that gets me is him asking security for “the thing.” he did not even name the ring',
      ko='제일 웃긴 건 경호원한테 “그거” 달라고 한 부분임. 반지라는 말도 안 했음',
      replies=[dict(user='@deleted_scene', agoEn='4 hours ago', agoKo='4시간 전', likes='1.4K', hue='#3a6a6a',
                    en='he also forgot where he put it. Happy remembered for eight years',
                    ko='어디 뒀는지도 잊었음. 해피가 8년을 기억했는데')]),
 dict(user='@skeptical_married', agoEn='2 hours ago', agoKo='2시간 전', likes='3.1K', hue='#2f5a3a',
      en='eight years to ask. I asked my wife after three months and she still brings it up',
      ko='8년 만에 물어봄. 나는 석 달 만에 물어봤는데 아내가 아직도 이 얘길 함'),
 dict(user='@front_page_edit', agoEn='1 hour ago', agoKo='1시간 전', likes='2.2K', hue='#6a2a2a',
      en='the paper ran a wedding notice above a wanted list. our editor called it “balance” and went to lunch',
      ko='신문이 수배 명단 위에 결혼 발표를 실었음. 편집장은 “균형”이라 하고 점심 먹으러 감'),
]

NEW['ironman-patrol'] = [
 dict(user='@forest_hills_roof', agoEn='40 minutes ago', agoKo='40분 전', likes='6.8K', hue='#3b5b8c',
      en='I saw them from my roof. Iron Man was going slowly. like, waiting slowly',
      ko='옥상에서 봤음. 아이언맨이 느리게 갔음. 뭐랄까, 기다리듯이'),
 dict(user='@photog_queens', agoEn='35 minutes ago', agoKo='35분 전', likes='3.4K', hue='#7a4a2a',
      en='a reader photo at 6:12 p.m. with the wing reflection matching the building is a good photo, not a good story',
      ko='6시 12분 제보 사진에 날개 반사가 건물이랑 맞는 건 좋은 사진이지 좋은 기사는 아님'),
 dict(user='@avengers_nobody', agoEn='28 minutes ago', agoKo='28분 전', likes='4.9K', hue='#2a5a6a',
      en='they flew over my bus stop and every single person got off to look. the driver waited',
      ko='우리 버스 정류장 위로 날아갔는데 모든 사람이 내려서 봄. 기사님도 기다려줌',
      replies=[dict(user='@bus_driver_local', agoEn='22 minutes ago', agoKo='22분 전', likes='1.2K', hue='#6a4a2a',
                    en='I would have waited too',
                    ko='나도 기다렸을 거임')]),
 dict(user='@probationary_watch', agoEn='16 minutes ago', agoKo='16분 전', likes='2.7K', hue='#5a3a7a',
      en='“another audition that ends badly” is a weirdly sad sentence for a photo caption',
      ko='“또 나쁘게 끝날 오디션”은 사진 캡션치고 이상하게 슬픈 문장임'),
]

NEW['menace'] = [
 dict(user='@ink_and_opinion', agoEn='5 hours ago', agoKo='5시간 전', likes='4.1K', hue='#6a2a2a',
      en='asking “why the mask” in an article under a byline is certainly a choice',
      ko='바이라인 달고 쓰는 기사에서 “왜 마스크냐”고 묻는 건 확실히 선택임'),
 dict(user='@subway_rider_7', agoEn='4 hours ago', agoKo='4시간 전', likes='3.3K', hue='#3a5a4a',
      en='the webs on the subway are real and they are on the 7 train handrails. I have held one',
      ko='지하철 거미줄 진짜임. 7호선 손잡이에 있음. 나 잡아봤음'),
 dict(user='@copy_editor_night', agoEn='3 hours ago', agoKo='3시간 전', likes='2.5K', hue='#4a3a6a',
      en='the “not a menace, a MENACE” line has been on our whiteboard for a week. nobody will erase it',
      ko='“골칫거리가 아니라 골칫거리(MENACE)” 문장이 일주일째 화이트보드에 있음. 아무도 안 지움',
      replies=[dict(user='@intern_who_tried', agoEn='1 day ago', agoKo='1일 전', likes=980, hue='#3a4a5a',
                    en='I erased it. it came back with a smiley face',
                    ko='내가 지웠음. 웃는 얼굴이랑 같이 돌아왔음')]),
 dict(user='@daily_reader_04', agoEn='2 hours ago', agoKo='2시간 전', likes='5.9K', hue='#2f7a6a',
      en='this paper hates him and still prints a photo of him every week. circulation is circulation',
      ko='이 신문은 그를 싫어하면서 매주 사진을 실음. 발행부수는 발행부수니까'),
 dict(user='@third_ave_local', agoEn='1 hour ago', agoKo='1시간 전', likes='3.8K', hue='#3b5b8c',
      en='he stopped a guy from breaking into my building and then apologised for the noise',
      ko='우리 건물 털려는 놈을 막아줬는데 시끄러워서 미안하다고 했음'),
]

NEW['internship'] = [
 dict(user='@chem_major_2017', agoEn='2 days ago', agoKo='2일 전', likes='2.8K', hue='#7a5a2a',
      en='“the general area of figuring things out” is the only honest job posting I have ever read',
      ko='“대충 문제를 풀어내는 분야”는 내가 본 유일하게 정직한 채용 공고임'),
 dict(user='@stark_watch_hr', agoEn='1 day ago', agoKo='1일 전', likes='1.6K', hue='#3a4a6a',
      en='they closed applications early last year because the server melted. get in on day one',
      ko='작년엔 서버가 터져서 조기 마감했음. 첫날 넣어'),
 dict(user='@intern_number_4412', agoEn='1 day ago', agoKo='1일 전', likes='1.9K', hue='#6a3a6a',
      en='I got a rejection letter that was one sentence long. a polite sentence. still',
      ko='거절 메일이 한 문장이었음. 정중한 문장이었음. 그래도'),
 dict(user='@parent_of_applicant', agoEn='20 hours ago', agoKo='20시간 전', likes='2.3K', hue='#2f5a3a',
      en='my son has been reading the same physics book for a month. I have never seen him like this',
      ko='아들이 한 달째 같은 물리책을 읽고 있음. 저런 모습은 처음 봄'),
 dict(user='@queens_library_2f', agoEn='12 hours ago', agoKo='12시간 전', likes='1.1K', hue='#3a6a6a',
      en='the study room on the second floor is full of people applying. bring a charger',
      ko='2층 열람실이 지원자로 꽉 찼음. 충전기 가져와'),
]

NEW['mysterio'] = [
 dict(user='@retraction_watch', agoEn='6 hours ago', agoKo='6시간 전', likes='18K', hue='#3a4a6a',
      en='a paper that prints a name from a dead man’s video without a second source is not a paper',
      ko='죽은 사람 영상 하나로 이름을 싣는 신문은 신문이 아님'),
 dict(user='@midtown_student_2024', agoEn='5 hours ago', agoKo='5시간 전', likes='12K', hue='#5a3a7a',
      en='our school put out a statement asking for privacy and half the comments are asking for his address',
      ko='우리 학교가 사생활 보호를 요청하는 성명을 냈는데 댓글 절반이 집 주소를 물음',
      replies=[dict(user='@privacy_nerd', agoEn='3 hours ago', agoKo='3시간 전', likes='5.6K', hue='#3a5a4a',
                    en='this is exactly how it starts. every single time',
                    ko='항상 이렇게 시작함. 한 번도 안 빼놓고')]),
 dict(user='@legal_observer_ny', agoEn='4 hours ago', agoKo='4시간 전', likes='9.4K', hue='#2a4a5a',
      en='being named in a video is not a charge. read this twice before you share it',
      ko='영상에 이름이 나오는 건 혐의가 아님. 공유하기 전에 두 번 읽어'),
 dict(user='@bugle_retired_editor', agoEn='3 hours ago', agoKo='3시간 전', likes='7.7K', hue='#6a2a2a',
      en='I worked there for twenty years. we would never have run this without a second source. never',
      ko='거기서 20년 일했음. 두 번째 출처 없이는 절대 안 실었음. 절대'),
 dict(user='@times_square_tourist', agoEn='2 hours ago', agoKo='2시간 전', likes='4.3K', hue='#7a4a2a',
      en='I was in Times Square when the screens changed. nobody knew what to do, so everybody filmed',
      ko='전광판이 바뀔 때 타임스퀘어에 있었음. 다들 뭘 해야 할지 몰라서 그냥 찍었음'),
]

NEW['nightmonkey'] = [
 dict(user='@hellskitchen_landlord', agoEn='8 hours ago', agoKo='8시간 전', likes='3.6K', hue='#5b3fa8',
      en='he fixed my building’s lock at 2 a.m. and would not take cash',
      ko='새벽 2시에 우리 건물 잠금장치를 고쳐줬음. 현금은 안 받음'),
 dict(user='@court_reporter_ny', agoEn='7 hours ago', agoKo='7시간 전', likes='2.9K', hue='#3a4a6a',
      en='“do you have a lawyer” is not a threat, it is a referral. I have watched this in real courtrooms',
      ko='“변호사 있냐”는 협박이 아니라 소개임. 실제 법정에서 봤음'),
 dict(user='@daredevil_denier', agoEn='6 hours ago', agoKo='6시간 전', likes='4.8K', hue='#6a2a2a',
      en='it is a guy in a red suit doing stairs at speed. that is not teleporting, that is cardio',
      ko='빨간 옷 입은 사람이 계단을 빠르게 오르는 거임. 순간이동 아니고 유산소임',
      replies=[dict(user='@stair_climber_nyc', agoEn='5 hours ago', agoKo='5시간 전', likes='2.1K', hue='#2f6a5a',
                    en='thirty flights in under two minutes. that is not cardio, that is a career',
                    ko='2분 안에 30층임. 유산소 아니라 직업임')]),
 dict(user='@12th_pct_insider', agoEn='4 hours ago', agoKo='4시간 전', likes='3.1K', hue='#6a4a2a',
      en='the mask situation is out of hand and the department’s plan is a press release',
      ko='가면 사태는 통제 불능인데 부서의 대책은 보도자료 한 장임'),
 dict(user='@blind_lawyer_joke', agoEn='2 hours ago', agoKo='2시간 전', likes='5.2K', hue='#3a5a4a',
      en='every witness says the same thing: he asked if they were okay and then left',
      ko='목격자마다 같은 말을 함: 괜찮냐고 묻고는 떠났다고'),
]

NEW['mit'] = [
 dict(user='@essay_reader_nyc', agoEn='3 days ago', agoKo='3일 전', likes='2.4K', hue='#8b1a1a',
      en='the radiator line is the only essay opening I remember from this whole cycle',
      ko='이번 입시 전체에서 기억나는 유일한 에세이 첫 문장이 라디에이터 얘기임'),
 dict(user='@college_counselor', agoEn='2 days ago', agoKo='2일 전', likes='1.8K', hue='#3a5a7a',
      en='every kid from Queens is writing about a radiator now. congratulations and also sorry',
      ko='이제 퀸즈 애들 다 라디에이터로 씀. 축하하고, 동시에 미안'),
 dict(user='@mit_sophomore', agoEn='2 days ago', agoKo='2일 전', likes='3.7K', hue='#4a3a6a',
      en='one of the 1,200 here. I have never met so many people who describe explosions politely',
      ko='여기 뽑힌 1200명 중 한 명임. 폭발을 점잖게 표현하는 사람을 이렇게 많이 만난 건 처음'),
 dict(user='@deferred_again', agoEn='1 day ago', agoKo='1일 전', likes='1.3K', hue='#6a5a2a',
      en='deferred. read this article. felt worse. applied again next year',
      ko='유예됨. 이 기사 읽고 더 우울해짐. 그래도 다음 해 또 지원함'),
 dict(user='@queens_historian_2', agoEn='18 hours ago', agoKo='18시간 전', likes='1.1K', hue='#3a6a6a',
      en='MIT admitting 1,200 and the city acting like it is a scandal. it is just school',
      ko='MIT가 1200명 뽑은 걸 도시가 스캔들처럼 말함. 그냥 학교임'),
]

NEW['blip'] = [
 dict(user='@five_years_short', agoEn='6 days ago', agoKo='6일 전', likes='7.8K', hue='#1f4e79',
      en='the line about missing each other’s deaths is the most honest thing about the Blip I have read',
      ko='서로의 죽음을 놓쳤다는 문장이 블립에 대해 읽은 가장 정직한 말임'),
 dict(user='@social_worker_bx', agoEn='5 days ago', agoKo='5일 전', likes='5.4K', hue='#3a4a6a',
      en='the housing programme closes in June and the waitlist is fourteen thousand names long',
      ko='주거 지원이 6월에 마감인데 대기 명단이 1만 4천 명임'),
 dict(user='@blipped_dad', agoEn='4 days ago', agoKo='4일 전', likes='11K', hue='#6a3a4a',
      en='my son is twenty-six and I am still thirty-four. he calls me by my first name now',
      ko='아들은 스물여섯이고 나는 아직 서른넷임. 이제 나를 이름으로 부름',
      replies=[dict(user='@therapist_nyc', agoEn='4 days ago', agoKo='4일 전', likes='3.2K', hue='#3a5a4a',
                    en='this is more common than you think and it is workable',
                    ko='생각보다 흔한 일이고 충분히 다룰 수 있음')]),
 dict(user='@transit_worker_blip', agoEn='3 days ago', agoKo='3일 전', likes='4.1K', hue='#2a4a6a',
      en='five years of empty platforms and then all of it back in one afternoon',
      ko='5년 동안 텅 빈 승강장이었는데 어느 오후에 전부 돌아옴'),
 dict(user='@name_check', agoEn='2 days ago', agoKo='2일 전', likes='2.6K', hue='#5a3a6a',
      en='“blipped” is not a kind word, but there was no kind word, so people made one',
      ko='“블립됨”은 친절한 말이 아니지만 친절한 말이 없어서 사람들이 만든 말임'),
]

NEW['fire'] = [
 dict(user='@third_floor_tenant', agoEn='8 hours ago', agoKo='8시간 전', likes='22K', hue='#6a2a3a',
      en='my neighbour’s kid was the one on the fourth floor. we did not know she was home',
      ko='옆집 아이가 4층에 있었음. 집에 있는 줄도 몰랐음'),
 dict(user='@fire_academy_ny', agoEn='6 hours ago', agoKo='6시간 전', likes='8.9K', hue='#2a4a5a',
      en='nineteen years of service and still learning from a man who will not stay for a photo',
      ko='19년 했는데 사진도 안 남기는 사람한테 계속 배움'),
 dict(user='@photo_desk_nyc', agoEn='5 hours ago', agoKo='5시간 전', likes='6.6K', hue='#3a4a6a',
      en='the only usable frame is a shadow on a brick wall. our front page ran a shadow',
      ko='쓸 만한 프레임이 벽돌벽 그림자 하나뿐이었음. 1면에 그림자를 실었음',
      replies=[dict(user='@design_desk', agoEn='4 hours ago', agoKo='4시간 전', likes='2.4K', hue='#5a3a7a',
                    en='and it was the best front page of the year',
                    ko='그게 올해 최고의 1면이었음')]),
 dict(user='@west44_bodega', agoEn='4 hours ago', agoKo='4시간 전', likes='5.7K', hue='#6a4a2a',
      en='the deli on the corner stayed open all night and handed out water. nobody wrote about that',
      ko='골목 가게가 밤새 문 열고 물을 나눠줬음. 아무도 안 씀'),
 dict(user='@night_shift_nurse', agoEn='3 hours ago', agoKo='3시간 전', likes='9.1K', hue='#2f6a5a',
      en='twelve patients, four hospitals, everyone walked out. that does not happen',
      ko='환자 12명, 병원 4곳, 전원 걸어서 나감. 그런 일은 안 일어남'),
 dict(user='@spidey_myth_check', agoEn='2 hours ago', agoKo='2시간 전', likes='4.2K', hue='#3a5a4a',
      en='for fifteen years the answer has been “he left before we could ask.” maybe stop asking',
      ko='15년째 답이 “물어보기 전에 떠났다”임. 이제 그만 물어봐도 될 듯'),
]

NEW['grateful'] = [
 dict(user='@podcast_producer', agoEn='3 days ago', agoKo='3일 전', likes='4.9K', hue='#7b3fa0',
      en='we cut eleven minutes of one pause and it is still the longest silence on the show',
      ko='침묵 하나에서 11분을 잘라냈는데도 방송에서 제일 긴 침묵임'),
 dict(user='@ep42_rewind', agoEn='3 days ago', agoKo='3일 전', likes='6.2K', hue='#3a5a4a',
      en='the way he says “I remember the feeling” is how you talk about someone you lost, not someone you forgot',
      ko='“느낌은 기억해”라고 말하는 방식은 잊은 사람이 아니라 잃은 사람 얘기할 때 나오는 말임'),
 dict(user='@mail_carrier_queens', agoEn='2 days ago', agoKo='2일 전', likes='5.5K', hue='#2f6a7a',
      en='I deliver to that block. the porch light is on every night. the mailbox is empty',
      ko='그 블록에 우편물을 배달함. 현관등은 매일 밤 켜져 있음. 우편함은 비어 있음',
      replies=[dict(user='@porchlight_watch', agoEn='2 days ago', agoKo='2일 전', likes='1.9K', hue='#4a3a5a',
                    en='ninety-two thousand people just went quiet reading this',
                    ko='9만 2천 명이 이 댓글 읽고 조용해짐')]),
 dict(user='@radio_voice_coach', agoEn='1 day ago', agoKo='1일 전', likes='3.4K', hue='#6a3a4a',
      en='Betty Brant could read a phone book. she asks one question and then lets it sit',
      ko='베티 브랜트는 전화번호부도 읽을 수 있음. 질문 하나 하고 기다려줌'),
 dict(user='@someone_from_queens', agoEn='20 hours ago', agoKo='20시간 전', likes='7.1K', hue='#2a4a4a',
      en='he says “in high school” and then stops himself. I rewound that three times',
      ko='“고등학교 때”라고 말하다가 스스로 멈춤. 세 번 돌려봤음'),
]

NEW['fisk'] = [
 dict(user='@harbor_pilot', agoEn='1 day ago', agoKo='1일 전', likes='6.1K', hue='#8a1c1c',
      en='the containers come in at 3 a.m. and the manifests say “machinery.” it is not machinery',
      ko='새벽 3시에 컨테이너가 들어오는데 서류엔 “기계류”라고 되어 있음. 기계 아님'),
 dict(user='@armored_car_driver', agoEn='22 hours ago', agoKo='22시간 전', likes='8.3K', hue='#3a4a6a',
      en='I drive one of those cars. we have been told to stop using the east route',
      ko='그 장갑차 중 하나를 몲. 동쪽 경로는 쓰지 말라고 들었음',
      replies=[dict(user='@dispatcher_ny', agoEn='18 hours ago', agoKo='18시간 전', likes='3.0K', hue='#2a5a6a',
                    en='and nobody will put that in writing. noticed',
                    ko='그리고 아무도 그걸 문서로 안 남김. 눈치 챘음')]),
 dict(user='@14th_ave_tenant', agoEn='16 hours ago', agoKo='16시간 전', likes='2.8K', hue='#6a2a4a',
      en='eleven times this month the department declined to comment. that is a number, not a policy',
      ko='이번 달에만 열한 번 언급을 거부함. 그건 정책이 아니라 숫자임'),
 dict(user='@legal_aid_south', agoEn='10 hours ago', agoKo='10시간 전', likes='4.6K', hue='#3a5a4a',
      en='Fisk is in a cell and his network is not. nobody wants to say that out loud',
      ko='피스크는 감방에 있고 조직은 아님. 아무도 그 말을 입 밖에 안 내려 함'),
 dict(user='@twelfth_precinct_ret', agoEn='6 hours ago', agoKo='6시간 전', likes='3.9K', hue='#6a4a2a',
      en='I retired in 2028. the crates were moving then too. same route, same hour',
      ko='2028년에 은퇴했음. 그때도 상자가 움직였음. 같은 경로, 같은 시간'),
]

NEW['ao3-mysterios'] = [
 dict(user='@tag_wrangler_2030', agoEn='6 hours ago', agoKo='6시간 전', likes='8.1K', hue='#8a1c2c',
      en='four hundred kudos an hour and not one of you is tagging it correctly',
      ko='한 시간에 쿠도스 400개인데 아무도 태그를 제대로 안 달았음'),
 dict(user='@drone_enthusiast', agoEn='5 hours ago', agoKo='5시간 전', likes='6.6K', hue='#3a4a6a',
      en='the drone choreography tag is doing more for this fandom than the actual movies did',
      ko='드론 안무 태그가 실제 영화보다 이 팬덤에 더 많은 일을 하고 있음',
      replies=[dict(user='@ten_mysterios_stan', agoEn='5 hours ago', agoKo='5시간 전', likes='3.4K', hue='#5a3a6a',
                    en='chapter seven has a formation diagram. a DIAGRAM',
                    ko='7장에 대형 도해가 있음. 도해')]),
 dict(user='@spidey_tag_reader', agoEn='4 hours ago', agoKo='4시간 전', likes='5.9K', hue='#2a4a5a',
      en='reading the tag “Spidey Needs a Hug” and then remembering the London footage is a whole emotional loop',
      ko='“Spidey Needs a Hug” 태그를 읽고 런던 영상을 떠올리는 무한 루프에 빠짐'),
 dict(user='@archive_mod_volunteer', agoEn='2 hours ago', agoKo='2시간 전', likes='4.5K', hue='#6a2a2a',
      en='the author’s notes are funnier than most published books. please keep writing. please stop this',
      ko='작가의 말이 대부분의 출간작보다 웃김. 계속 써주세요. 제발 그만두세요'),
]

for key, items in NEW.items():
    block = '\n' + '\n'.join(render(c) for c in items)
    src = inject(src, key, block)

io.open(PATH, 'w', encoding='utf-8').write(src)
print('safari threads updated')
