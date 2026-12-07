export const DEFAULT_DURATION: number;
export const MAX_VISIBLE: number;
export type ToastTone = 'info' | 'success' | 'warning' | 'danger';
export interface ToastOptions {
  title?: string;
  text?: string;
  tone?: ToastTone;
  duration?: number;
  dismissible?: boolean;
  position?: 'bottom' | 'top';
}
export function toastRole(tone: ToastTone): 'alert' | 'status';
export function toast(options?: ToastOptions): { el: HTMLElement | null; dismiss: () => void };
export { toast as init };
