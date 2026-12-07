export const DEFAULT_THRESHOLD: number;
export function isScrolled(scrollY: number, threshold?: number): boolean;
export interface HeaderOptions {
  selector?: string;
  threshold?: number;
  className?: string;
  /** An element or selector that scrolls instead of the window. Headers are looked up in its parent element. */
  scroller?: Element | string | null;
}
export function initHeader(options?: HeaderOptions): () => void;
export { initHeader as init };
