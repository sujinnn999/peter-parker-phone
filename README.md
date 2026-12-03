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
```

> 스파이디 트래커 화면은 외부 사이트(spideytracker.net)를 iframe으로 띄웁니다.
> 그 사이트가 프레임 표시를 막으면 앱 안의 HUD 보기/새 창 버튼을 사용하세요.
