<!-- 自己紹介スライド用（タイトルは付けず、これだけを置く）。左にQRコード、右に「アイコン + 名前」「Xのユーザー名」「URL」を縦に並べる。
     headmatter の icon / author / x / homepage / qr を使う。使い方: スライド本文に <ProfileCard /> と書く -->
<template>
	<div class="profile">
		<div v-if="$slidev.configs.qr" class="qr-card">
			<QrCode :value="$slidev.configs.qr" :size="290" />
		</div>
		<div class="info">
			<div class="row name">
				<img v-if="$slidev.configs.icon" :src="$slidev.configs.icon" alt="" />
				<span>{{ $slidev.configs.author }}</span>
			</div>
			<div v-if="$slidev.configs.x" class="row x">
				<span class="label">X</span>
				<span>@{{ $slidev.configs.x }}</span>
			</div>
			<div v-if="$slidev.configs.homepage" class="row hp">{{ $slidev.configs.homepage }}</div>
		</div>
	</div>
</template>

<style scoped>
.profile {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 90px;
	/* タイトルなしで、スライド（フッターとバッジを除いた領域）の中央に置く */
	height: 540px;
	margin-top: 20px;
}
.qr-card {
	padding: 18px;
	background: #fff;
	border: 4px solid var(--s-sky);
	border-radius: 28px;
	line-height: 0;
}
.info {
	display: flex;
	flex-direction: column;
	gap: 26px;
}
.row {
	display: flex;
	align-items: center;
	gap: 20px;
}
.name img {
	width: 120px;
	height: 120px;
	border-radius: 50%;
}
.name span {
	white-space: nowrap;
	font-size: 1.4em;
	font-weight: 700;
	color: var(--s-accent-dark);
}
.x { font-size: 1.2em; font-weight: 600; }
.x .label {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 1.7em;
	height: 1.7em;
	border-radius: 0.45em;
	background: #1e1e1e;
	color: #fff;
	font-size: 0.8em;
}
.hp { font-size: 1.1em; color: var(--s-muted); padding-left: 0.2em; }
</style>
