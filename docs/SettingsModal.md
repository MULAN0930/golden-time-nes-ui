# SettingsModal

설정 버튼으로 여는 일시정지 창으로, 소리 2개와 화면 흔들림 1개를 켜고 끄며 다시하기·처음으로를 고릅니다.

## 언제 쓰나
퍼즐 중 `IconButton`(gear)을 누를 때, 또는 Esc. 열려 있는 동안 골든타임과 게임 입력을 멈춥니다.

## 구조
1. 오버레이 `.gt-overlay`
2. 픽셀 박스 520px (white, gray 음영)
3. 제목 행: pause 아이콘 + "일시정지" (`gt-title`)
4. 설정 행 × 3: 라벨(`gt-label`) + `Toggle`
   | 라벨 | 키 | 기본 |
   |---|---|---|
   | 배경음악 | `bgm` | ON |
   | 효과음 | `sfx` | ON |
   | 화면 흔들림 | `shake` | ON (멀미 배려용 끄기) |
5. 행동 버튼 3개 (꽉 채움): 계속하기(Success) / 다시하기 / 처음으로

## 코드
```html
<div class="gt-overlay" id="pause" hidden>
  <section class="gt-px gt-modal" role="dialog" aria-labelledby="pause-title">
    <h2 class="gt-modal__head" id="pause-title"><i class="gt-icon gt-icon--36" data-gt-icon="pause"></i>일시정지</h2>
    <div class="gt-modal__row"><span>배경음악</span><button class="gt-px gt-toggle" data-setting="bgm">ON</button></div>
    <div class="gt-modal__row"><span>효과음</span><button class="gt-px gt-toggle" data-setting="sfx">ON</button></div>
    <div class="gt-modal__row"><span>화면 흔들림</span><button class="gt-px gt-toggle" data-setting="shake">ON</button></div>
    <div class="gt-modal__actions">
      <button class="gt-px gt-btn gt-btn--success gt-btn--block" data-action="resume"><i class="gt-icon" data-gt-icon="cursor"></i><span>계속하기</span></button>
      <button class="gt-px gt-btn gt-btn--block" data-action="restart"><i class="gt-icon" data-gt-icon="retry"></i><span>다시하기</span></button>
      <button class="gt-px gt-btn gt-btn--block" data-action="title"><i class="gt-icon" data-gt-icon="home"></i><span>처음으로</span></button>
    </div>
  </section>
</div>
```
```js
GoldenTimeUI.settings.bind(pause);
pause.addEventListener("click", e => {
  const a = e.target.closest("[data-action]")?.dataset.action;
  if (a === "resume") { GoldenTimeUI.close(pause); game.resume(); }
  if (a === "restart") location.reload();
  if (a === "title") goTitle();
});
```

## 규칙
- 항목을 늘리지 않습니다(그래픽 품질·언어·음량 슬라이더 제외). 광고형 미니게임에 맞는 최소 구성입니다.
- 계속하기에 기본 포커스.

## 피그마
`04 Panels` → `SettingsModal`.
