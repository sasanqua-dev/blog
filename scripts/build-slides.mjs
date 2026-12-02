#!/usr/bin/env node
// slides/<slug>/slides.md を Marp でHTML化し public/slides/<slug>/ に出力する。
// slides/<slug>/ 内のその他のファイル（画像など）も同じ場所にコピーされる。
// PDFも出したい場合: SLIDES_PDF=1 npm run slides （Chromeが必要）
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'slides');
const outDir = join(root, 'public', 'slides');
const marp = join(root, 'node_modules', '.bin', 'marp');

rmSync(outDir, { recursive: true, force: true });
if (!existsSync(srcDir)) process.exit(0);

for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
	if (!entry.isDirectory()) continue;
	const slug = entry.name;
	const input = join(srcDir, slug, 'slides.md');
	if (!existsSync(input)) continue;

	const out = join(outDir, slug);
	mkdirSync(out, { recursive: true });
	cpSync(join(srcDir, slug), out, { recursive: true, filter: (p) => !p.endsWith('slides.md') });
	execFileSync(marp, [input, '--theme-set', join(srcDir, 'themes'), '--html', '-o', join(out, 'index.html')], { stdio: 'inherit' });
	if (process.env.SLIDES_PDF) {
		execFileSync(marp, [input, '--theme-set', join(srcDir, 'themes'), '--pdf', '--allow-local-files', '-o', join(out, 'slides.pdf')], { stdio: 'inherit' });
	}
	console.log(`slides: ${slug}`);
}
