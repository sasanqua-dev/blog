<script setup lang="ts">
import { onMounted, ref } from 'vue'

// 0 から to まで数え上げる。v-if="$clicks >= n" と組み合わせるとクリックで開始できる
const props = withDefaults(defineProps<{ to: number; duration?: number }>(), { duration: 1200 })
const value = ref(0)

onMounted(() => {
	const start = performance.now()
	const tick = (now: number) => {
		const p = Math.min((now - start) / props.duration, 1)
		value.value = Math.round(props.to * (1 - Math.pow(1 - p, 3)))
		if (p < 1) requestAnimationFrame(tick)
	}
	requestAnimationFrame(tick)
})
</script>

<template>
	<span>{{ value.toLocaleString() }}</span>
</template>
