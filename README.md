# 골든타임 NES UI — 코드 패키지

| 파일 | 내용 |
|---|---|
| `tokens.css` | 색·폰트·간격 변수 (`--nes-*`, `--font-*`) |
| `nes-ui.css` | 컴포넌트 클래스 (`gt-` 접두사) |
| `nes-ui.js` | `window.GoldenTimeUI` 도우미 (아이콘, 골든타임 HUD, 선택지, 대사, 설정, 3D 마커) |
| `nes-ui.d.ts` | 함수·속성 설명 (타입 문서) |
| `index.html` | 모든 컴포넌트 데모 (VS Code Live Server로 열기) |
| `DESIGN_SYSTEM.md` | 전체 규칙 + 바이브 코딩 프롬프트 |
| `docs/*.md` | 컴포넌트별 설명 (구조·변형·상태·코드·규칙) |

불러오는 순서: `tokens.css` → `nes-ui.css` → `nes-ui.js`. 게임 화면은 `GoldenTimeUI.setScale(2)`.
AI 코딩 도구에는 `DESIGN_SYSTEM.md`와 필요한 `docs/컴포넌트.md`를 함께 첨부하세요.
