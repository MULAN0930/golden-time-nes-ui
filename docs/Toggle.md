# Toggle

ON/OFF 두 상태만 갖는 픽셀 스위치로, 설정창에서 소리와 화면 흔들림을 켜고 끕니다.

## 구조
`<button aria-pressed>` 하나. 글자 "ON"/"OFF"는 Press Start 2P 16px.

## 상태
| 상태 | 바탕 / 음영 / 테두리 | 글자 |
|---|---|---|
| On (`aria-pressed="true"`) | green / green-dark / ink | ink |
| Off (`aria-pressed="false"`) | gray / gray-dark / gray-dark | hud |

## 코드
```html
<button class="gt-px gt-toggle" aria-pressed="true" data-setting="bgm">ON</button>
<script>GoldenTimeUI.settings.bind(document);</script>
```
`data-setting`(`bgm`·`sfx`·`shake`)을 붙이면 `settings.bind()`가 localStorage 값으로 칠하고, 클릭할 때 저장하고, `document`에 `gt:settings` 이벤트를 보냅니다.
```js
document.addEventListener("gt:settings", e => audio.muted = !e.detail.bgm);
```

## 규칙
- 체크박스 모양 대신 이 토글 하나로 통일.
- 라벨은 토글 왼쪽에 `gt-label`로 (SettingsModal 참고).

## 피그마
`02 Buttons` → `Toggle` (State=On/Off). 피그마의 흰 "ON" 글자는 코드에서 ink로 바꿨습니다(대비).
