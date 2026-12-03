# 골든타임 NES UI

불법주차 소방차 퍼즐 게임 「골든타임」의 화면 UI 시스템입니다. 3D 로우폴리 장면 위에 NES.css 감성의 픽셀 UI를 얹고, 마지막 법령 카드 하나만 실제 문서 톤으로 바꿔 "게임이 현실이 되는 순간"을 만듭니다.

- 원본 디자인: 피그마 `레퍼런스` 파일 `===` 페이지의 "UI 컴포넌트 · NES 픽셀 스타일" 섹션
- 코드: `nes-ui.css` (클래스) + `nes-ui.js` (`window.GoldenTimeUI` 도우미) + `tokens.css` (색·폰트 변수)
- 컴포넌트별 설명: `docs/<컴포넌트>.md`, 데모: `index.html`
- 프레임워크 없음. A-Frame `<a-scene>` 위에 일반 HTML 오버레이로 올립니다.

## 원칙

1. **픽셀은 형식, 메시지는 내용.** 테두리·음영·모서리는 엄격하게 4px 격자를 지키고, 장난스러운 요소는 문구와 연출(쾅, 흔들림)에만 넣습니다.
2. **내 차가 주인공.** 퍼즐 화면에서 노란색은 "내 것"(MY CAR 마커, 지금 고른 선택지)에만 씁니다.
3. **시간은 색으로 말한다.** 초록 → 노랑 → 빨강은 골든타임에만 씁니다. 다른 곳에서 같은 순서를 흉내 내지 않습니다.
4. **현실은 픽셀이 아니다.** `LegalCard`만 직각 종이 + 일반 고딕. 이 대비를 깨는 장식을 넣지 않습니다.

## 시작하기

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="nes-ui.css">
<script src="nes-ui.js"></script>
<script>
  GoldenTimeUI.setScale(2);                  // 1920×1080 게임 화면
  GoldenTimeUI.mountIcons(document);         // data-gt-icon 채우기
  GoldenTimeUI.settings.bind(document);      // 설정 토글 연결
</script>
```
폰트(Google Fonts)는 `nes-ui.css` 첫 줄 `@import`가 불러옵니다.

## 배율 (가장 중요한 규칙)

컴포넌트는 **1배(피그마 원본) 기준**으로 그렸고, 게임 화면에는 **정수배**로 키웁니다.

| `--s` | 픽셀 1칸 `--u` | 용도 |
|---|---|---|
| 1 | 4px | 피그마, 이 문서 미리보기 |
| 2 | 8px | 1920×1080 게임 화면 (기본) |
| 3 | 12px | 4K 전시 |

모든 크기가 `calc(N * var(--u))` 또는 `calc(Npx * var(--s))`로 쓰여 있어 `--s` 하나만 바꾸면 전부 따라옵니다. 1.5배처럼 소수 배율은 도트가 뭉개지니 쓰지 않습니다. 부분만 바꾸려면 감싸는 요소에 `style="--s:1"`.

## 픽셀 박스 `.gt-px` (모든 컴포넌트의 바탕)

```
 ████████████       바깥 그림자 4개 = 4px 테두리
█░░░░░░░░░░▒█       모서리 1칸이 비어 "깎인" 픽셀 모서리
█░░░░░░░░░░▒█       안쪽 그림자 = 오른쪽 아래 음영
█▒▒▒▒▒▒▒▒▒▒▒█       눌리면 음영이 왼쪽 위로 (--px-inset)
 ████████████
```
변수 4개로 모든 변형을 만듭니다: `--px-fill`(바탕), `--px-border`(테두리), `--px-shade`(음영), `--px-inset`(음영 방향). 새 컴포넌트도 `.gt-px` + 이 변수만 지정하면 같은 결을 유지합니다. `border-radius`, 그라데이션, 흐린 `box-shadow`는 쓰지 않습니다.

## 색

| 토큰 | 값 | 역할 |
|---|---|---|
| `nes-ink` | #212529 | 테두리, 글자 (순수 검정 대신) |
| `nes-hud` | #2D2F3A | HUD 바탕, 흰 바탕 위 보조 글자 |
| `nes-white` / `nes-paper` | #FFF / #F4EFE3 | 패널 / 통계·법령 종이 |
| `nes-green` / `-dark` | #92CC41 / #4AA52E | 성공, Safe, 토글 ON |
| `nes-yellow` / `-dark` | #F7D51D / #E59400 | 내 것(마커), 선택됨, Caution |
| `nes-red` / `-dark` | #E76E55 / #CE372B | 실패, Danger, 강조, 도장 |
| `nes-blue` / `-dark` | #209CEE / #006BB3 | 다시 도전하기, 확성기 |
| `nes-gray` / `-dark` | #D3D3D3 / #8C8F99 | 음영, 비활성 |

한 버튼 = 바탕색 + 그 색의 `-dark` 음영 + ink 테두리. 이 짝을 섞지 않습니다.

## 글자

| 스타일 | 폰트 | 크기(1x) | 용도 |
|---|---|---|---|
| `gt-display` | Do Hyeon | 56 | 결과 제목 |
| `gt-title` | Do Hyeon | 36 | 모달 제목 |
| `gt-label` | Do Hyeon | 24 | 버튼, HUD 라벨, 질문 |
| `gt-num-l` / `gt-num-s` / `gt-tag` | Press Start 2P | 32 / 16 / 12 | 시간, 수치, 배지 (영문·숫자만) |
| `gt-body` | Noto Sans KR 700 | 18 | 말풍선, 대사, 부제 |
| `gt-caption` | Noto Sans KR 500 | 14 | 화자, 메시지, 법령 |

한글 픽셀 폰트를 쓰고 싶다면 `--font-display`를 `"Galmuri11"`로 바꾸면 됩니다(jsDelivr `galmuri` 패키지). 이 경우 11의 배수 크기(11·22·33px)가 가장 선명합니다.

## 간격과 모션

- 간격은 4의 배수만: 4 · 8 · 12 · 16 · 24 · 32 (×배율).
- 모든 애니메이션은 `steps()`로 끊어서 도트 게임처럼 움직입니다. `ease` 같은 부드러운 곡선을 쓰지 않습니다.

| 이름 | 쓰는 곳 | 길이 |
|---|---|---|
| `gt-pop` | 결과 팝업 등장 0→110→100% | 0.32s, 6단계 |
| `gt-bob` | 마커·대사창 화살표 위아래 | 0.6~0.8s, 2단계 |
| `gt-blink` | Danger 시간 깜빡임 | 1s |
| `gt-stamp` | 법령 도장 쾅 | 0.35s, 0.3s 지연 |
| `gt-shake` | 시간 차감·도장 순간 흔들림 | 0.3s (설정에서 끌 수 있음) |

`prefers-reduced-motion`이면 모두 꺼집니다.

## 컴포넌트

| 컴포넌트 | 루트 클래스 | 장면 |
|---|---|---|
| Icon | `.gt-icon[data-gt-icon]` | 전체 |
| Button | `.gt-px.gt-btn` | 팝업, 설정, 선택지 |
| IconButton | `.gt-px.gt-icon-btn` | 퍼즐 우측 상단 |
| Toggle | `.gt-px.gt-toggle` | 설정 |
| GoldenTimeHUD | `.gt-px.gt-hud` | 퍼즐 좌측 상단 |
| ItemButton | `.gt-px.gt-item` | 퍼즐 우측 하단 |
| MyCarMarker | `.gt-marker` | 퍼즐, 내 차 위 |
| SpeechBubble | `.gt-px.gt-bubble` | 카페 호출, 퍼즐 소방관 팁 |
| DialogBox | `.gt-px.gt-dialog` | 인트로 독백 |
| ChoicePanel | `.gt-px.gt-choice` | 카페 선택 |
| ResultPopup | `.gt-px.gt-popup` | 성공·실패·초과·이스터에그 |
| LegalCard | `.gt-legal` | 이스터에그·실패 결과 |
| SettingsModal | `.gt-px.gt-modal` | 일시정지 |

**클래스 이름 규칙 (BEM):** `gt-블록` / `gt-블록__요소` / `gt-블록--변형` / `is-상태`. 새 클래스도 `gt-` 접두사로 시작해 A-Frame·다른 라이브러리와 겹치지 않게 합니다.

## 화면 조립

| 장면 | 배치 (1920×1080, `--s:2`) |
|---|---|
| 인트로 | 아래 가운데 `DialogBox` |
| 카페 | 위 가운데 `SpeechBubble--megaphone`, 오른쪽 아래 `ChoicePanel` |
| 퍼즐 | 왼쪽 위 `GoldenTimeHUD`, 오른쪽 위 `IconButton`, 소방관 옆 `SpeechBubble`(Tip), 내 차 위 `MyCarMarker`, 오른쪽 아래 `ItemButton`×2 |
| 결과 | 가운데 `.gt-overlay` + `ResultPopup` (타입 2는 퍼즐 화면 위에 바로) |
| 일시정지 | 가운데 `.gt-overlay` + `SettingsModal` |

```html
<body>
  <a-scene embedded> … </a-scene>
  <div class="gt-ui" id="ui" style="position:fixed;inset:0;pointer-events:none">
    <!-- 클릭이 필요한 요소에만 pointer-events:auto -->
    <div class="gt-px gt-hud" style="position:absolute;left:48px;top:48px">…</div>
    <button class="gt-px gt-icon-btn" style="position:absolute;right:48px;top:48px;pointer-events:auto">…</button>
    <div class="gt-world-anchor" id="mycar-anchor">…</div>
  </div>
</body>
```
UI 층은 `pointer-events:none`으로 덮고, 버튼만 `auto`로 열어야 3D 퍼즐 드래그가 막히지 않습니다.

## 접근성, 그리고 피그마와 다른 점

대비(4.5:1, 큰 글자 3:1)를 맞추느라 코드에서 바꾼 곳입니다. 피그마도 같이 고치면 좋습니다.

| 곳 | 피그마 | 코드 | 이유 |
|---|---|---|---|
| Success 버튼, 토글 ON 글자 | white | ink | 초록 위 흰 글자 1.9:1 |
| 아이템 배지 글자 | white | ink | 12px 빨강 위 흰 글자 3.1:1 |
| 이스터에그 제목 | yellow-dark | ink | 흰 바탕 위 2.4:1 |
| 회색 보조 글자 | gray-dark | hud | 흰 바탕 위 3.3:1 |

Primary(blue)·Error(red) 흰 글자는 약 3:1이라 24px 이상 라벨에만 씁니다. 모든 버튼은 키보드 포커스 시 노란 4px 외곽선이 생깁니다.

## 바이브 코딩에서 쓰는 법

AI 코딩 도구에 이 시스템을 넘길 때 아래를 프롬프트 맨 앞에 붙이세요.

```
UI는 "골든타임 NES UI" 디자인 시스템만 사용해.
- tokens.css → nes-ui.css → nes-ui.js 순서로 불러오고, 새 CSS를 만들지 말고 gt- 클래스를 조합해.
- 모든 박스는 .gt-px를 붙이고 색은 --px-fill/--px-border/--px-shade 변수로만 바꿔. border-radius·그라데이션·blur 그림자 금지.
- 크기는 calc(N * var(--u)) (4px 격자). 게임 화면은 GoldenTimeUI.setScale(2).
- 아이콘은 <i class="gt-icon" data-gt-icon="이름"> 후 GoldenTimeUI.mountIcons().
- 시간 HUD는 GoldenTimeUI.setGoldenTime(hud, 남은초, 전체초).
- 각 컴포넌트의 마크업은 docs/<이름>.md의 "코드"를 그대로 따라.
```
작업 단위로 "`ResultPopup--fail`를 결과 화면에 붙여 줘, 지연 시간은 usedTime - idealTime"처럼 컴포넌트 이름과 변형을 콕 집어 말하면 결과가 안정적입니다.
