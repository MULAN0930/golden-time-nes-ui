# Button

4px 픽셀 테두리와 오른쪽 아래 음영을 가진 기본 버튼으로, 누르면 음영이 왼쪽 위로 옮겨 가며 꾹 눌립니다.

## 언제 쓰나
결과 팝업 하단 행동, 설정창 행동, 선택지 항목. 한 화면에 Primary(또는 Success)는 하나만.

## 구조
1. 픽셀 박스 `.gt-px` (테두리 + 모서리 깎기 + 음영)
2. 선택: 아이콘 `.gt-icon` (24px)
3. 라벨 `<span>` (Do Hyeon 24px)

## 변형
| 클래스 | 바탕 / 음영 | 글자 | 용도 |
|---|---|---|---|
| (기본) | white / gray | ink | 보조 행동: 메인으로, 다시하기, 처음으로 |
| `--primary` | blue / blue-dark | white | 주요 행동: 다시 도전하기 |
| `--success` | green / green-dark | ink | 진행·긍정: 계속하기, 게임 시작 |
| `--warning` | yellow / yellow-dark | ink | 선택지에서 지금 고른 항목 |
| `--error` | red / red-dark | white | 위험·포기 (드물게) |
| `--block` | — | — | 부모 너비 꽉 채움 (설정창) |

## 상태
| 상태 | 표현 |
|---|---|
| Default | 음영 오른쪽 아래 4px |
| Hover | 변화 없음 (게임 패드·터치와 동일하게) |
| Pressed (`:active`, `.is-pressed`) | 음영 왼쪽 위, 내용 4px 오른쪽 아래로 |
| Focus (`:focus-visible`) | 노란 4px 외곽선 |
| Disabled (`disabled`) | 회색 바탕·테두리·글자, 커서 금지 |

## 토큰
`nes-*` 색, `gt-label` 글꼴, `px-1`(테두리·음영), `space-4`/`space-6`(안쪽 여백).

## 코드
```html
<button class="gt-px gt-btn gt-btn--primary">
  <i class="gt-icon" data-gt-icon="retry"></i><span>다시 도전하기</span>
</button>
```
`.gt-px`는 반드시 함께 붙입니다. 테두리·음영은 `--px-fill`, `--px-border`, `--px-shade` 변수로 바뀌므로 새 색 변형도 변수 3개만 지정하면 됩니다.

## 규칙
- 둥근 모서리(`border-radius`), 그라데이션, 흐린 그림자를 넣지 않습니다.
- 라벨은 동사로 짧게: "다시 도전하기", "메인으로".
- Success 버튼 글자는 ink입니다. 흰 글자는 초록 위 대비가 1.9:1이라 읽히지 않습니다(피그마 원본과 다름).
- Primary·Error 흰 글자는 대비 약 3:1이라 24px 이상에서만 씁니다.

## 피그마
`02 Buttons` → `Button` (Type × State 15개). 속성 Label·Show icon·Icon이 HTML의 span·아이콘과 대응합니다.
