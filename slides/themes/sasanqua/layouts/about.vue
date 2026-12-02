<!-- 自己紹介: 右上（QRバッジの下）にアイコンを表示。headmatter の icon を使う。QRコードは global-top.vue で全スライドに出る -->
<template>
	<div class="slidev-layout about">
		<img v-if="$slidev.configs.icon" class="icon" :src="$slidev.configs.icon" alt="" />
		<slot />
	</div>
</template>

<style scoped>
.icon {
	/* h2 の下線より下から始める（float だと下線に被るため絶対配置） */
	position: absolute;
	top: 170px;
	right: 92px;
	width: 220px;
	height: 220px;
	border-radius: 50%;
}
</style>
