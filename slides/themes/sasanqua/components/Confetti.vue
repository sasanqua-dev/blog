<script setup lang="ts">
import confetti from 'canvas-confetti'
import { onMounted } from 'vue'

// マウント時に紙吹雪を打ち上げる。v-if="$clicks >= n" と組み合わせるとクリックで発火できる
onMounted(() => {
	const fire = (x: number) =>
		confetti({ particleCount: 120, spread: 90, startVelocity: 55, origin: { x, y: 0.9 } })
	fire(0.15)
	fire(0.85)
})
</script>

<template><span /></template>
