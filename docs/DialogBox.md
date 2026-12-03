# DialogBox

화면 아래에 깔리는 RPG식 검은 대사창으로, 인트로에서 운전자("나")의 속마음을 보여 줍니다.

## 언제 쓰나
인트로 영상 마지막(카페 앞 주차 순간): "주차할 곳이 마땅히 없네… 잠깐이면 되니까 그냥 여기 세워두자." 플레이어가 "나 하나쯤은"이라는 마음을 직접 읽게 하는 장치입니다.

## 구조
1. 픽셀 박스 (ink 바탕, **white** 테두리 — 어두운 장면에서도 보이게)
2. 이름표 `.gt-dialog__name` (yellow 바탕, `gt-label`)
3. 대사 `.gt-dialog__text` (`gt-body`, white)
4. 다음 표시 `.gt-dialog__next` (아래 화살표, 위아래로 깜빡)

## 동작
- `GoldenTimeUI.typewrite(el, text, 초당글자수)` → 한 글자씩. 대사를 클릭하면 바로 전부 표시.
- 반환 Promise가 끝난 뒤 클릭/Space로 다음 대사 또는 다음 장면.

## 코드
```html
<div class="gt-px gt-dialog" id="dialog">
  <span class="gt-dialog__name">나</span>
  <p class="gt-dialog__text" id="line"></p>
  <i class="gt-icon gt-dialog__next" data-gt-icon="arrowdown"></i>
</div>
```
```js
await GoldenTimeUI.typewrite(line, "주차할 곳이 마땅히 없네... 잠깐이면 되니까 그냥 여기 세워두자.", 24);
dialog.addEventListener("click", goToCafeScene, { once: true });
```

## 규칙
- 화면 아래 가운데, 폭 760px×배율. 영상·3D 장면 위 오버레이.
- 대사는 한 번에 2줄 이내.

## 피그마
`03 Bubbles` → `SpeechBubble` (Type=Monologue). 코드에서는 성격이 달라 별도 컴포넌트로 분리했습니다.
