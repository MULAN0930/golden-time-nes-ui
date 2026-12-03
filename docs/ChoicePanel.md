# ChoicePanel

질문 하나와 버튼형 선택지 둘을 담은 검은 패널로, 화살표 커서가 지금 고른 항목을 가리킵니다.

## 언제 쓰나
카페 장면, 확성기 호출 말풍선 바로 아래:
| 값 | 선택지 | 결과 |
|---|---|---|
| `exit` | 바로 나가서 차를 뺀다 (car) | 걸어 나가는 연출 → 퍼즐 시작 |
| `wait` | 커피를 계속 기다린다 (coffee) | 페이드 → 소방차가 내 차를 밀고 감 → `ResultPopup--easteregg` |

## 구조
1. 픽셀 박스 (ink 바탕, white 테두리)
2. 질문 `.gt-choice__q` (`gt-label`, white)
3. 선택지 행 `.gt-choice__option` × 2 — 커서 아이콘(yellow) + `Button`(꽉 채움)

## 상태
| 상태 | 표현 |
|---|---|
| 선택됨 (`aria-selected="true"`) | 커서 보임(좌우로 까딱), 버튼 `--warning`(노랑) |
| 선택 안 됨 | 커서 숨김, 버튼 기본(흰색) |

`initChoice`가 마우스 올림 / ↑↓ / Enter / 클릭을 모두 처리하고 노랑 클래스를 옮겨 줍니다.

## 코드
```html
<div class="gt-px gt-choice" role="listbox" tabindex="0" id="choice">
  <p class="gt-choice__q">어떻게 하시겠습니까?</p>
  <div class="gt-choice__option" role="option" aria-selected="true" data-value="exit">
    <i class="gt-icon gt-choice__cursor" data-gt-icon="cursor"></i>
    <button class="gt-px gt-btn" tabindex="-1"><i class="gt-icon" data-gt-icon="car"></i><span>바로 나가서 차를 뺀다</span></button>
  </div>
  <div class="gt-choice__option" role="option" aria-selected="false" data-value="wait">
    <i class="gt-icon gt-choice__cursor" data-gt-icon="cursor"></i>
    <button class="gt-px gt-btn" tabindex="-1"><i class="gt-icon" data-gt-icon="coffee"></i><span>커피를 계속 기다린다</span></button>
  </div>
</div>
```
```js
GoldenTimeUI.initChoice(choice, value => value === "exit" ? startPuzzle() : playEasterEgg());
choice.focus(); // 키보드 바로 사용
```

## 규칙
- 선택지는 2개 고정. 기본 선택은 "바로 나가서 차를 뺀다".
- 이스터에그 쪽 문구를 일부러 나쁘게 쓰지 않습니다. 플레이어가 실제로 고민하게 두는 게 장치입니다.

## 피그마
`04 Panels` → `ChoicePanel` (Selected=Exit / Wait).
