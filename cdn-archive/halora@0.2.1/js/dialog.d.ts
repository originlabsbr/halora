export function isBackdropClick(event: { target: unknown; clientX: number; clientY: number }, dialog: HTMLDialogElement): boolean;
export function idFromHash(hash: string): string;
export function openDialog(dialog: HTMLDialogElement | null, options?: { trigger?: Element | null; hash?: boolean }): void;
export function closeDialog(dialog: HTMLDialogElement | null, options?: { hash?: boolean }): void;
export function initDialogs(options?: { root?: ParentNode; selector?: string; hash?: boolean }): () => void;
export { initDialogs as init };
