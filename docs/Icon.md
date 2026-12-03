# Icon

12×12 격자에 그린 픽셀 아이콘으로, 모든 컴포넌트가 같은 도트 아이콘을 공유합니다.

## 언제 쓰나
버튼 앞 아이콘, HUD 시계, 아이템, 배지, 선택지 커서 등 UI 안의 모든 그림 기호. 장면 속 3D 오브젝트에는 쓰지 않습니다.

## 구조
1. `<i class="gt-icon" data-gt-icon="이름">` 빈 태그
2. `GoldenTimeUI.mountIcons()`가 안에 SVG를 채움 (칸마다 `<rect>`, `shape-rendering: crispEdges`)
3. 색은 `currentColor` → 부모나 `style="color:…"`로 지정

## 목록
| 이름 | 쓰는 곳 |
|---|---|
| `clock` | 골든타임 HUD, 골든타임 초과 배지 |
| `megaphone` | 확성기 아이템, 카페 호출 말풍선 |
| `hammer` | 강제처분 아이템 |
| `home` | 메인으로 버튼 |
| `retry` | 다시 도전하기 / 다시하기 |
| `check` / `x` / `warning` | 성공 / 실패 / 이스터에그 배지 |
| `gear` / `pause` | 설정 버튼 / 일시정지 제목 |
| `cursor` | 선택지 커서, 계속하기 |
| `arrowdown` | 대사창 다음, MY CAR 마커 화살표 |
| `car` / `coffee` / `sound` / `fire` | 선택지, 설정, 연출용 |

## 크기
| 클래스 | 1x | 2x(게임) |
|---|---|---|
| `.gt-icon` | 24px | 48px |
| `.gt-icon--36` | 36px | 72px |
| `.gt-icon--48` | 48px | 96px |

12의 배수가 아닌 크기(예: 30px)는 도트가 뭉개지니 쓰지 않습니다.

## 코드
```html
<i class="gt-icon" data-gt-icon="clock" style="color:var(--nes-yellow)"></i>
<script>GoldenTimeUI.mountIcons(document);</script>
```
새 아이콘 추가: `GoldenTimeUI.ICONS.이름 = [12글자 × 12줄]` ('#' = 칠함) 후 `mountIcons` 다시 호출.

## 규칙
- 한 아이콘에는 한 색만. 그라데이션, 외곽선 추가 금지.
- 외부 아이콘 폰트(Material 등)를 섞지 않습니다. 매끈한 선 아이콘이 픽셀 톤을 깨듭니다.

## 피그마
`01 Icons` 보드의 `Icon/이름` 컴포넌트와 같은 도트입니다.
