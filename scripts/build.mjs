// Deterministic build: tokens, CSS, JS, Tailwind preset and types into dist/.
import { build, transform } from 'esbuild';
import { transform as lcss } from 'lightningcss';
import { cp, mkdir, readFile, rm, writeFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brands, structure, flattenStructure, colorNames, PREFIX } from '../tokens/index.mjs';
import { brandCss, brandTemplate, COMPONENTS, LAYER_ORDER, tokensCss } from './lib.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const version = pkg.version;

const write = async (rel, text) => {
  const file = join(dist, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
};
const banner = (what) => `/*! Halora ${version} | ${what} | MIT | https://designsystem.lab.mateuseap.com */\n`;
const minifyCss = (code, filename) => lcss({ filename, code: Buffer.from(code), minify: true }).code.toString();

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

// ---------- CSS ----------
const read = (rel) => readFile(join(root, 'src/css', rel), 'utf8');
const baseCss = await read('base.css');
const componentCss = {};
for (const name of COMPONENTS) componentCss[name] = await read(`components/${name}.css`);

const withOrder = (css) => `${LAYER_ORDER}\n\n${css}`;
await write('tokens.css', banner('tokens') + withOrder(tokensCss(brands.halora)));
for (const brand of Object.values(brands)) await write(`brands/${brand.id}.css`, banner(`brand ${brand.id}`) + withOrder(brandCss(brand)));
await write('brand-template.css', brandTemplate('acme'));
// Deprecated alias kept for one minor release: data-brand="origin" resolves to the Halora default values.
await write('brands/origin.css', banner('brand origin (deprecated alias of the default Halora look)') + withOrder(brandCss({ ...brands.halora, id: 'origin', name: 'Origin' }).replace('/* Halora brand: Origin.', '/* DEPRECATED: use the default (no data-brand) or data-brand="halora". Removed in 0.3.\n   Halora brand: Origin.')));
await write('base.css', banner('base') + withOrder(baseCss));
for (const name of COMPONENTS) await write(`components/${name}.css`, banner(`component ${name}`) + withOrder(componentCss[name]));
const allComponents = COMPONENTS.map((n) => componentCss[n]).join('\n');
await write('components.css', banner('components') + withOrder(allComponents));

const bundle = (brand) => banner(`${brand.id} bundle`) + withOrder([tokensCss(brand), baseCss, allComponents].join('\n'));
await write('halora.css', bundle(brands.halora));
await write('halora.min.css', banner('min') + minifyCss(withOrder([tokensCss(brands.halora), baseCss, allComponents].join('\n')), 'halora.css'));
for (const brand of Object.values(brands)) {
  if (brand.id === 'halora') continue;
  const css = [tokensCss(brand), baseCss, allComponents].join('\n');
  await write(`bundles/halora.${brand.id}.css`, bundle(brand));
  await write(`bundles/halora.${brand.id}.min.css`, banner(`${brand.id} min`) + minifyCss(withOrder(css), `halora.${brand.id}.css`));
}

// ---------- tokens.json, tokens.js, tokens.d.ts ----------
const flat = flattenStructure();
const json = {
  name: pkg.name,
  version,
  prefix: PREFIX,
  structure,
  css: Object.fromEntries(Object.entries(flat).map(([k, val]) => [`--${PREFIX}-${k}`, val])),
  defaultBrand: 'halora',
  brands: Object.fromEntries(
    Object.values(brands).map((b) => [b.id, { name: b.name, description: b.description, fonts: b.fonts, themes: b.themes }]),
  ),
};
await write('tokens.json', JSON.stringify(json, null, 2) + '\n');
await write('tokens.js', `// Generated. Token names and values.\nexport const tokens = ${JSON.stringify(json, null, 2)};\nexport const cssVar = (name) => \`var(--${PREFIX}-\${name})\`;\n`);
const union = (names) => names.map((n) => `'${n}'`).join(' | ');
const fontNames = ['font-sans', 'font-mono', 'font-display'];
await write(
  'tokens.d.ts',
  `// Generated. Token name types.\nexport type ColorToken = ${union(colorNames)};\nexport type StructureToken = ${union(Object.keys(flat))};\nexport type FontToken = ${union(fontNames)};\nexport type TokenName = ColorToken | StructureToken | FontToken;\nexport type BrandId = ${union(Object.keys(brands))};\nexport const tokens: {\n  name: string;\n  version: string;\n  prefix: 'ha';\n  structure: Record<string, Record<string, string>>;\n  css: Record<string, string>;\n  defaultBrand: BrandId;\n  brands: Record<BrandId, { name: string; description: string; fonts: Record<'sans' | 'mono' | 'display', string>; themes: Record<'light' | 'dark', Record<ColorToken, string>> }>;\n};\nexport function cssVar(name: TokenName): string;\n`,
);

// ---------- Tailwind preset ----------
const c = (n) => `var(--${PREFIX}-${n})`;
const preset = {
  // Halora ships its own reset in base.css. Tailwind's unlayered preflight would override Halora's layered styles.
  corePlugins: { preflight: false },
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        canvas: c('canvas'),
        surface: c('surface'),
        'surface-2': c('surface-2'),
        raised: c('raised'),
        sunken: c('sunken'),
        line: c('border'),
        'line-strong': c('border-strong'),
        ink: c('text'),
        'ink-strong': c('text-strong'),
        muted: c('muted'),
        faint: c('faint'),
        accent: {
          DEFAULT: c('accent'),
          hover: c('accent-hover'),
          light: c('accent-light'),
          ink: c('accent-ink'),
          fill: c('accent-fill'),
          'fill-hover': c('accent-fill-hover'),
          on: c('on-accent'),
          text: c('accent-text'),
        },
        ember: c('ember'),
        glow: c('glow'),
        teal: c('teal'),
        danger: c('danger'),
        success: c('success'),
        ring: c('focus-ring'),
      },
      fontFamily: { sans: c('font-sans'), mono: c('font-mono'), display: c('font-display') },
      fontSize: Object.fromEntries(
        Object.keys(structure.text).map((k) => {
          const extra = {};
          if (structure.leading[k]) extra.lineHeight = c(`leading-${k}`);
          if (structure.tracking[k]) extra.letterSpacing = c(`tracking-${k}`);
          return [k, [c(`text-${k}`), extra]];
        }),
      ),
      borderRadius: Object.fromEntries(Object.keys(structure.radius).map((k) => [k, c(`radius-${k}`)])),
      boxShadow: { glass: c('shadow-glass'), raised: c('shadow-raised'), accent: c('shadow-accent'), overlay: c('shadow-overlay') },
      spacing: Object.fromEntries(Object.keys(structure.space).filter((k) => /^\d+$/.test(k) && k !== '0').map((k) => [`ha-${k}`, c(`space-${k}`)])),
      transitionTimingFunction: { halora: c('ease'), 'halora-spring': c('spring') },
      transitionDuration: { fast: c('dur-fast'), base: c('dur-base'), slow: c('dur-slow'), reveal: c('dur-reveal') },
      zIndex: Object.fromEntries(Object.keys(structure.z).filter((k) => k !== 'lights').map((k) => [`ha-${k}`, structure.z[k]])),
      screens: Object.fromEntries(Object.entries(structure.breakpoint).map(([k, val]) => [`ha-${k}`, val])),
      maxWidth: { 'ha-page': c('container'), 'ha-narrow': c('container-narrow'), 'ha-prose': c('container-prose') },
    },
  },
};
const presetJson = JSON.stringify(preset, null, 2);
await write('tailwind-preset.cjs', `// Halora Tailwind preset. Maps theme keys to --ha-* custom properties.\n// Usage: presets: [require('@originlabsbr/halora/tailwind-preset')]\n'use strict';\nmodule.exports = ${presetJson};\n`);
await write('tailwind-preset.mjs', `// Halora Tailwind preset (ESM). Maps theme keys to --ha-* custom properties.\nexport default ${presetJson};\n`);
await write('tailwind-preset.d.ts', `declare const preset: { corePlugins: { preflight: boolean }; darkMode: unknown; theme: { extend: Record<string, unknown> } };\nexport default preset;\n`);

await write('css.d.ts', '// Side-effect CSS entry points (for example `import "@originlabsbr/halora/css"`).\nexport {};\n');

// ---------- JS ----------
const define = { __HALORA_VERSION__: JSON.stringify(version) };
const jsFiles = (await readdir(join(root, 'src/js'))).sort();
for (const file of jsFiles) {
  const src = await readFile(join(root, 'src/js', file), 'utf8');
  if (file.endsWith('.d.ts')) await write(`js/${file}`, src);
  else if (file.endsWith('.js')) {
    const out = await transform(src, { loader: 'js', format: 'esm', minify: true, target: 'es2020', define, legalComments: 'none' });
    await write(`js/${file}`, out.code);
  }
}
await build({
  entryPoints: [join(root, 'src/js/index.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  globalName: 'Halora',
  target: 'es2020',
  define,
  legalComments: 'none',
  outfile: join(dist, 'halora.iife.js'),
  banner: { js: banner('iife') },
});

// Pre-paint snippet as a file (default storage key "theme").
const { themeInitScript } = await import('../src/js/theme.js');
const init = await transform(themeInitScript(), { loader: 'js', minify: true });
await write('theme-init.js', init.code);

console.log(`halora ${version} built to dist/`);
