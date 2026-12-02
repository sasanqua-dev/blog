<!-- 自己紹介: アイコンを右上に表示 -->
<template>
	<div class="slidev-layout about">
		<img v-if="$slidev.configs.icon" class="icon" :src="$slidev.configs.icon" alt="" />
		<slot />
	</div>
</template>

<style scoped>
.icon {
	float: right;
	width: 240px;
	height: 240px;
	margin: 1em 0 0 1em;
	border-radius: 50%;
}
</style>
