<script setup lang="ts">
import { useNav } from '@slidev/client'
const { currentPage, total } = useNav()
</script>

<!-- 全スライド共通: 右上にQRコードとXアカウント・URL / 最下部に青線、その下の左にイベント名・右に「現在ページ / 全ページ」 -->
<template>
	<div v-if="$slidev.configs.qr || $slidev.configs.x || $slidev.configs.homepage" class="badge">
		<div class="links">
			<div v-if="$slidev.configs.x" class="x">
				<span class="label">X</span> @{{ $slidev.configs.x }}
			</div>
			<div v-if="$slidev.configs.homepage" class="hp">{{ $slidev.configs.homepage }}</div>
		</div>
		<div v-if="$slidev.configs.qr" class="qr-card">
			<QrCode :value="$slidev.configs.qr" :size="66" />
		</div>
	</div>

	<div class="footer-line" />
	<div class="footer-event">{{ $slidev.configs.event }}</div>
	<div class="footer-page">{{ currentPage }} / {{ total }}</div>
</template>

<style scoped>
.badge {
	position: absolute;
	top: 26px;
	right: 56px;
	display: flex;
	align-items: center;
	gap: 14px;
	pointer-events: none;
}
.links {
	text-align: right;
	font-size: 0.7em;
	line-height: 1.5;
	color: var(--s-muted);
}
.links .x { color: var(--s-text); font-weight: 600; }
.links .label {
	display: inline-block;
	padding: 0 0.45em;
	margin-right: 0.3em;
	border-radius: 0.4em;
	background: #1e1e1e;
	color: #fff;
	font-size: 0.85em;
}
.qr-card {
	padding: 6px;
	background: #fff;
	border: 2px solid var(--s-sky);
	border-radius: 14px;
	line-height: 0;
}
.qr-card :deep(svg) { border-radius: 6px; }
.footer-line {
	position: absolute;
	left: 48px;
	right: 48px;
	bottom: 56px;
	height: 4px;
	border-radius: 2px;
	background: var(--s-sky);
}
.footer-event,
.footer-page {
	position: absolute;
	bottom: 18px;
	color: var(--s-muted);
	font-size: 0.7em;
}
.footer-event { left: 56px; }
.footer-page { right: 56px; }
</style>
