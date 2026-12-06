# routine-check · 루틴 확인 (부모용) v1.0.0

LUKA의 하루(루틴·공부·보너스)를 엄마가 폰/PC에서 한눈에 확인하는 **부모용 읽기 전용 앱**입니다.
태블릿의 루틴 앱(`yuuunjk/luka-daily-routine`)이 구글 드라이브에 남기는 하루치 백업
(`luka-backup-YYYY-MM-DD.json`)을 Apps Script JSONP로 읽어 옵니다.

- 주소: https://yuuunjk.github.io/routine-check/
- 이 앱은 **아무것도 바꾸지 않습니다.** 기록 복원은 태블릿 루틴 앱의 `⚙️ 설정 → ☁️ 드라이브에서 복원`에서 합니다.

## 화면

- **상단**: 연결 상태(☁️ 드라이브 연결됨 · 갱신 시각) · `🔄 새로고침` · `⚙️ 연결 설정`
- **날짜 바**: `‹ 어제 | 오늘 | 달력 ›` · 주간 7칸(완료/전체·진행 막대) · 달력 팝업(백업이 있는 날 점)
- **오늘의 진행 4칸**: 아침 루틴 · 하교 루틴 · 잘 준비 · 오늘의 공부
- **루틴 카드 3장**: 항목별 `✓`/`—` 와 **클릭 시각 HH:MM**, `처음 … · 마지막 …`
  - 공휴일·방학처럼 하교 루틴이 없는 날은 **최근 하교 기록** 4줄(누르면 그날로 이동)
- **오늘의 공부**: 항목별 완료 시각 · 타이머(소요/목표 · 달성/부족) · `🎯 시작 목표`
- **보너스 기록**: 🍚 식사에 집중했어요 · 🔥 마음 스킬 n/3 · 💪 스스로 했어요 (마지막 완료 시각)
- **미연결 상태**: 상단 안내 + 시안 예시 데이터 미리보기(실제 기록 아님)

## 연결 방법 (부모가 한 번만)

1. 루틴 앱이 쓰는 Apps Script 웹앱 주소(`https://script.google.com/macros/s/…/exec`)를 넣습니다.
2. 그 스크립트의 `SECRET_KEY` 값을 비밀키 칸에 넣습니다(스크립트에 정한 값 그대로).
3. `연결 확인 & 저장` — 성공하면 이 기기 `localStorage`에만 저장되고, 앱 코드·저장소에는 키가 들어가지 않습니다.

## 읽는 데이터 (루틴 앱 백업과 같은 모양)

```
state.days[날짜].slots[모드:루틴].tasks      완료 여부
state.days[날짜].slotTimes[모드:루틴][칸]     클릭 시각 (v3.9.0)
state.days[날짜].bonusTimes { meal, mind, self }
state.study.plan[요일] · done[날짜] · doneTimes[날짜] · timerLogs[날짜] · goal[날짜]
state.study.mealDates · selfDates · state.mind
```

- 루틴 앱의 날짜 키는 `2026-12-6`(0 없음), 백업 파일 이름은 `2026-12-06`(0 있음)이라 **두 모양을 모두** 찾습니다.
- **예전 데이터 호환**: `slotTimes`·`doneTimes`·`bonusTimes`가 없는 v3.8.x 날짜는 완료 여부(`✓`/`—`)만 보여 주고 시각 자리에는 `완료`/`—`를 적습니다.
- 처음 열 때 최근 7일을 불러오고, `‹`·달력으로 더 지난 날짜를 고르면 그날 백업만 그때 가져옵니다(스크립트는 30일치 보관).

## 파일

- `index.html` — 앱 본체(단일 HTML, Pretendard CDN만 사용)
- `manifest.webmanifest` · `sw.js` (`routine-check-v1.0.0`) · `icon-192.png` · `icon-512.png` · `apple-touch-icon.png`
- `.nojekyll` — GitHub Pages 그대로 서빙
