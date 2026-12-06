// A tiny syntax highlighter for the languages the docs use. Output uses the .ha-tok-* classes.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const span = (cls, text) => `<span class="ha-tok-${cls}">${esc(text)}</span>`;

function scan(src, rules) {
  const re = new RegExp(rules.map((r) => `(${r[0].source})`).join('|'), 'gy');
  let out = '';
  let last = 0;
  let m;
  const plain = (t) => esc(t);
  // find next match from `last`
  const global = new RegExp(rules.map((r) => `(${r[0].source})`).join('|'), 'g');
  while ((m = global.exec(src))) {
    if (m[0] === '') { global.lastIndex++; continue; }
    out += plain(src.slice(last, m.index));
    const i = m.slice(1).findIndex((x) => x !== undefined);
    const [, cls] = rules[i];
    out += typeof cls === 'function' ? cls(m[0]) : span(cls, m[0]);
    last = m.index + m[0].length;
  }
  void re;
  return out + plain(src.slice(last));
}

const JS_KW = /\b(?:import|export|from|const|let|var|function|return|if|else|for|while|new|await|async|default|class|extends|true|false|null|undefined|typeof|of|in|as)\b/;
const rules = {
  js: [
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//, 'comment'],
    [/`(?:\\[\s\S]|[^`\\])*`|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/, 'string'],
    [JS_KW, 'keyword'],
    [/\b\d+(?:\.\d+)?\b/, 'number'],
    [/[A-Za-z_$][\w$]*(?=\()/, 'function'],
    [/[{}()[\];,.:=<>+\-*/!?&|]+/, 'punct'],
  ],
  css: [
    [/\/\*[\s\S]*?\*\//, 'comment'],
    [/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/, 'string'],
    [/@[\w-]+/, 'keyword'],
    [/--[\w-]+/, 'constant'],
    [/#[0-9a-fA-F]{3,8}\b/, 'number'],
    [/-?\d*\.?\d+(?:px|rem|em|vw|vh|vmax|ms|s|%|deg|ch)?\b/, 'number'],
    [/[\w-]+(?=\s*:(?!:))/, 'constant'],
    [/[\w-]+(?=\()/, 'function'],
    [/[{}();,:]+/, 'punct'],
  ],
  json: [
    [/"(?:\\.|[^"\\\n])*"(?=\s*:)/, 'constant'],
    [/"(?:\\.|[^"\\\n])*"/, 'string'],
    [/\b(?:true|false|null)\b/, 'keyword'],
    [/-?\d+(?:\.\d+)?/, 'number'],
    [/[{}[\],:]+/, 'punct'],
  ],
  bash: [
    [/#[^\n]*/, 'comment'],
    [/"(?:\\.|[^"\\\n])*"|'[^'\n]*'/, 'string'],
    [/\$[\w{}]+/, 'constant'],
    [/(?<=^|\s)--?[\w-]+/, 'constant'],
    [/(?<=^|\n)\s*(?:npm|pnpm|yarn|npx|docker|git|curl|node|gh)\b/, 'keyword'],
    [/https?:\/\/[^\s"']+/, 'string'],
  ],
};

function html(src) {
  const tag = /<!--[\s\S]*?-->|<\/?[A-Za-z][\w:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^>"'])*)?\/?>/g;
  let out = '';
  let last = 0;
  let m;
  while ((m = tag.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('<!--')) out += span('comment', t);
    else {
      const open = t.match(/^<\/?[\w:-]+/)[0];
      const rest = t.slice(open.length);
      const close = rest.match(/\/?>$/)[0];
      const attrs = rest.slice(0, rest.length - close.length);
      out += span('punct', open.startsWith('</') ? '</' : '<') + span('keyword', open.replace(/^<\/?/, ''));
      out += attrs.replace(/(\s+)([\w:@.-]+)(?:(=)("[^"]*"|'[^']*'|[^\s"'>]+))?/g, (_, sp, name, eq, val) =>
        esc(sp) + span('constant', name) + (eq ? span('punct', eq) + span('string', val) : ''),
      );
      out += span('punct', close);
    }
    last = m.index + t.length;
  }
  return out + esc(src.slice(last));
}

export function highlight(lang, src) {
  const l = { html: 'html', svg: 'html', xml: 'html', js: 'js', mjs: 'js', ts: 'js', jsx: 'js', tsx: 'js', css: 'css', json: 'json', bash: 'bash', sh: 'bash', shell: 'bash' }[lang];
  if (l === 'html') return html(src);
  if (l) return scan(src, rules[l]);
  return esc(src);
}
