# MyCarMarker

퍼즐 판 위 "내 불법주차 차량"을 가리키는 노란 월드 마커로, 플레이어가 자기 차에 집중하게 만듭니다.

## 언제 쓰나
퍼즐 1~3단계 내내 내 차(번호판 1234) 머리 위. 내 차를 다 빼면 사라집니다. 프로젝트 메시지("내 차 때문에")의 핵심 장치이므로 생략하지 않습니다.

## 구조
1. 태그 `.gt-marker__tag` (yellow / yellow-dark 음영) — "MY CAR"(`gt-tag`) + 번호판(`gt-num-s`, red-dark)
2. 아래 화살표 아이콘 (yellow)
3. 전체가 0.8초 주기로 4px 위아래 (`steps(2)`)

## 코드
```html
<div class="gt-world-anchor" id="mycar-anchor">
  <div class="gt-marker">
    <div class="gt-px gt-marker__tag">
      <span class="gt-marker__title">MY CAR</span><span class="gt-marker__plate">1234</span>
    </div>
    <i class="gt-icon" data-gt-icon="arrowdown"></i>
  </div>
</div>
```
3D 차를 따라다니게 하기 (A-Frame):
```js
AFRAME.registerComponent("mycar-marker", {
  tick() {
    const scene = this.el.sceneEl;
    GoldenTimeUI.projectToScreen(anchor, this.el.object3D, scene.camera, scene.canvas);
  }
});
// <a-entity gltf-model="#mycar" mycar-marker></a-entity>
```
`.gt-world-anchor`가 위치(가운데 아래 기준)를, `.gt-marker`가 통통 튀는 애니메이션을 맡습니다. 둘을 한 요소에 합치면 transform이 겹쳐 깨집니다.

## 규칙
- 내 차 외 다른 차에는 마커를 달지 않습니다. 대신 다른 차는 채도를 낮춰 내 차가 돋보이게 합니다.
- 번호판 숫자는 카페 장면 호출("여기 1234 차주분!")과 같아야 합니다.

## 피그마
`03 HUD` → `Marker/MyCar`.
