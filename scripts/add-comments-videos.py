# one-off content expansion for src/data/comments.js (video threads)
import json, io, re, sys

PATH = 'src/data/comments.js'
src = io.open(PATH, encoding='utf-8').read()

def s(v):
    return json.dumps(v, ensure_ascii=False)

def render(c, indent):
    pad = ' ' * indent
    lines = []
    replies = c.get('replies') or []
    if not replies:
        head = (f'{pad}{{ user: {s(c["user"])}, agoEn: {s(c["agoEn"])}, agoKo: {s(c["agoKo"])}, '
                f'en: {s(c["en"])}, ko: {s(c["ko"])}, likes: {s(c["likes"])}, hue: {s(c["hue"])} }},')
        lines.append(head)
    else:
        lines.append(f'{pad}{{')
        lines.append(f'{pad}  user: {s(c["user"])}, agoEn: {s(c["agoEn"])}, agoKo: {s(c["agoKo"])}, likes: {s(c["likes"])}, hue: {s(c["hue"])},')
        lines.append(f'{pad}  en: {s(c["en"])},')
        lines.append(f'{pad}  ko: {s(c["ko"])},')
        lines.append(f'{pad}  replies: [')
        for r in replies:
            lines.append(f'{pad}    {{ user: {s(r["user"])}, agoEn: {s(r["agoEn"])}, agoKo: {s(r["agoKo"])}, en: {s(r["en"])}, ko: {s(r["ko"])}, likes: {s(r["likes"])}, hue: {s(r["hue"])} }},')
        lines.append(f'{pad}  ],')
        lines.append(f'{pad}}},')
    return '\n'.join(lines)

def inject(text, key, block, section_start=None):
    """insert block before the closing `  ],` of array `key: [`"""
    start = text.index(f'\n  {key}: [')
    close = text.index('\n  ],\n', start)
    return text[:close + 1] + block + text[close + 1:]

NEW = {}

NEW['y2'] = [
 dict(user='@sticker_sheet_hoarder', agoEn='9 months ago', agoKo='9개월 전', likes='742', hue='#7a5a3a',
      en='the part where you drop the same piece four times in a row is the most honest thing on this website',
      ko='같은 조각을 네 번 연속 떨어뜨리는 장면이 이 사이트에서 제일 정직한 순간임'),
 dict(user='@coffeeandbricks', agoEn='7 months ago', agoKo='7개월 전', likes='918', hue='#3a4a6a',
      en='“one broken friendship (just kidding)” is doing a lot of work in that description',
      ko='“깨진 우정 하나(농담)”이라는 문구가 설명에서 혼자 일 다 하고 있음'),
 dict(user='@nightbuildclub', agoEn='6 months ago', agoKo='6개월 전', likes='455', hue='#2f6a5a',
      en='building at 2 a.m. with a documentary in the background is the correct way to do this',
      ko='새벽 2시에 다큐 틀어놓고 조립하는 게 정답임',
      replies=[dict(user='@latenightlifter', agoEn='5 months ago', agoKo='5개월 전', likes=97, hue='#6a4a3a',
                    en='correct until you start sorting by colour at 3 a.m. and lose your mind',
                    ko='3시에 색깔별로 정리하기 시작하면 정답이 아니라 정신줄임')]),
 dict(user='@supervisor_cat', agoEn='4 months ago', agoKo='4개월 전', likes='1.3K', hue='#2f7a6a',
      en='my cat supervised a build like this once. she sat on the instructions for two hours',
      ko='우리 고양이도 이런 조립을 감독한 적 있음. 설명서 위에 두 시간 앉아 있었음'),
 dict(user='@piece_09', agoEn='3 months ago', agoKo='3개월 전', likes='2.6K', hue='#8c3a3a',
      en='8 months is fine. I started mine in 2014. it is a coffee table now',
      ko='8개월이면 괜찮음. 나는 2014년에 시작했는데 지금은 커피 테이블임'),
]

NEW['y3'] = [
 dict(user='@taking_notes_wrong', agoEn='2 years ago', agoKo='2년 전', likes=890, hue='#3a4a7a',
      en='I wrote down “elevator” and then drew a small elevator. that is the whole notebook',
      ko='“엘리베이터”라고 적고 작은 엘리베이터를 그렸음. 그게 노트 전부임'),
 dict(user='@fluids_ta', agoEn='1 year ago', agoKo='1년 전', likes='1.4K', hue='#4a5a3a',
      en='the part at 34:12 where he says “this is why you do not jump” is free advice for a whole city',
      ko='34:12에서 “그래서 뛰면 안 되는 거야”라고 하는 부분은 도시 전체를 위한 무료 조언임',
      replies=[dict(user='@physics_adjacent', agoEn='11 months ago', agoKo='11개월 전', likes=320, hue='#5a3a6a',
                    en='and yet everyone in these comments has jumped in an elevator at least once',
                    ko='그런데도 이 댓글창 전원이 엘리베이터에서 한 번은 뛰어봤음')]),
 dict(user='@subtitles_only', agoEn='1 year ago', agoKo='1년 전', likes=268, hue='#6a3a6a',
      en='watching this muted and guessing the physics from his hands is a better class',
      ko='무음으로 보고 손짓만으로 물리학을 추측하는 게 더 나은 수업임'),
 dict(user='@dropped_out_physics', agoEn='8 months ago', agoKo='8개월 전', likes=512, hue='#3a6a6a',
      en='came for the exam, stayed for the part where he argues with a student for six minutes',
      ko='시험 때문에 왔는데 학생이랑 6분 동안 논쟁하는 부분 보고 남음'),
 dict(user='@landing_gear', agoEn='6 months ago', agoKo='6개월 전', likes=186, hue='#7a4a2a',
      en='1.5x is fine until he starts deriving, and then you are just watching paint dry in fast motion',
      ko='1.5배속 괜찮은데 유도 들어가면 그냥 빠르게 마르는 페인트 보는 기분임'),
]

NEW['y4'] = [
 dict(user='@ranked_by_vibes', agoEn='3 years ago', agoKo='3년 전', likes='5.2K', hue='#7a2a2a',
      en='putting “the one you are thinking of” at number one is either genius or cowardice',
      ko='“지금 생각하는 그 장면”을 1위에 둔 게 천재인지 겁쟁이인지 모르겠음'),
 dict(user='@practical_lightsaber', agoEn='2 years ago', agoKo='2년 전', likes='3.8K', hue='#3a3a6a',
      en='nobody ever talks about how the guard rails are more dangerous than the villains',
      ko='아무도 난간이 빌런보다 위험하다는 얘기를 안 함',
      replies=[dict(user='@osha_jedi', agoEn='2 years ago', agoKo='2년 전', likes='1.1K', hue='#4a5a3a',
                    en='the empire had a workplace safety budget of zero and it shows',
                    ko='제국의 산업안전 예산은 0이었고 그게 다 보임')]),
 dict(user='@trilogy_neutral', agoEn='2 years ago', agoKo='2년 전', likes='2.2K', hue='#3a5a4a',
      en='ranking fights without ranking the music is a half-finished job',
      ko='음악 빼고 싸움만 순위 매기면 반쪽짜리임'),
 dict(user='@foley_artist_fan', agoEn='1 year ago', agoKo='1년 전', likes='4.9K', hue='#6a5a2a',
      en='the sound of a saber turning on is the only thing I want played at my funeral',
      ko='광선검 켜지는 소리만은 내 장례식에서 틀어줬으면 함'),
 dict(user='@uncle_watched_these', agoEn='11 months ago', agoKo='11개월 전', likes='1.7K', hue='#8a1c2b',
      en='my uncle insisted the prequels were good and then made me watch all three in one night. he was right and I am tired',
      ko='삼촌이 프리퀄 좋다고 우기면서 하룻밤에 세 편 다 보게 함. 삼촌 말이 맞았고 나는 피곤함'),
]

NEW['y5'] = [
 dict(user='@frame_by_frame', agoEn='5 hours ago', agoKo='5시간 전', likes='21K', hue='#3b5b8c',
      en='the “exposure” is a video of a video played on a billboard. that is the entire evidence',
      ko='“폭로”라는 게 전광판에 틀어진 영상을 찍은 영상임. 그게 증거 전부임',
      replies=[dict(user='@bugle_intern', agoEn='4 hours ago', agoKo='4시간 전', likes='6.4K', hue='#6a2a2a',
                    en='and the audio is ripped from a livestream. we know. we asked',
                    ko='그리고 오디오는 생중계에서 따온 거임. 우리도 앎. 물어봤음')]),
 dict(user='@midtown_parent', agoEn='4 hours ago', agoKo='4시간 전', likes='11K', hue='#7a3a5a',
      en='my kid goes to school with someone in this video and now there are vans parked outside the building',
      ko='우리 애가 이 영상에 나오는 누군가랑 같은 학교 다니는데 지금 건물 밖에 밴이 서 있음'),
 dict(user='@lawyer_adjacent', agoEn='3 hours ago', agoKo='3시간 전', likes='8.8K', hue='#3a4a6a',
      en='nineteen million views of a man who has never been charged with anything. think about that',
      ko='아무 혐의로도 기소된 적 없는 사람 영상이 1900만 뷰임. 한번 생각해봐'),
 dict(user='@media_lit_class', agoEn='2 hours ago', agoKo='2시간 전', likes='2.4K', hue='#4a5a3a',
      en='our teacher played this in class and then spent forty minutes taking it apart. best lesson this year',
      ko='선생님이 수업에 이거 틀고 40분 동안 뜯어보심. 올해 최고의 수업이었음'),
 dict(user='@queens_bodega', agoEn='1 hour ago', agoKo='1시간 전', likes='6.1K', hue='#2f7a6a',
      en='he bought a sandwich from us once and paid in coins. menace? maybe. cheap? no',
      ko='한 번 우리 가게에서 샌드위치 사면서 동전으로 냈음. 골칫거리? 그럴 수도. 짠돌이? 아님'),
]

NEW['y6'] = [
 dict(user='@essay_coach_nyc', agoEn='3 months ago', agoKo='3개월 전', likes='1.9K', hue='#4a3a6a',
      en='she says “be specific” nine times and every single time she is right. annoying',
      ko='“구체적으로 써라”를 아홉 번 말하는데 매번 맞음. 짜증나'),
 dict(user='@applicant_2029', agoEn='2 months ago', agoKo='2달 전', likes='3.1K', hue='#3a4a7a',
      en='watched this, rewrote my essay, got in. I am not saying it was this video. it was this video',
      ko='이거 보고 에세이 다시 썼더니 붙음. 이 영상 덕이라고는 안 할게. 이 영상 덕임',
      replies=[dict(user='@waitlist_again', agoEn='6 weeks ago', agoKo='6주 전', likes=780, hue='#6a3a4a',
                    en='1.4 million views and 1,200 spots is the funniest ratio on the internet',
                    ko='140만 뷰에 자리 1200개인 비율이 인터넷에서 제일 웃김')]),
 dict(user='@first_gen_student', agoEn='5 weeks ago', agoKo='5주 전', likes='2.7K', hue='#2f5a3a',
      en='the part about not having a “mentor story” hit harder than the essay advice',
      ko='“멘토 스토리”가 없다는 부분이 에세이 조언보다 더 와닿았음'),
 dict(user='@college_confidential', agoEn='4 weeks ago', agoKo='4주 전', likes=940, hue='#7a5a2a',
      en='the comments are 90% people asking for her stats. nobody wants to hear “read more books”',
      ko='댓글 90%가 스펙을 물어봄. “책을 더 읽어라”는 말은 아무도 듣고 싶어하지 않음'),
 dict(user='@ps_165_alum', agoEn='3 weeks ago', agoKo='3주 전', likes='1.5K', hue='#2f6a7a',
      en='she went to a public school in Queens and said the quiet part out loud: the essay is the only part you control',
      ko='퀸즈 공립학교 나왔고 다들 아는 말을 해줌: 에세이만이 네가 통제할 수 있는 부분임'),
]

NEW['y7'] = [
 dict(user='@hostel_bunk_4', agoEn='3 years ago', agoKo='3년 전', likes='2.8K', hue='#3a5a4a',
      en='$40 a day only works if you count the train ticket as a different trip',
      ko='하루 40달러는 기차표를 다른 여행으로 계산할 때만 성립함'),
 dict(user='@gelato_accountant', agoEn='2 years ago', agoKo='2년 전', likes='1.2K', hue='#6a5a2a',
      en='four euros for a small cup. I kept a spreadsheet. the spreadsheet is sad',
      ko='작은 컵이 4유로. 스프레드시트 만들었는데 슬퍼짐'),
 dict(user='@venice_auntie', agoEn='2 years ago', agoKo='2년 전', likes=990, hue='#7a4a2a',
      en='the trick is the bacari at 6 p.m. one drink, free snacks, dinner solved',
      ko='비결은 저녁 6시 바카리임. 한 잔에 안주 무료, 저녁 해결',
      replies=[dict(user='@backpacker_mk', agoEn='1 year ago', agoKo='1년 전', likes=410, hue='#3a6a6a',
                    en='this is the only useful comment on this video and it took four words',
                    ko='이 영상에서 유일하게 쓸모 있는 댓글인데 네 단어면 됨')]),
 dict(user='@lost_in_cannaregio', agoEn='1 year ago', agoKo='1년 전', likes='1.6K', hue='#2f7a6a',
      en='got lost for three hours and it was better than anything on the itinerary',
      ko='세 시간 길 잃었는데 일정표에 있던 어느 것보다 좋았음'),
 dict(user='@water_taxi_truth', agoEn='9 months ago', agoKo='9개월 전', likes='2.1K', hue='#5a3a7a',
      en='nobody warns you that the water taxi costs about as much as the flight',
      ko='수상 택시가 비행기 값이라는 건 아무도 경고해주지 않음'),
]

NEW['y8'] = [
 dict(user='@film_school_dropout', agoEn='1 year ago', agoKo='1년 전', likes='3.4K', hue='#4a3a5a',
      en='the shot where he films an empty chair for forty seconds is genuinely good and nobody is talking about it',
      ko='빈 의자를 40초 동안 찍는 장면이 진짜 좋은데 아무도 얘기 안 함'),
 dict(user='@ned_leeds_fan_no1', agoEn='10 months ago', agoKo='10개월 전', likes='2.2K', hue='#3b5b8c',
      en='“a student film” is generous. it is 27 minutes of a guy being loyal and I watched it twice',
      ko='“학생 영화”라기엔, 27분 내내 한 사람의 의리 이야기인데 두 번 봤음'),
 dict(user='@hat_trick_hatter', agoEn='9 months ago', agoKo='9개월 전', likes='1.1K', hue='#7a3a5a',
      en='three hats in one airport shot. he is the only person who understood the assignment',
      ko='공항 장면 하나에 모자 세 개. 과제를 이해한 유일한 사람임'),
 dict(user='@lego_guest', agoEn='8 months ago', agoKo='8개월 전', likes='690', hue='#3a6a6a',
      en='the basement scene with the Death Star made me check if mine was still in the box. it is',
      ko='데스스타 나오는 지하실 장면 보고 내 것도 상자에 있는지 확인했음. 있음'),
 dict(user='@roommate_of_ned', agoEn='7 months ago', agoKo='7개월 전', likes='1.8K', hue='#2f5a3a',
      en='he says “guy in the chair” like it is a real job title and honestly? it should be',
      ko='“의자 뒤의 남자”를 진짜 직함처럼 말함. 솔직히 그렇게 불러야 함',
      replies=[dict(user='@hiring_manager_nyc', agoEn='6 months ago', agoKo='6개월 전', likes=520, hue='#6a4a2a',
                    en='put it on a resume and I will read it',
                    ko='이력서에 써서 가져오면 읽어보겠음')]),
 dict(user='@archive_nerd_2014', agoEn='5 months ago', agoKo='5개월 전', likes='1.4K', hue='#5a4a7a',
      en='this is the only documentary on this site about a friendship instead of a scandal. refreshing',
      ko='이 사이트에서 스캔들이 아니라 우정에 관한 유일한 다큐임. 신선함'),
]

NEW['y9'] = [
 dict(user='@fourthfloor_window', agoEn='4 hours ago', agoKo='4시간 전', likes='14K', hue='#6a2a3a',
      en='we were on the fire escape. he counted the windows out loud before he went in',
      ko='우리는 비상계단에 있었음. 들어가기 전에 창문을 소리 내서 세었음'),
 dict(user='@camera_never_lies', agoEn='3 hours ago', agoKo='3시간 전', likes='9.2K', hue='#2a3a5a',
      en='the video is 3:41 and he is in frame for eleven seconds. eleven',
      ko='영상은 3분 41초인데 화면에 11초 나옴. 11초',
      replies=[dict(user='@night_shift_edit', agoEn='2 hours ago', agoKo='2시간 전', likes='4.1K', hue='#3a5a4a',
                    en='and the audio picks up him apologizing to a door',
                    ko='그리고 오디오에 문한테 미안하다고 하는 소리까지 잡힘')]),
 dict(user='@bugle_copy_desk', agoEn='2 hours ago', agoKo='2시간 전', likes='6.8K', hue='#6a2a2a',
      en='we wrote “no name” in the caption for the fourth time this year. the style guide has a rule for it now',
      ko='올해 네 번째로 “이름 없음”을 캡션에 씀. 이제 스타일 가이드에 규정도 생김'),
 dict(user='@spreadsheet_dad', agoEn='2 hours ago', agoKo='2시간 전', likes='5.3K', hue='#3a4a6a',
      en='my kid asked why the news does not say his name and I did not have a good answer',
      ko='우리 애가 뉴스에 왜 이름이 없냐고 물었는데 좋은 답을 못 했음'),
 dict(user='@dock_worker_44', agoEn='1 hour ago', agoKo='1시간 전', likes='7.9K', hue='#2a4a5a',
      en='four minutes from the first siren to twelve people out. the trucks could not have been there that fast',
      ko='첫 사이렌에서 12명 구조까지 4분. 소방차가 그렇게 빨리 올 수는 없음'),
]

NEW['y10'] = [
 dict(user='@porchlight_again', agoEn='3 days ago', agoKo='3일 전', likes='5.6K', hue='#4a3a5a',
      en='the doorbell bit at 08:40 broke me. he leaves the light on but will not answer the door',
      ko='8분 40초의 초인종 얘기에서 무너졌음. 불은 켜두지만 문은 안 열음'),
 dict(user='@betty_brant_stan', agoEn='2 days ago', agoKo='2일 전', likes='4.4K', hue='#2f7a6a',
      en='Betty asking “do you remember his name” and then not pushing is the most respectful thing I have heard on a podcast',
      ko='베티가 “이름 기억나?” 물어보고 더 안 캐는 게 팟캐스트에서 들은 가장 배려 깊은 순간임'),
 dict(user='@audio_editor_life', agoEn='2 days ago', agoKo='2일 전', likes='3.9K', hue='#3a4a6a',
      en='you can hear the mic get moved when he goes quiet. somebody was trying not to cry in a studio',
      ko='조용해질 때 마이크 옮기는 소리가 들림. 스튜디오에서 누가 울지 않으려고 했던 거임'),
 dict(user='@grateful_ned_regular', agoEn='1 day ago', agoKo='1일 전', likes='3.2K', hue='#6a3a4a',
      en='42 episodes and the format never changed: one guest, one story, no name at the end',
      ko='42화인데 형식은 그대로임: 게스트 하나, 이야기 하나, 끝에 이름 없음'),
 dict(user='@queens_porch2', agoEn='20 hours ago', agoKo='20시간 전', likes='8.4K', hue='#2a4a4a',
      en='my mom leaves the porch light on too. there is nobody coming. we do not talk about it',
      ko='우리 엄마도 현관등을 켜둠. 오는 사람은 없음. 그 얘기는 안 함'),
]

NEW['y11'] = [
 dict(user='@docks_nightshift', agoEn='2 days ago', agoKo='2일 전', likes='6.2K', hue='#8a1c1c',
      en='we unload crates that are heavier than they should be and nobody asks. that is the job',
      ko='무게가 맞지 않는 상자를 내리고 있음. 아무도 안 물음. 그게 일임'),
 dict(user='@twelfth_pct_retired', agoEn='2 days ago', agoKo='2일 전', likes='5.4K', hue='#3a4a6a',
      en='the armored car that went missing last month turned up on a street that is not on the map',
      ko='지난달 사라진 장갑차가 지도에 없는 길에서 다시 나타남',
      replies=[dict(user='@map_nerd_nyc', agoEn='1 day ago', agoKo='1일 전', likes='2.1K', hue='#2f6a5a',
                    en='that is a loading dock under the FDR. it is not a street',
                    ko='그건 FDR 아래 하역장임. 길이 아님')]),
 dict(user='@hellskitchen_diner', agoEn='1 day ago', agoKo='1일 전', likes='3.3K', hue='#7a4a2a',
      en='Fisk goes away and the price of a coffee goes up. make of that what you will',
      ko='피스크가 사라지니 커피 값이 올랐음. 해석은 알아서'),
 dict(user='@bugle_reader_1987', agoEn='18 hours ago', agoKo='18시간 전', likes='2.6K', hue='#6a2a2a',
      en='the Bugle has been writing this same story since I was in school and nothing ever changes',
      ko='내가 학교 다닐 때부터 뷰글이 같은 기사를 쓰는데 달라지는 게 없음'),
 dict(user='@legal_aid_volunteer', agoEn='12 hours ago', agoKo='12시간 전', likes='4.8K', hue='#4a5a3a',
      en='the people who actually get hurt by this never make the article. eleven calls this week',
      ko='이 일로 실제로 다치는 사람들은 기사에 안 나옴. 이번 주에만 열한 통 받았음'),
]

NEW['y12'] = [
 dict(user='@shortfilm_sunday', agoEn='2 weeks ago', agoKo='2주 전', likes='2.4K', hue='#5a3a4a',
      en='five minutes, no dialogue, and I have watched it four times',
      ko='5분에 대사도 없는데 네 번 봤음'),
 dict(user='@director_note', agoEn='1 week ago', agoKo='1주 전', likes='1.9K', hue='#3a4a5a',
      en='the light stays the same colour the whole film. that is a choice and it works',
      ko='영상 내내 현관등 색이 변하지 않음. 의도된 선택이고 통했음'),
 dict(user='@waiting_room_poet', agoEn='1 week ago', agoKo='1주 전', likes='3.7K', hue='#4a5a3a',
      en='the mail on the step is three days old and nobody picks it up. that is the whole film in one shot',
      ko='계단 위 우편물이 사흘 치인데 아무도 안 가져감. 그 장면 하나에 영화 전체가 있음'),
 dict(user='@nyc_porch_lights', agoEn='5 days ago', agoKo='5일 전', likes='1.2K', hue='#2a4a4a',
      en='I walked past four porch lights on my street tonight and checked every one',
      ko='오늘 밤 우리 동네 현관등 네 개를 지나면서 다 확인해봤음',
      replies=[dict(user='@porch_light_map', agoEn='3 days ago', agoKo='3일 전', likes=430, hue='#4a3a5a',
                    en='there is a whole map app for this. nobody uses it. it is sad',
                    ko='이거 지도 찍는 앱도 있음. 아무도 안 씀. 슬픔')]),
 dict(user='@sound_on_this', agoEn='2 days ago', agoKo='2일 전', likes='2.8K', hue='#6a4a3a',
      en='no music until 4:30. when it comes in it is one piano note. that is it. that is all it needed',
      ko='4분 30초까지 음악이 없음. 들어올 때 피아노 한 음. 그게 전부고 그거면 됐음'),
]

# extra replies on y0
src = src.replace(
"""    { user: '@webhead_selly', agoEn: '1 day ago', agoKo: '1일 전', en: 'where do those webs even come from?? what is he, a spider?', ko: '거미줄이 대체 어디서 나오는 거야?? 설마 진짜 거미인가', likes: '305', hue: '#2f5a3a' },""",
"""    { user: '@webhead_selly', agoEn: '1 day ago', agoKo: '1일 전', en: 'where do those webs even come from?? what is he, a spider?', ko: '거미줄이 대체 어디서 나오는 거야?? 설마 진짜 거미인가', likes: '305', hue: '#2f5a3a',
      replies: [
        { user: '@biology_ta', agoEn: '22 hours ago', agoKo: '22시간 전', en: 'spiders have eight eyes and no sense of humour. this thing has jokes', ko: '거미는 눈이 여덟 개고 유머 감각은 없음. 이건 농담을 함', likes: 412, hue: '#3a5a4a' },
      ] },""")

for key, items in NEW.items():
    block = '\n' + '\n'.join(render(c, 4) for c in items)
    src = inject(src, key, block)

io.open(PATH, 'w', encoding='utf-8').write(src)
print('video threads updated')
