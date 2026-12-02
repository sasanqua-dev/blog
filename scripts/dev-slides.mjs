#!/usr/bin/env node
// ライブプレビュー: npm run slides:dev -- <slug>   （slug 省略時は slides/ 内で最後のデッキ）
import { spawn } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'slides');
const decks = readdirSync(srcDir, { withFileTypes: true })
	.filter((e) => e.isDirectory() && e.name !== 'themes' && existsSync(join(srcDir, e.name, 'slides.md')))
	.map((e) => e.name)
	.sort();
const slug = process.argv[2] ?? decks.at(-1);
if (!slug || !decks.includes(slug)) {
	console.error(`deck not found. available: ${decks.join(', ') || '(none)'}`);
	process.exit(1);
}
const port = process.env.PORT ?? '8765';
spawn(join(root, 'node_modules', '.bin', 'slidev'), [join(srcDir, slug, 'slides.md'), '--port', port], {
	stdio: 'inherit',
	cwd: root,
}).on('exit', (code) => process.exit(code ?? 0));
