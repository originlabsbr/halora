// Authoring helpers for documentation pages. Everything returns HTML strings.
import { esc, highlight } from './highlight.mjs';
import { icons } from './icons.mjs';

export const slug = (t) => String(t).toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function dedent(s) {
  const lines = s.replace(/^\n+|\s+$/g, '').split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(indent)).join('\n');
}

export const copyButton = (label = 'Copy code') =>
  `<button type="button" class="ha-icon-button ha-icon-button--sm ha-icon-button--plain doc-copy" data-copy aria-label="${label}" title="${label}"><span class="doc-copy__icon">${icons.copy}</span><span class="doc-copy__done">${icons.check}</span></button>`;

/** A highlighted code block with a copy button. */
export function codeBlock(lang, source, { title } = {}) {
  const src = dedent(source);
  const label = title || { html: 'HTML', css: 'CSS', js: 'JavaScript', json: 'JSON', bash: 'Terminal', text: 'Text', ts: 'TypeScript', mjs: 'JavaScript' }[lang] || lang;
  return `<figure class="ha-code doc-code"><div class="ha-code__bar"><span>${esc(label)}</span>${copyButton()}</div><pre tabindex="0"><code data-lang="${lang}">${highlight(lang, src)}</code></pre></figure>`;
}
export const code = codeBlock;

export const h2 = (title, id = slug(title)) => `<h2 id="${id}" class="doc-h2">${title}<a class="doc-anchor" href="#${id}" aria-label="Link to this section">#</a></h2>`;
export const h3 = (title, id = slug(title)) => `<h3 id="${id}" class="doc-h3">${title}<a class="doc-anchor" href="#${id}" aria-label="Link to this section">#</a></h3>`;
export const p = (html) => `<p>${html}</p>`;
export const ic = (s) => `<code class="ha-inline-code">${esc(s)}</code>`;
export const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;

let tableCount = 0;
export function table(head, rows, { mono = [0], caption } = {}) {
  tableCount += 1;
  return `<div class="doc-table-wrap" tabindex="0" role="region" aria-label="${esc(caption || `${head.join(', ').replace(/<[^>]+>/g, '')} table ${tableCount}`)}"><table class="doc-table">${caption ? `<caption class="ha-visually-hidden">${esc(caption)}</caption>` : ''}<thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 && mono.includes(0) ? `<th scope="row"><code class="ha-inline-code">${esc(c)}</code></th>` : `<td>${c}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}

/** A live demo: the HTML is rendered in a stage and shown as code, from the same string. */
export function demo(html, { stage = '', title = 'HTML', note, hideCode = false, id } = {}) {
  const src = dedent(html);
  return `<div class="doc-demo"${id ? ` id="${id}"` : ''}><div class="doc-demo__stage ${stage}">${src}</div>${hideCode ? '' : codeBlock('html', src, { title })}${note ? `<p class="doc-demo__note">${note}</p>` : ''}</div>`;
}

export const callout = (kind, html) => `<aside class="doc-callout doc-callout--${kind}"><strong class="doc-callout__title">${{ note: 'Note', warn: 'Careful', tip: 'Tip' }[kind]}</strong><div>${html}</div></aside>`;

export function doDont(dos, donts) {
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  return `<div class="doc-dodont"><div class="doc-do"><h3 class="doc-dodont__title">Do</h3>${list(dos)}</div><div class="doc-dont"><h3 class="doc-dodont__title">Don't</h3>${list(donts)}</div></div>`;
}

export const a11yList = (items) => `<ul class="doc-checks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export const demoIcon = (name) => icons[name];
