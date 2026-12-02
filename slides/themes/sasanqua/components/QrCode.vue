<script setup lang="ts">
import QRCode from 'qrcode'
import { computed } from 'vue'

// value のURLなどをQRコード(SVG)にして表示する。ビルド時ではなくブラウザ上で生成する
// 各モジュールと位置検出パターンの角を丸めて描く（読み取れるよう、角の丸みは小さめにしている）
const props = withDefaults(defineProps<{ value: string; size?: number }>(), { size: 180 })

// 角丸の四角形のパス（evenodd で穴あけにも使う）
function rr(x: number, y: number, w: number, h: number, r: number) {
	return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
}

const drawn = computed(() => {
	const { modules } = QRCode.create(props.value, { errorCorrectionLevel: 'M' })
	const n = modules.size
	const dark = (r: number, c: number) => modules.data[r * n + c] === 1
	// 位置検出パターン（左上・右上・左下の 7×7）の範囲
	const inFinder = (r: number, c: number) => (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)

	const finders = [[0, 0], [0, n - 7], [n - 7, 0]]
		.map(([r, c]) => rr(c, r, 7, 7, 2.2) + rr(c + 1, r + 1, 5, 5, 1.3) + rr(c + 2, r + 2, 3, 3, 0.6))
		.join('')

	let cells = ''
	for (let r = 0; r < n; r++) {
		for (let c = 0; c < n; c++) {
			if (dark(r, c) && !inFinder(r, c)) cells += rr(c + 0.04, r + 0.04, 0.92, 0.92, 0.32)
		}
	}
	return { n, d: finders + cells }
})
</script>

<template>
	<div class="qr" :style="{ width: `${size}px`, height: `${size}px` }">
		<svg :viewBox="`0 0 ${drawn.n} ${drawn.n}`" width="100%" height="100%" aria-hidden="true">
			<path :d="drawn.d" fill="#1e1e1e" fill-rule="evenodd" />
		</svg>
	</div>
</template>

<style scoped>
.qr :deep(svg) { display: block; }
</style>
