export type Motion = 'on' | 'off';
export const REDUCED_QUERY: string;
export function prefersReducedMotion(): boolean;
export function getMotion(root?: HTMLElement | null): Motion;
export function motionAllowed(root?: HTMLElement | null): boolean;
export function setMotion(state: Motion, options?: { root?: HTMLElement; storageKey?: string | null; storage?: Storage | null }): void;
export function onMotionChange(callback: (allowed: boolean) => void): () => void;
export function initMotionSwitch(options?: { selector?: string; storageKey?: string | null }): () => void;
export { initMotionSwitch as init };
