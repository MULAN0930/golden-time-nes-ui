/**
 * 골든타임 NES UI — window.GoldenTimeUI
 * 프레임워크 없는 HTML + CSS 클래스 + 작은 JS 도우미. A-Frame 장면 위 HTML 오버레이에 씁니다.
 * 불러오기 순서: tokens.css → nes-ui.css(bundle.css) → nes-ui.js(bundle.js)
 */

/** 아이콘 이름 (12×12 픽셀) */
export type IconName =
  | "clock" | "megaphone" | "hammer" | "home" | "retry" | "check" | "x" | "warning"
  | "gear" | "fire" | "coffee" | "cursor" | "car" | "sound" | "pause" | "arrowdown";

/** 골든타임 상태. 남은 비율 >60% safe, 25~60% caution, ≤25% danger, 0 over */
export type GoldenTimeState = "safe" | "caution" | "danger" | "over";

export interface Settings { bgm: boolean; sfx: boolean; shake: boolean; }

/** <i class="gt-icon" data-gt-icon> */
export interface IconProps { name: IconName; /** 24 | 36 | 48 (×배율) */ size?: 24 | 36 | 48; }
/** <button class="gt-px gt-btn gt-btn--{variant}"> */
export interface ButtonProps { variant?: "normal" | "primary" | "success" | "warning" | "error"; icon?: IconName; label: string; disabled?: boolean; block?: boolean; }
/** <button class="gt-px gt-icon-btn" aria-label> */
export interface IconButtonProps { icon: IconName; "aria-label": string; }
/** <button class="gt-px gt-toggle" aria-pressed data-setting> */
export interface ToggleProps { pressed: boolean; setting?: keyof Settings; }
/** <div class="gt-px gt-hud" data-state> — 값은 setGoldenTime으로 */
export interface GoldenTimeHUDProps { remain: number; total: number; }
/** <button class="gt-px gt-item [gt-item--force]"> */
export interface ItemButtonProps { item: "megaphone" | "force"; count: number; }
/** <div class="gt-marker"> */
export interface MyCarMarkerProps { plate: string; }
/** <div class="gt-px gt-bubble [gt-bubble--megaphone|--tail-right]"> */
export interface SpeechBubbleProps { variant?: "tip" | "megaphone"; speaker?: string; text: string; tail?: "left" | "right"; }
/** <div class="gt-px gt-dialog"> */
export interface DialogBoxProps { name: string; text: string; }
/** <div class="gt-px gt-choice" role="listbox"> */
export interface ChoicePanelProps { question: string; options: { value: string; label: string; icon?: IconName }[]; }
/** <section class="gt-px gt-popup gt-popup--{type}"> */
export interface ResultPopupProps { type: "success" | "fail" | "timeover" | "easteregg"; remain?: number; delay?: number; }
/** <article class="gt-legal"> */
export interface LegalCardProps { plate: string; }
/** <section class="gt-px gt-modal"> */
export interface SettingsModalProps { open: boolean; }

export interface GoldenTimeUI {
  ICONS: Record<IconName, string[]>;
  /** 아이콘 SVG 문자열 (fill=currentColor) */
  iconSVG(name: IconName): string;
  /** root 안의 [data-gt-icon] 모두 채우기 */
  mountIcons(root?: ParentNode): void;
  /** 초 → "mm:ss" */
  formatTime(sec: number): string;
  /** HUD 게이지·숫자·상태 갱신, 새 상태 반환 */
  setGoldenTime(hud: HTMLElement, remain: number, total: number): GoldenTimeState;
  /** 선택지: 마우스·↑↓·Enter 처리. onSelect(data-value, index) */
  initChoice(panel: HTMLElement, onSelect?: (value: string, index: number) => void): { destroy(): void };
  /** 타자 효과. 클릭하면 즉시 완료 */
  typewrite(el: HTMLElement, text: string, charsPerSecond?: number): Promise<void>;
  settings: {
    get(): Settings;
    /** 저장 + document에 "gt:settings" 이벤트 */
    set<K extends keyof Settings>(key: K, value: Settings[K]): Settings;
    /** .gt-toggle[data-setting] 연결 */
    bind(root?: ParentNode): void;
  };
  /** 흔들기 (settings.shake가 false면 무시) */
  shake(el: HTMLElement): void;
  /** .gt-overlay 열기(등장 애니메이션 재생) / 닫기 */
  open(overlay: HTMLElement): void;
  close(overlay: HTMLElement): void;
  /** 3D 오브젝트 위치로 .gt-world-anchor 이동 (three.js / A-Frame) */
  projectToScreen(anchor: HTMLElement, object3D: any, camera: any, canvas: HTMLCanvasElement): void;
  /** UI 배율 정수 (1 = 원본, 2 = 1920 화면) */
  setScale(n: number, el?: HTMLElement): void;
}

declare global { interface Window { GoldenTimeUI: GoldenTimeUI; } }
