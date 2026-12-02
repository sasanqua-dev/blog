#!/usr/bin/env node
// slides/<slug>/slides.md を Slidev でビルドし public/slides/<slug>/ に出力する。
// slides/<slug>/public/ 内の画像などは Slidev がそのまま同梱する。
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'slides');
const outDir = join(root, 'public', 'slides');
const slidev = join(root, 'node_modules', '.bin', 'slidev');

rmSync(outDir, { recursive: true, force: true });
if (!existsSync(srcDir)) process.exit(0);

for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
	if (!entry.isDirectory() || entry.name === 'themes') continue;
	const slug = entry.name;
	const input = join(srcDir, slug, 'slides.md');
	if (!existsSync(input)) continue;
	if (!readFileSync(input, 'utf8').trim()) {
		console.warn(`slides: skip ${slug} (slides.md is empty)`);
		continue;
	}

	const out = join(outDir, slug);
	mkdirSync(out, { recursive: true });
	execFileSync(slidev, ['build', input, '--base', `/slides/${slug}/`, '--out', out], { stdio: 'inherit', cwd: root });
	console.log(`slides: ${slug}`);
}
