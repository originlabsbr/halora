export type Theme = 'light' | 'dark';
export interface ThemeLabels {
  toLight: string;
  toDark: string;
}
export interface ThemeController {
  readonly theme: Theme;
  set(theme: Theme): void;
  toggle(): void;
  destroy(): void;
}
export interface ThemeOptions {
  /** localStorage key. Default "theme". */
  storageKey?: string;
  /** Selector for toggle buttons. Default "[data-ha-theme-toggle]". */
  toggleSelector?: string;
  labels?: ThemeLabels;
  root?: HTMLElement;
  storage?: Pick<Storage, 'getItem' | 'setItem'> | null;
  onChange?(theme: Theme): void;
}
export const THEMES: readonly Theme[];
export const DEFAULT_STORAGE_KEY: string;
export const DEFAULT_LABELS: ThemeLabels;
export function isTheme(value: unknown): value is Theme;
export function resolveTheme(input?: { stored?: string | null; prefersDark?: boolean }): Theme;
export function readStoredTheme(storageKey?: string, storage?: Pick<Storage, 'getItem'> | null): Theme | null;
export function systemPrefersDark(): boolean;
export function getTheme(root?: HTMLElement | null): Theme;
export function themeLabel(theme: Theme, labels?: ThemeLabels): string;
export function themeInitScript(options?: { storageKey?: string }): string;
export function initTheme(options?: ThemeOptions): ThemeController;
export { initTheme as init };
