export type InitialState = 'instant' | 'now' | 'wait';
export interface RevealOptions {
  root?: Document | Element;
  /** Default ".ha-reveal". */
  selector?: string;
  /** Default "is-visible". */
  visibleClass?: string;
  /** Default "is-instant". */
  instantClass?: string;
  /** Pick up nodes added later. Default true. */
  observeMutations?: boolean;
}
export const ROOT_CLASS: string;
export const DEFAULT_SELECTOR: string;
export function initialState(rect: { top: number; bottom: number }, viewportHeight: number): InitialState;
export function canReveal(): boolean;
export function startReveal(options?: RevealOptions): () => void;
export function revealAll(options?: Pick<RevealOptions, 'root' | 'selector' | 'visibleClass'>): void;
export { startReveal as init };
