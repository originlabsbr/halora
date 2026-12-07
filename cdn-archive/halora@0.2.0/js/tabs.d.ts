export function nextTabIndex(key: string, index: number, count: number, options?: { vertical?: boolean; rtl?: boolean }): number;
export function selectTab(tab: Element, options?: { focus?: boolean }): void;
export interface TabsOptions {
  root?: ParentNode;
  selector?: string;
  hash?: boolean;
}
export function initTabs(options?: TabsOptions): () => void;
export { initTabs as init };
