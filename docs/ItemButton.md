# ItemButton

퍼즐 화면 오른쪽 아래의 아이템 버튼으로, 큰 아이콘과 이름, 남은 횟수 배지를 보여 줍니다.

## 언제 쓰나
퍼즐 중 보조 수단. 현재 기획 기준 2종:
| 아이템 | 클래스 | 아이콘 | 효과 |
|---|---|---|---|
| 확성기 | (기본) | `megaphone` blue-dark | 차주들에게 방송 → 일부 차가 자동으로 움직임 |
| 강제처분 | `--force` | `hammer` red-dark | 고른 차 1대를 날려 없앰 |

## 구조
1. 픽셀 박스 128px 폭 (white / gray 음영)
2. 아이콘 48px
3. 이름 (`gt-body`)
4. 배지 `.gt-item__badge` (red 바탕, ink 테두리, `gt-tag` "x2") — 오른쪽 위로 튀어나옴

## 상태
| 상태 | 표현 |
|---|---|
| Ready | 흰 바탕, 색 아이콘, 빨간 배지 |
| Pressed | 음영 왼쪽 위 |
| Empty (`disabled` 또는 `.is-empty`) | 회색 바탕·아이콘, 회색 배지 "x0" |

## 코드
```html
<button class="gt-px gt-item gt-item--force" id="item-force">
  <i class="gt-icon" data-gt-icon="hammer"></i>강제처분
  <span class="gt-item__badge">x2</span>
</button>
```
```js
function useItem(btn, left) {
  btn.querySelector(".gt-item__badge").textContent = "x" + left;
  btn.disabled = left <= 0;
}
```

## 규칙
- 두 버튼은 오른쪽 아래에 가로로, 사이 `space-6`×배율.
- 배지 글자는 ink입니다(흰 글자는 빨강 위 대비 부족 — 피그마와 다름).
- 기획 메모: 강제처분을 플레이어 아이템에서 빼고 "실패 결과"로 돌리는 안을 쓰면 이 컴포넌트는 확성기 하나만 남깁니다.

## 피그마
`03 HUD` → `ItemButton` (Item=Megaphone/Force × State=Ready/Empty).
