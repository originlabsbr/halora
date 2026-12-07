export interface TooltipOptions {
  root?: ParentNode;
}
export function initTooltips(options?: TooltipOptions): () => void;
export { initTooltips as init };
