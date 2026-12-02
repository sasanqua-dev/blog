<!-- ツイート(X)をカードで表示する。外部への通信なし。PDF/オフラインでも崩れない。

     <TweetCard name="さざんか" handle="sasanqua-dev" date="2026-12-02" :likes="12" url="https://x.com/...">
     本文をここに書く（Markdown可）
     </TweetCard>

     image に画像URLを渡すと本文の下に表示。avatar を省略し、handle が headmatter の x と同じなら icon を使う。
     ※ 公式の埋め込みは Slidev 組み込みの <Tweet id="ツイートID" /> を使う（要ネットワーク） -->
<script setup lang="ts">
defineProps<{
	url?: string
	name?: string
	handle?: string
	avatar?: string
	date?: string
	image?: string
	likes?: number
	reposts?: number
	text?: string
}>()
</script>

<template>
	<component :is="url ? 'a' : 'div'" class="tweet" :href="url" target="_blank" rel="noopener">
		<div class="head">
			<img v-if="avatar || (handle && handle === $slidev.configs.x && $slidev.configs.icon)" class="avatar" :src="avatar ?? $slidev.configs.icon" alt="" />
			<div v-else class="avatar fallback">{{ (name ?? handle ?? '?').slice(0, 1) }}</div>
			<div class="who">
				<div class="name">{{ name ?? handle }}</div>
				<div v-if="handle" class="handle">@{{ handle }}</div>
			</div>
			<svg class="logo" viewBox="0 0 24 24" aria-hidden="true">
				<path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
			</svg>
		</div>
		<div class="body"><slot>{{ text }}</slot></div>
		<img v-if="image" class="media" :src="image" alt="" />
		<div v-if="date || likes != null || reposts != null" class="foot">
			<span v-if="date">{{ date }}</span>
			<span v-if="reposts != null">🔁 {{ reposts.toLocaleString() }}</span>
			<span v-if="likes != null">♡ {{ likes.toLocaleString() }}</span>
		</div>
	</component>
</template>

<style scoped>
.tweet {
	display: block;
	max-width: 860px;
	margin: 0.4em auto;
	padding: 28px 32px;
	background: #fff;
	border: 2px solid var(--s-line);
	border-radius: 24px;
	box-shadow: 0 4px 18px rgba(30, 61, 82, 0.08);
	color: var(--s-text);
	text-decoration: none;
}
.head { display: flex; align-items: center; gap: 16px; }
.avatar { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; }
.avatar.fallback {
	display: flex; align-items: center; justify-content: center;
	background: var(--s-sky); color: #fff; font-weight: 700; font-size: 1.2em;
}
.who { flex: 1; line-height: 1.3; }
.name { font-weight: 700; font-size: 1em; color: #1e1e1e; }
.handle { font-size: 0.75em; color: var(--s-muted); }
.logo { width: 40px; height: 40px; color: #1e1e1e; }
.body { margin-top: 18px; font-size: 1.05em; line-height: 1.6; white-space: pre-wrap; }
.body :deep(p) { margin: 0; }
.media { margin-top: 18px; width: 100%; max-height: 300px; object-fit: cover; border-radius: 16px; border: 1px solid var(--s-line); }
.foot { display: flex; gap: 24px; margin-top: 18px; font-size: 0.7em; color: var(--s-muted); }
</style>
