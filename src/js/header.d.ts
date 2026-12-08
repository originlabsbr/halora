export const DEFAULT_THRESHOLD: number;
/** Width from which the inline nav shows and the header menu closes. */
export const MENU_BREAKPOINT: number;
export function isScrolled(scrollY: number, threshold?: number): boolean;
export interface HeaderOptions {
  selector?: string;
  threshold?: number;
  className?: string;
  /** An element or selector that scrolls instead of the window. Headers are looked up in its parent element. */
  scroller?: Element | string | null;
  /** Wire `[data-ha-header-menu]` toggles too. Default true (ignored with a scroller). */
  menu?: boolean;
}
export function initHeader(options?: HeaderOptions): () => void;
/** Wire every `[data-ha-header-menu]` toggle to the panel named by its aria-controls. */
export function initHeaderMenu(options?: { root?: ParentNode }): () => void;
export { initHeader as init };
