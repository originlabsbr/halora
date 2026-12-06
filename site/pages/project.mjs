import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { markdown } from '../lib/markdown.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const read = (f) => readFileSync(join(root, f), 'utf8');

export function projectPages() {
  const contributing = read('CONTRIBUTING.md').replace(/^# .*\n+/, '');
  const changelog = read('CHANGELOG.md').replace(/^# .*\n+/, '').replace(/^\[[^\]]+\]: .*$/gm, '').replace(/^All notable[\s\S]*?\n\n/, '');
  return [
    {
      key: 'contributing',
      title: 'Contributing',
      description: 'How to contribute to Halora: GitFlow, Conventional Commits, tests and the contrast gate, and how to add a component or a brand.',
      lede: 'Small, careful changes with tests. This page is rendered from CONTRIBUTING.md.',
      keywords: 'gitflow commits pull request tests add component brand',
      source: 'CONTRIBUTING.md',
      body: `<div class="doc-md">${markdown(contributing, { shiftHeadings: 0 }).replace(/<h2 /g, '<h2 class="doc-h2" ').replace(/<h3 /g, '<h3 class="doc-h3" ')}</div>`,
    },
    {
      key: 'changelog',
      title: 'Changelog',
      description: 'The Halora changelog in Keep a Changelog format, rendered from CHANGELOG.md.',
      lede: 'What changed in each release. Versions follow semantic versioning.',
      keywords: 'releases versions history 0.1.0',
      source: 'CHANGELOG.md',
      body: `<div class="doc-md">${markdown(changelog, { shiftHeadings: 0 }).replace(/<h2 /g, '<h2 class="doc-h2" ').replace(/<h3 /g, '<h3 class="doc-h3" ')}</div>`,
    },
  ];
}
