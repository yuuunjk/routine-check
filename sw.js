/* routine-check v1.2.1-r6 — 부모용 확인 앱 서비스 워커
   · 앱 껍데기(index.html·manifest·아이콘)만 캐시한다.
   · 구글 드라이브 백업(script.google.com JSONP)은 다른 출처라 건드리지 않는다 —
     늘 최신 기록을 읽어야 하므로 캐시하면 안 된다.
   r6 — 🔄 아래로 당겨 새로고침해도 보던 날짜·달력 그대로 (index.html 캐시 갱신)
   r7 — 📱 매니페스트 orientation 제거: 기기의 회전 잠금(세로 고정/자동 회전) 설정을 따름
   r8 — 🎁 루카 보상(과일·스페셜 과일·강화 XP 주기/뺏기) + 원격 보상 신호·적용 확인 (index.html 캐시 갱신)
   r9 — 🎁 보상 줄 정렬 정리: 세 칸(과일·스페셜 과일·강화 XP) 같은 폭·높이, 숫자 기준선 일치 (index.html 캐시 갱신)
   r10 — 🎨 앱 아이콘 새로: 남색 배경·금색 체크 링·「루틴」「체크」두 줄 ·
     maskable을 따로 그려(내용 80%) 안드로이드가 모서리를 잘라도 글자가 안 잘리게 — icon-maskable-192 · 512.png
     아이콘 주소는 `?v=3` (아이콘만 바뀜 · 화면 판은 v1.1.0 그대로) */
/* r11 — 🏠 2026-12-18 — 보던 탭·화면 기억(localStorage)을 sessionStorage 로 옮겨, 앱을 끝까지 닫았다 새로 열면 기본 홈 화면부터 연다 (같은 창 새로고침은 그대로). 화면 버전 그대로, 캐시만 올림 */
/* r12 — ⚡ 2026-12-22 — 화면이 켜져 있는 동안 10초(10000ms)마다 드라이브 백업 변동·타임머신 신호·보상 확인을 보고,
     화면으로 돌아올 때(visibilitychange)는 대기 제한 없이 바로 확인한다 (index.html 캐시 갱신 · 화면 버전 v1.1.0 그대로) */
/* v1.2.1-r1 — 🔓 2026-12-26 — 원격 패널에 🔓 앱 잠금 탭 추가: 두뇌게임 · 트랜스포머 · 오늘의 경기장 열기 버튼(ctl 명령 전송 · 확인 파일로 ✅ 확인).
     화면 판 v1.2.0 → v1.2.1 */
/* v1.2.1-r2 — ⏳ 2026-12-26 — 원격 패널 탭 줄(.rcseg)을 제목 바로 아래 고정: 좁은 화면에서 ⏳ 타임머신 탭을 누르면
     열 루틴 고르기·열어주기 줄보다 아래(order 6)로 밀리던 것 수정(.rcseg order 2 · .tmsg order 5). 화면 판 v1.2.1 그대로, 캐시만 올림 */
/* v1.2.1-r3 — 🔒 2026-12-27 — 🔓 앱 잠금 탭에 잠금 방향 추가: 두뇌게임 · 트랜스포머 · 오늘의 경기장을 앱마다 [🔒 잠금] · [🔓 열기] 한 쌍으로.
     ctl 명령 6종(brain_lock·brain_unlock·transformers_lock·transformers_unlock·sports_lock·sports_unlock) · 보낸 버튼 ⏳ → 확인되면 ✅. 화면 판 v1.2.1 그대로, 캐시만 올림 */
/* v1.2.1-r4 — 🔒 2026-12-27 — 한 앱의 잠금·열기 버튼 중 마지막에 보낸 명령 하나에만 ⏳ / ✅ 표시(같은 앱 그룹의 최신 ts 명령만).
     새 명령을 보내면 같은 앱의 미확인 이전 명령은 대체(supersededAt)되어 rcPending·⏳ 문구에서 빠짐. 화면 판 v1.2.1 그대로, 캐시만 올림 */
/* v1.2.1-r5 — 🎨 앱 아이콘 새로 — 1안 웜 아이보리(오트밀 크림 바탕 · 딥 슬레이트 「루틴」「체크」 · 웜 골드 체크 링) ·
     maskable 을 따로 그려(내용 80%) 안드로이드가 모서리를 잘라도 글자가 안 잘리게 — icon-maskable-192 · 512.png
     아이콘 주소 ?v=3 → ?v=4. 화면 판 v1.2.1 그대로, 캐시만 올림 */
/* v1.2.1-r6 — ⚡ 2026-12-29 — 오늘 우선 로딩: backupList 와 현재 날 backupGet 을 동시에 보내 화면을 먼저 띄우고,
     나머지 최근 6일은 백그라운드에서 조용히 받는다 (index.html 캐시 갱신 · 화면 판 v1.2.1 그대로) */
/* v1.2.1-r7 — 📋 2026-12-29 — 맨 위 오늘 상태 1줄 요약(#dayBar): ☀️ 아침 · 🌤️ 오후 · 🌙 잘 준비 · 📚 오늘의 공부
     (index.html 캐시 갱신 · 화면 판 v1.2.1 그대로) */
/* v1.2.1-r8 — 🧠 2026-12-29 — 🔓 앱 잠금 탭 두뇌게임 줄에 오늘 사용 시간 · ＋10/20/30분 원격 연장 버튼 추가
     (확인 파일 2099-12-30 state.bg 읽기 · 신호 파일 2099-12-31 ctl kind:'brain_extend' 전송) ·
     index.html 캐시 갱신 · 화면 판 v1.2.1 그대로 */
/* v1.2.1-r9 — ⬆️ 2026-12-29 — 맨 위로 플로팅 버튼(#topBtn): 240px 넘게 스크롤하면 오른쪽 아래에 나타나
     누르면 부드럽게 맨 위로 · 맨 위 부근에서는 숨김 (index.html 캐시 갱신 · 화면 판 v1.2.1 그대로) */
/* v1.2.1-r10 — 🛋️ 2027-01-01 — 📋 모드 탭에 🛋️ 오늘 쉬기 · ▶️ 오늘 쉬기 해제 버튼 추가
     (신호 파일 2099-12-31 ctl kind:'rest' on:true|false 전송 · 맨 위 요약에 '🛋️ 오늘 쉬기 적용 중') ·
     index.html 캐시 갱신 · 화면 판 v1.2.1 그대로 */
/* v1.2.0-r1 — ⏰ 2026-12-26 — 2안 탭 전환형 원격 패널: ⏳ 타임머신 | ⏰ 시간·연장(마감 +10/20/30분 · 돌아가는 시각) | 📋 모드(등교/방과후/공휴일/방학).
     신호 파일(2099-12-31)의 state.ctl 로 명령을 보내고 확인 파일(2099-12-30)의 ctl 칸으로 [반영됨]을 본다. 화면 판 v1.1.0 → v1.2.0 */
const CACHE = 'routine-check-v1.2.1-r10';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png?v=4',
  './icon-512.png?v=4',
  './icon-maskable-192.png?v=4',
  './icon-maskable-512.png?v=4',
  './apple-touch-icon.png?v=4'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;      // 드라이브·폰트 CDN 은 그대로 지나간다

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
