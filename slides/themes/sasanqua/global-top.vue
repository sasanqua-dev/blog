<script setup lang="ts">
import { useNav } from '@slidev/client'
const { currentPage } = useNav()
</script>

<!-- 全スライド共通: 角丸の細い枠線 / 左下に発表場所 / 右下にページ番号 -->
<template>
	<div class="frame" />
	<div v-if="$slidev.configs.event" class="footer-event">{{ $slidev.configs.event }}</div>
	<div class="footer-page">{{ currentPage }}</div>
</template>

<style scoped>
.frame {
	position: absolute;
	inset: 32px;
	border: 3px solid var(--s-sky);
	border-radius: 20px;
	pointer-events: none;
}
.footer-event,
.footer-page {
	position: absolute;
	bottom: 44px;
	color: var(--s-muted);
	font-size: 0.55em;
}
.footer-event { left: 56px; }
.footer-page { right: 56px; }
</style>
