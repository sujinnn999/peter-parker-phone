# PETER PARKER — 3 TIMELINES (phone gallery)

피터 파커의 세 대(2016 · 2024 · 2030)의 폰을 들여다보는 정적 웹 갤러리.
React + Vite로 만든 단일 페이지 앱이며, 서버·로그인·DB 없이 브라우저에서만 동작합니다.

- 2016 iPhone 3GS — 메시지, 통화 자막, MJ 선택, 캘린더 TIMESLIP
- 2024 iPhone 12 Pro — 5년의 공백, 캘린더 TIMESLIP
- 2030 Galaxy Z Flip — 스파이디 트래커, 경찰 무전(Dispatch), DeWolff 통화

## 빌드

```bash
npm install
npm run build     # → dist/
```

## 배포

`dist/`를 그대로 정적 호스팅에 올리면 됩니다. GitHub Pages는 `gh-pages` 브랜치 루트를 사용합니다
(`scripts/deploy-pages.sh`). 빌드 기본 경로(base)가 `./`라서 하위 경로 호스팅에서도 동작합니다.

## 방명록 · 여러분의 커뮤니티

방문자가 직접 남기는 글은 Supabase(Postgres + REST)에 쌓입니다. 로그인은 없고, anon 역할에는 **select + insert**만 열려 있습니다(수정·삭제 불가).

- `guestbook` — 헤더의 **📝 방명록** 드로어. 닉네임·한마디·시대 태그(선택).
- `community_posts` / `community_comments` — Safari의 학교 커뮤니티 바로 아래 **🌐 여러분의 커뮤니티**. 세계관 안내 + 예시, 글쓰기, 글별 댓글.
  - 게시판은 **타임라인(era: `2016` / `2024` / `2030`)별로 나뉩니다.** 각 폰은 자기 시대의 글만 읽고, 쓰는 글에는 그 폰의 era가 자동으로 붙습니다(글쓰기 화면에 고정 표시, 시대 선택 없음). 글 수·빈 상태·타임라인 띠·예시 문구도 시대에 맞춰 바뀝니다.
- 모든 글·댓글·방명록에는 **번역 토글**이 붙습니다. 한글이 있으면 영어로, 없으면 한국어로 (Google gtx → MyMemory 폴백, 결과는 localStorage에 캐시).
- 읽기는 실패해도 마지막으로 받은 목록을 localStorage에서 복원해 보여 줍니다.

Project URL과 publishable key는 `src/lib/supabase.js`에 기본값으로 들어 있고, `VITE_SUPABASE_URL` / `VITE_SUPABASE_KEY` 환경변수로 덮어쓸 수 있습니다. Secret 키는 절대 넣지 마세요.

권한이 잠겨 있으면(401) 화면에는 "게시판 서버가 잠시 응답하지 않아요" 안내만 나옵니다. Supabase SQL Editor에서:

```sql
grant usage on schema public to anon;
grant select, insert on public.guestbook, public.community_posts, public.community_comments to anon;
grant usage, select on all sequences in schema public to anon;
alter table guestbook enable row level security;
alter table community_posts enable row level security;
alter table community_comments enable row level security;
create policy "pub_read_gb" on guestbook for select to anon using (true);
create policy "pub_write_gb" on guestbook for insert to anon with check (true);
create policy "pub_read_posts" on community_posts for select to anon using (true);
create policy "pub_write_posts" on community_posts for insert to anon with check (true);
create policy "pub_read_comments" on community_comments for select to anon using (true);
create policy "pub_write_comments" on community_comments for insert to anon with check (true);
```

## 방문자 카운터

별도 가입 없이 Abacus(https://abacus.jasoncameron.dev)로 조용히 집계합니다. 화면에는 아무것도 표시되지 않습니다.

- 총 방문: 탭 세션당 1회 (`sessionStorage: pp_counted_visit`)
- 고유 방문 추정: 브라우저당 1회 (`localStorage: pp_counted_unique`)
- 수치 보기: <https://sujinnn999.github.io/peter-parker-phone/?stats=1> (작은 오버레이) 또는
  `https://abacus.jasoncameron.dev/get/sujinnn999-peter-parker-phone/visits` · `/unique`

## 검증

```bash
node scripts/verify.mjs   # 빌드 결과를 로컬에서 띄워 주요 화면 스크린샷을 verify/에 저장
node scripts/check-visitor-counter.mjs   # 카운터 동작(로컬, abacus 요청은 모킹)
node scripts/live-check-visitor-counter.mjs  # 배포본 확인 — 실제 카운터가 1씩 올라갑니다
node scripts/check-guestbook-community.mjs   # 방명록·커뮤니티 UI (Supabase·번역은 모킹, DB에 아무것도 쓰지 않음)
node scripts/live-check-guestbook-community.mjs  # 배포본에서 읽기만 확인 (스크린샷 verify14/)
```

> 스파이디 트래커 화면은 외부 사이트(spideytracker.net)를 iframe으로 띄웁니다.
> 그 사이트가 프레임 표시를 막으면 앱 안의 HUD 보기/새 창 버튼을 사용하세요.
