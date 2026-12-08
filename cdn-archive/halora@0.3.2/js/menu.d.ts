export function nextMenuIndex(key: string, index: number, count: number): number;
export function typeaheadIndex(labels: string[], query: string, from?: number): number;
export interface MenuOptions {
  root?: ParentNode;
  selector?: string;
}
export function initMenus(options?: MenuOptions): () => void;
export { initMenus as init };
