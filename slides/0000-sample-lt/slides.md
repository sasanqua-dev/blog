---
theme: ../themes/sasanqua
title: サンプルLT
description: スライド公開の動作確認用サンプルです。
event: サンプルLT大会
author: さざんか / sasanqua
icon: https://pub.misorairo.net/ssqa/icon_real_circle.png
pubDate: 2026-12-02
qr: https://note.sasanqua.dev
x: sasanqua-dev
homepage: note.sasanqua.dev
layout: cover
---

# サンプルLT

## 副題はh2で書けます

---

<ProfileCard />

---

## Slidevで書くスライド

<v-clicks>

- Markdownだけで書ける
- `---` でページ区切り
- クリックで1行ずつ表示できる

</v-clicks>

---
clicks: 1
---

## 動きをつける

<div v-motion :initial="{ x: -80, opacity: 0 }" :enter="{ x: 0, opacity: 1 }">
フォロワー数
</div>

<div v-if="$clicks >= 1" class="text-6xl font-bold mt-8">
<CountUp :to="2080" /> <span class="text-3xl">達成!!</span>
</div>

<Confetti v-if="$clicks >= 1" />

<!-- クリックでカウントアップと紙吹雪 -->

---

## コードも載せられる

```ts {1|2|all}
const hello = (name: string) => `Hello, ${name}`;
hello('sasanqua');
```

---

## ツイートを埋め込む

<TweetCard name="さざんか" handle="sasanqua-dev" date="2026-12-02" :likes="12" :reposts="3" url="https://x.com/sasanqua-dev">

スライドにツイートのカードを置けます。
本文は普通のMarkdownで書けます。

</TweetCard>

---

![](https://pub.misorairo.net/ssqa/icon_real_circle.png)
