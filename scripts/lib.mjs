// Shared build helpers: CSS generation from the token source.
import { brands, colorNames, flattenStructure, fontTokens, PREFIX } from '../tokens/index.mjs';

export const LAYER_ORDER = '@layer ha-tokens, ha-base, ha-components;';
export const COMPONENTS = ['typography', 'button', 'header', 'toggles', 'card', 'chip', 'blocks', 'dialog', 'lights', 'reveal', 'code', 'prose'];

const v = (name) => `--${PREFIX}-${name}`;
const decls = (map, indent = '    ') => Object.entries(map).map(([k, val]) => `${indent}${v(k)}: ${val};`).join('\n');

export function structureBlock() {
  return `  :root {\n${decls(flattenStructure())}\n  }`;
}

/**
 * Color blocks for a brand. `selector` null emits the default (unscoped) blocks that make the brand the page default;
 * otherwise blocks are scoped to [data-brand="id"].
 */
export function colorBlocks(brand, { scoped }) {
  const fonts = fontTokens(brand);
  const light = brand.themes.light;
  const dark = brand.themes.dark;
  const attr = `[data-brand="${brand.id}"]`;
  const lightSel = scoped ? attr : ':root,\n  [data-theme="light"]';
  const darkSel = scoped ? `${attr}[data-theme="dark"]` : '[data-theme="dark"]';
  const mediaSel = scoped ? `:root${attr}:not([data-theme])` : ':root:not([data-theme])';
  const lightBody = `    color-scheme: light;\n${decls(fonts)}\n${decls(light)}`;
  const darkBody = `    color-scheme: dark;\n${decls(dark)}`;
  return [
    `  ${lightSel} {\n${lightBody}\n  }`,
    `  @media (prefers-color-scheme: dark) {\n    ${mediaSel} {\n${darkBody.replace(/^/gm, '  ')}\n    }\n  }`,
    `  ${darkSel} {\n${darkBody}\n  }`,
  ].join('\n\n');
}

export function tokensCss(brand = brands.origin) {
  return `@layer ha-tokens {\n${structureBlock()}\n\n${colorBlocks(brand, { scoped: false })}\n}\n`;
}

export function brandCss(brand) {
  return `/* Halora brand: ${brand.name}. Load after tokens.css and set data-brand="${brand.id}" on <html> or any scope element. */\n@layer ha-tokens {\n${colorBlocks(brand, { scoped: true })}\n}\n`;
}

export function allTokenNames() {
  const structure = Object.keys(flattenStructure());
  const colors = colorNames;
  const fonts = ['font-sans', 'font-mono', 'font-display'];
  return { structure, colors, fonts };
}
