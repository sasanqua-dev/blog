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

// 公開日 (pubDate, JST) 前のスライドはビルドしない
const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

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

	const pubDate = readFileSync(input, 'utf8').match(/^pubDate:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
	if (pubDate && pubDate > today) {
		console.warn(`slides: skip ${slug} (unpublished until ${pubDate})`);
		continue;
	}

	const out = join(outDir, slug);
	mkdirSync(out, { recursive: true });
	execFileSync(slidev, ['build', input, '--base', `/slides/${slug}/`, '--out', out], { stdio: 'inherit', cwd: root });
	console.log(`slides: ${slug}`);
}
