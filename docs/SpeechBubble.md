# SpeechBubble

꼬리가 달린 흰 픽셀 말풍선으로, 게임 속 인물이 플레이어에게 짧게 말할 때 씁니다.

## 변형
| 클래스 | 장면 | 내용 |
|---|---|---|
| (기본) Tip | 퍼즐 화면, 소방관 캐릭터 옆 | 화자 "소방관" + 한 줄 팁 (랜덤 교체) |
| `--megaphone` | 카페 장면, 문 쪽 | 확성기 아이콘(red) + 3줄 호출. "소방차"는 `<em>`으로 red-dark |
| `--tail-right` | 어느 쪽이든 | 꼬리를 오른쪽으로 (화자가 오른쪽에 있을 때) |

## 구조
1. 픽셀 박스 (white, ink 테두리, 음영 없음)
2. 선택: 아이콘 48px
3. 화자 `.gt-bubble__speaker` (`gt-caption`, red-dark)
4. 본문 (`gt-body`), 강조는 `<em>`
5. 꼬리 `::after` (7×5칸 도트, 왼쪽 아래)

## Tip 문구 (기획 문서 기준, 한 줄 이내로 다듬음)
```js
const TIPS = [
  "길을 터주세요!",
  "「소방기본법」 제25조, 방해 차량은 강제처분할 수 있어요.",
  "수리비보다 중요한 건 화재 현장의 생명입니다.",
  "단 5분의 불법주차, 누군가에겐 골든타임의 벽이 됩니다!"
];
```
법령 전문은 말풍선이 아니라 결과 화면의 `LegalCard`에 둡니다. 퍼즐 중에는 읽을 시간이 없습니다.

## 코드
```html
<div class="gt-px gt-bubble">
  <div><span class="gt-bubble__speaker">소방관</span><span id="tip">길을 터주세요!</span></div>
</div>
```
```js
setInterval(() => tip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)], 6000);
```

## 규칙
- 최대 폭 360px×배율, 2줄을 넘기지 않습니다(Megaphone만 3줄 허용).
- 말풍선은 화자 근처에. 화면 가운데를 가리지 않습니다.

## 피그마
`03 Bubbles` → `SpeechBubble` (Type=Tip / Megaphone).
