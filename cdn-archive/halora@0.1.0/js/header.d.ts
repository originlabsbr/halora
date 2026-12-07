export const DEFAULT_THRESHOLD: number;
export function isScrolled(scrollY: number, threshold?: number): boolean;
export interface HeaderOptions {
  selector?: string;
  threshold?: number;
  className?: string;
}
export function initHeader(options?: HeaderOptions): () => void;
export { initHeader as init };
