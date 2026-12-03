# IconButton

아이콘 하나만 담은 정사각 픽셀 버튼으로, 게임 화면 우측 상단의 설정(일시정지) 진입점입니다.

## 언제 쓰나
퍼즐 화면 HUD 오른쪽 위. 누르면 `SettingsModal`이 열리고 골든타임이 멈춥니다.

## 구조
1. 픽셀 박스 `.gt-px` (white / gray 음영)
2. 아이콘 36px

## 상태
Default / Pressed(음영 왼쪽 위) / Focus(노란 외곽선). 비활성 없음.

## 코드
```html
<button class="gt-px gt-icon-btn" aria-label="설정" id="btn-settings">
  <i class="gt-icon" data-gt-icon="gear"></i>
</button>
```
```js
btnSettings.onclick = () => { game.pause(); GoldenTimeUI.open(settingsOverlay); };
```

## 규칙
- 글자가 없으니 `aria-label` 필수.
- 화면 가장자리에서 `space-6` × 배율 만큼 띄웁니다(2x면 48px).

## 피그마
`02 Buttons` → `IconButton` (Icon 속성으로 아이콘 교체).
