# GoldenTimeHUD

남은 골든타임을 칸 단위 게이지와 숫자로 보여 주는 퍼즐 화면 상단 HUD로, 시간이 줄수록 초록에서 빨강으로 바뀝니다.

## 언제 쓰나
퍼즐 1~3단계 내내 화면 왼쪽 위에 고정. 시간은 3개 스테이지 **누적**입니다(스테이지마다 초기화하지 않음). 실패 화면(타입 2)에서는 Over 상태로 남겨 둡니다.

## 구조
1. 픽셀 박스 (hud 바탕, ink 테두리, black 음영)
2. 시계 아이콘 (yellow)
3. 라벨 "골든타임" (`gt-label`, white)
4. 게이지 `.gt-gauge` 320×32 → 트랙(black) → 채움(상태색) + 칸 구분선(ink, 26px마다)
5. 시간 `.gt-hud__time` (`gt-num-l`, mm:ss)

## 상태 (`data-state`, `setGoldenTime`이 자동으로 정함)
| 상태 | 남은 비율 | 게이지 | 숫자 |
|---|---|---|---|
| `safe` | 60% 초과 | green | white |
| `caution` | 25~60% | yellow | white |
| `danger` | 25% 이하 | red | red, 1초 깜빡임 |
| `over` | 0 | 비어 있음 | red, 라벨 "골든타임 초과" |

연출 연결: `danger` 진입 시 건물 불씨 추가·검은 연기, `over` 진입 시 실패 처리. 상태가 바뀌는 순간만 잡으려면 반환값을 이전 값과 비교합니다.

## 코드
```html
<div class="gt-px gt-hud" id="hud">
  <i class="gt-icon" data-gt-icon="clock"></i>
  <span class="gt-hud__label">골든타임</span>
  <div class="gt-gauge"><div class="gt-gauge__track"><div class="gt-gauge__fill"></div></div></div>
  <span class="gt-hud__time">03:00</span>
</div>
```
```js
const TOTAL = 180; let remain = TOTAL, prev;
function tick(dt) {            // A-Frame tick 등에서 호출 (dt: 초)
  remain -= dt;
  const state = GoldenTimeUI.setGoldenTime(hud, remain, TOTAL);
  if (state !== prev) { onStateChange(state); prev = state; }
}
```
차주 호출 같은 시간 차감은 `remain -= 30` 후 `GoldenTimeUI.shake(hud)`로 흔들어 알립니다.

## 규칙
- 게이지는 부드럽게 줄지 않고 칸 단위(`steps`)로 끊깁니다. `transition`을 linear로 바꾸지 않습니다.
- 숫자 폰트는 Press Start 2P 고정(자릿수 폭이 같아 숫자가 흔들리지 않음).
- 위치: 왼쪽 위, 가장자리에서 `space-6`×배율.

## 피그마
`03 HUD` → `HUD/GoldenTime` (State=Safe/Caution/Danger/Over).
