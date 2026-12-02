<script setup lang="ts">
import QRCode from 'qrcode'
import { ref, watchEffect } from 'vue'

// value のURLなどをQRコード(SVG)にして表示する。ビルド時ではなくブラウザ上で生成する
const props = withDefaults(defineProps<{ value: string; size?: number }>(), { size: 180 })
const svg = ref('')

watchEffect(async () => {
	svg.value = await QRCode.toString(props.value, { type: 'svg', margin: 0, color: { dark: '#1e1e1e', light: '#0000' } })
})
</script>

<template>
	<div class="qr" :style="{ width: `${size}px`, height: `${size}px` }" v-html="svg" />
</template>

<style scoped>
.qr :deep(svg) { width: 100%; height: 100%; display: block; }
</style>
