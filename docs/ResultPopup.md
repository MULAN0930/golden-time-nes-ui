# ResultPopup

게임이 끝났을 때 어두운 오버레이 위에 통통 튀며 나타나는 결과 창으로, 결과와 "내 불법주차로 지연된 시간"을 보여 줍니다.

## 변형
| 클래스 | 언제 | 배지 | 제목 색 | 내용 |
|---|---|---|---|---|
| (기본) Success | 3단계 모두 클리어, 소방관이 불을 끈 뒤 | check, green | green-dark | 통계 2줄 + 메시지 + 메인으로 / 다시 도전하기(Success) |
| `--fail` | 실패 타입 1: 불이 번진 장면 뒤 | x, red | red-dark | 통계 2줄 + 메시지 + 메인으로 / 다시 도전하기(Primary) |
| `--timeover` | 실패 타입 2: 퍼즐 화면에서 바로 | clock, red | red-dark | 부제 + 버튼만 (빠른 재시작) |
| `--easteregg` | 카페에서 "커피를 계속 기다린다" | warning, yellow | ink | 부제 + `LegalCard` + 다시 하기 |

## 구조
1. 오버레이 `.gt-overlay` (black 55%, 화면 전체)
2. 팝업 `.gt-popup` 640px (white, gray 음영) — 등장 시 0 → 110% → 100% (6단계 끊김)
3. 배지 `.gt-popup__badge` — 위 테두리 가운데에 반쯤 걸침
4. 제목 (`gt-display`)
5. 부제 (`gt-body`)
6. 통계 `.gt-stats` (paper 바탕) — 행: 아이콘 + 항목 + 수치(`--good` 초록 / `--bad` 빨강)
7. 메시지 (`gt-caption`, hud)
8. 행동 버튼 2개 (`Button`)

## 지연 시간 계산 (핵심 메시지)
```js
// 이상적인 풀이(불법차가 없었을 때) 대비 실제로 쓴 시간
const delay = usedTime - idealTime;          // 초
statDelay.textContent = "+" + GoldenTimeUI.formatTime(delay);
```

## 코드
```html
<div class="gt-overlay" id="result" hidden>
  <section class="gt-px gt-popup gt-popup--fail" role="dialog" aria-labelledby="r-title">
    <div class="gt-px gt-popup__badge"><i class="gt-icon" data-gt-icon="x"></i></div>
    <h2 class="gt-popup__title" id="r-title">작전 실패!</h2>
    <p class="gt-popup__sub">소방차의 출동이 크게 지연되어 화재가 더 번졌습니다.</p>
    <div class="gt-px gt-stats">
      <div class="gt-stats__row"><i class="gt-icon" data-gt-icon="clock"></i>
        <span class="gt-stats__label">남은 골든타임</span><span class="gt-stats__value gt-stats__value--bad">00:00</span></div>
      <div class="gt-stats__row"><i class="gt-icon" data-gt-icon="car"></i>
        <span class="gt-stats__label">내 불법주차로 지연된 시간</span><span class="gt-stats__value gt-stats__value--bad" id="stat-delay">+04:27</span></div>
    </div>
    <p class="gt-popup__msg">그 몇 분이 누군가의 골든타임이었습니다.</p>
    <div class="gt-popup__actions">
      <button class="gt-px gt-btn"><i class="gt-icon" data-gt-icon="home"></i><span>메인으로</span></button>
      <button class="gt-px gt-btn gt-btn--primary"><i class="gt-icon" data-gt-icon="retry"></i><span>다시 도전하기</span></button>
    </div>
  </section>
</div>
```
```js
GoldenTimeUI.open(result);   // hidden 해제 + 등장 애니메이션 다시 재생
GoldenTimeUI.close(result);
```

## 규칙
- 결과 문구는 훈계보다 사실로: "그 몇 분이 누군가의 골든타임이었습니다."
- 다시 도전하기가 주요 행동(색 버튼), 메인으로는 보조(흰 버튼).
- 팝업이 열리면 게임 입력과 골든타임을 멈춥니다.
- 이스터에그 제목은 ink입니다(노랑 계열 글자는 흰 바탕 대비 부족 — 피그마와 다름).

## 피그마
`04 Popups` → `ResultPopup` (Type=Success / Fail / Timeover / EasterEgg).
