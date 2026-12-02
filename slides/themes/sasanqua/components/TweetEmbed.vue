<!-- 公式のツイート埋め込み（Slidev 組み込みの <Tweet>）を、スライドの高さに収まるよう自動で縮小して表示する。
     画像つきなどの縦長ツイートがフッターに被るのを防ぐ。要ネットワーク。
     使い方: <TweetEmbed id="ツイートID" />   （縮小の基準の高さは max-height="440" で変更可） -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{ maxHeight?: number | string }>(), { maxHeight: 440 })

const inner = ref<HTMLElement>()
const scale = ref(1)
const height = ref(0)
let observer: ResizeObserver | undefined

function fit() {
	const el = inner.value
	if (!el) return
	// offsetHeight は transform の影響を受けない（スライドの拡大縮小とも無関係）
	const h = el.offsetHeight
	height.value = h
	scale.value = h > 0 ? Math.min(1, Number(props.maxHeight) / h) : 1
}

onMounted(() => {
	if (!inner.value) return
	observer = new ResizeObserver(fit)
	observer.observe(inner.value)
	fit()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
	<div class="fit" :style="{ height: `${height * scale}px` }">
		<div ref="inner" class="inner" :style="{ transform: `scale(${scale})` }">
			<Tweet v-bind="$attrs" />
		</div>
	</div>
</template>

<style scoped>
.fit { display: flex; justify-content: center; align-items: flex-start; overflow: visible; }
.inner { transform-origin: top center; width: max-content; }
</style>
