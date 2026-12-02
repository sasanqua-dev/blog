<!-- 表紙: タイトルの下に「アイコン + 名前」。headmatter の icon / author を使う -->
<template>
	<div class="slidev-layout cover">
		<slot />
		<div v-if="$slidev.configs.author" class="author">
			<img v-if="$slidev.configs.icon" :src="$slidev.configs.icon" alt="" />
			<span>{{ $slidev.configs.author }}</span>
		</div>
	</div>
</template>

<style scoped>
	.cover {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.author {
		display: flex;
		align-items: center;
		gap: 0.5em;
	}
	.author img {
		width: 84px;
		height: 84px;
		border-radius: 50%;
	}
</style>
