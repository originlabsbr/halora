// Shared build helpers: CSS generation from the token source.
import { brands, colorNames, flattenStructure, fontTokens, PREFIX } from '../tokens/index.mjs';

export const LAYER_ORDER = '@layer ha-tokens, ha-base, ha-components;';
export const COMPONENTS = ['typography', 'button', 'header', 'toggles', 'card', 'chip', 'blocks', 'dialog', 'lights', 'reveal', 'code', 'prose', 'layout', 'forms', 'feedback', 'navigation', 'data', 'media', 'marketing'];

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

export function tokensCss(brand = brands.halora) {
  return `@layer ha-tokens {\n${structureBlock()}\n\n${colorBlocks(brand, { scoped: false })}\n}\n`;
}

export function brandCss(brand) {
  return `/* Halora brand: ${brand.name}. Load after tokens.css and set data-brand="${brand.id}" on <html> or any scope element. */\n@layer ha-tokens {\n${colorBlocks(brand, { scoped: true })}\n}\n`;
}

/** A copyable brand file with every color token for both themes, filled with the Halora defaults. */
export function brandTemplate(id = 'acme') {
  const h = brands.halora;
  const block = (sel, theme, { fontsToo }) => {
    const lines = [];
    if (fontsToo) lines.push(`    color-scheme: light;`, ...Object.entries(fontTokens(h)).map(([k, val]) => `    ${v(k)}: ${val};`));
    else lines.push('    color-scheme: dark;');
    for (const [k, val] of Object.entries(theme)) lines.push(`    ${v(k)}: ${val};`);
    return `  ${sel} {\n${lines.join('\n')}\n  }`;
  };
  return `/* Halora brand: ${id}.
   1. Edit the values below. Keep every token in both themes: a missing token falls back to the page default.
   2. Load this file after halora.css (or tokens.css).
   3. Turn it on with <html data-brand="${id}">, or put data-brand and data-theme on any element with class ha-scope.
   4. Check contrast: npx halora-check-brand ./${id}.css
   Rules: on-accent must reach 4.5:1 on accent-fill and accent-fill-hover. accent-text must reach 4.5:1 on canvas, surface and glass.
   accent, accent-light, ember and glow are decoration only (glows, gradients, rings, dots), never text. */
@layer ha-tokens {
${block(`[data-brand='${id}']`, h.themes.light, { fontsToo: true })}

${block(`[data-brand='${id}'][data-theme='dark']`, h.themes.dark, { fontsToo: false })}

  /* No JavaScript and no stored choice: follow the operating system. Keep these values equal to the dark block. */
  @media (prefers-color-scheme: dark) {
${block(`:root[data-brand='${id}']:not([data-theme])`, h.themes.dark, { fontsToo: false }).replace(/^/gm, '  ')}
  }
}
`;
}

export function allTokenNames() {
  const structure = Object.keys(flattenStructure());
  const colors = colorNames;
  const fonts = ['font-sans', 'font-mono', 'font-display'];
  return { structure, colors, fonts };
}
