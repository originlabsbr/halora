export interface Palette {
  tones: ReadonlyArray<readonly [number, number, number]>;
  maxAlpha: number;
}
export interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  tone: number;
  alpha: number;
}
export type Palettes = Record<string, { light: Palette; dark: Palette }>;
export const MIN_Z: number;
export const MAX_PARTICLES: number;
export const MIN_PARTICLES: number;
export const AREA_PER_PARTICLE: number;
export const DRIFT_SPEED: number;
export const MAX_DPR: number;
export const FRAME_MS: number;
export const START_DELAY_MS: number;
export const PARALLAX_PX: number;
export const PALETTES: Palettes;
export function parseRgb(input: string): number[] | null;
export function paletteFromTokens(styleOf: (name: string) => string, theme: 'light' | 'dark'): Palette | null;
export function particleCount(width: number, height: number): number;
export function createParticle(palette: Palette, rand?: () => number, z?: number): Particle;
export function createField(count: number, palette: Palette, rand?: () => number): Particle[];
export function resizeField(field: Particle[], count: number, palette: Palette, rand?: () => number): Particle[];
export function retone(field: Particle[], palette: Palette, rand?: () => number): void;
export function advance(field: Particle[], dt: number, palette: Palette, rand?: () => number): void;
export function depthFade(z: number): number;
export function startParticles(options?: { canvas?: HTMLCanvasElement | string; palettes?: Palettes; parallax?: boolean }): () => void;
export { startParticles as init };
export declare const SCROLL_PARALLAX: number;
export declare const SCROLL_EASE: number;
export declare const SCROLL_FRAME_MS: number;
export declare const SCROLL_ACTIVE_MS: number;
/** True when only the height changed by an amount typical of a mobile address bar showing or hiding. */
export declare function isToolbarResize(prev: { width: number; height: number }, next: { width: number; height: number }): boolean;
/** Vertical offset for a particle at depth z (0..1, 1 is far) for a smoothed scroll position. */
export declare function scrollShift(smoothScrollY: number, z: number): number;
