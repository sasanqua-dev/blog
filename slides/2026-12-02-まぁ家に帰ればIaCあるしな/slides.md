---
theme: ../themes/sasanqua
title: まぁ家に帰ればIaCあるしな
description: 自宅IaCについて語るスライド
event: Findy 学生エンジニア忘年会
author: さざんか / sasanqua
icon: https://pub.misorairo.net/ssqa/icon_real_circle.png
pubDate: 2026-12-02
qr: https://note.sasanqua.dev
x: sasanqua-dev
homepage: note.sasanqua.dev
layout: cover
---

# まぁ家に帰ればIaCあるしな

## 〜 生ハム原木理論 〜

---

<ProfileCard />

---

## そもそもIaCってなんだっけ

<div class="term">

**IaC** = Infrastructure as a Code

</div>

<v-click>

**だからそれって何だっけ？**

</v-click>

<v-click>

<div class="answer">

インフラをコードで管理すること

</div>

</v-click>

---

## 具体的には？

<v-click>

- Terraform
    - リソースの管理が主
        - 例：AWS, Google Cloud, Proxmoxなど
        - APIを叩くこと多い

</v-click>

<v-click>

- Ansible
    - 構成の管理が主
        - どんなパッケージが入っているのかなど
        - コマンド実行することが多い

</v-click>

---

## おうちインフラ紹介

- ハード
    - CPU 12, RAM: 128GB, Storage: 8TB
- LXC
    - 18コンテナ
- VM
    - 24台

---

## IaCがあると何で嬉しいのか

<v-click>

- コードベースで全て管理できる
    - 不要なリソースを残さない
    - CI / CDで管理できる

</v-click>

<v-click>

- コンテキストとして使える
    - エラー原因特定のコンテキストに含められる
    - 脆弱性の診断などにも使える

</v-click>

---

## 生ハム原木理論って何？

<img src="./assets/tweet_namahamugenboku.png" class="h-120 rounded-2xl shadow" />

---

## Terraform：コードとリソースの対応

<div class="pair">
<div class="pair-code">

```hcl {all|1-3|5-8|10-14|all}
resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "public" {
  vpc_id     = aws_vpc.main.id
  cidr_block = "10.0.1.0/24"
}

resource "aws_instance" "web" {
  subnet_id     = aws_subnet.public.id
  instance_type = "t3.micro"
  tags = { Name = "web-01" }
}
```

</div>
<div class="pair-res" :class="{ done: $clicks >= 4 }">
  <div class="cloud-label">☁️ AWS <span class="done-badge">apply 完了 ✅</span></div>
  <div class="rbox vpc" :class="{ on: $clicks >= 1, active: $clicks === 1 }">
    <div class="rname">VPC <code>main</code><span class="cidr">10.0.0.0/16</span></div>
    <div class="rbox subnet" :class="{ on: $clicks >= 2, active: $clicks === 2 }">
      <div class="rname">Subnet <code>public</code><span class="cidr">10.0.1.0/24</span></div>
      <div class="rbox ec2" :class="{ on: $clicks >= 3, active: $clicks === 3 }">
        <div class="rname">🖥️ EC2 <code>web-01</code></div>
        <div class="spec">t3.micro</div>
      </div>
    </div>
  </div>
</div>
</div>

---

## Terraform はどうデプロイされる？

<div class="flow">
  <div class="box" v-click>
    <div class="icon">📄</div>
    <div class="label">main.tf</div>
    <div class="sub">あるべき姿を書く</div>
  </div>
  <div class="arrow" v-click>→</div>
  <div class="box" v-click>
    <div class="icon">🔍</div>
    <div class="label">terraform plan</div>
    <div class="sub">差分を計算</div>
  </div>
  <div class="arrow" v-click>→</div>
  <div class="box" v-click>
    <div class="icon">🚀</div>
    <div class="label">terraform apply</div>
    <div class="sub">API を叩く</div>
  </div>
  <div class="arrow" v-click>→</div>
  <div class="box accent" v-click>
    <div class="icon">☁️</div>
    <div class="label">AWS</div>
    <div class="sub">EC2 web-01 が生える</div>
  </div>
</div>

<div class="note" v-click>

`terraform.tfstate` に「今どのリソースが存在するか」を記録し、次回の差分計算に使う。

</div>

---

## Ansible：コードとサーバの対応

<div class="pair">
<div class="pair-code">

```yaml {all|1|2|4-7|8-11|all}
- hosts: web
  become: true
  tasks:
    - name: nginx をインストール
      apt:
        name: nginx
        state: present
    - name: nginx を起動
      service:
        name: nginx
        state: started
```

</div>
<div class="pair-res" :class="{ done: $clicks >= 5 }">
  <div class="cloud-label">🏠 おうちサーバ <span class="done-badge">playbook 完了 ✅</span></div>
  <div class="hosts">
    <div v-for="h in [{ n: 'web-01', g: 'web' }, { n: 'web-02', g: 'web' }, { n: 'db-01', g: 'db' }]" :key="h.n" class="srv" :class="{ target: h.g === 'web' && $clicks >= 1, active: h.g === 'web' && $clicks === 1, dim: h.g !== 'web' && $clicks >= 1 }">
      <div class="srv-head">🖥️ {{ h.n }} <span class="grp">{{ h.g }}</span></div>
      <template v-if="h.g === 'web'">
        <div class="chip" :class="{ on: $clicks >= 2, active: $clicks === 2 }">🔑 root で実行</div>
        <div class="chip" :class="{ on: $clicks >= 3, active: $clicks === 3 }">📦 nginx インストール済み</div>
        <div class="chip run" :class="{ on: $clicks >= 4, active: $clicks === 4 }">● nginx 起動中</div>
      </template>
    </div>
  </div>
</div>
</div>

---

## Ansible はどうデプロイされる？

<div class="ansible">
  <div class="node control" v-click>
    <div class="icon">💻</div>
    <div class="label">Control Node</div>
    <div class="sub">手元の PC</div>
  </div>

  <div class="link" v-click>
    <div class="ssh">SSH</div>
    <div class="line"></div>
  </div>

  <div class="node host" v-click>
    <div class="icon">🖥️</div>
    <div class="label">web-01</div>
    <div class="tasks">
      <div class="task" v-click>apt: nginx をインストール ✅</div>
      <div class="task" v-click>service: nginx を起動 ✅</div>
    </div>
  </div>
</div>

<div class="note" v-click>

ターゲットサーバに Ansible 本体は不要。SSH さえつながればよい。

</div>

---

## Terraform → Ansible の流れ

<div class="pipeline">
  <div class="step" v-click>
    <div class="num">1</div>
    <div class="txt"><strong>Terraform</strong>：EC2 を作る</div>
  </div>
  <div class="step" v-click>
    <div class="num">2</div>
    <div class="txt">作られた IP アドレスが <code>output</code> に出る</div>
  </div>
  <div class="step" v-click>
    <div class="num">3</div>
    <div class="txt"><strong>Ansible</strong>：その IP に SSH して nginx を入れる</div>
  </div>
  <div class="step" v-click>
    <div class="num">4</div>
    <div class="txt">「箱」も「中身」もコードで再現できる</div>
  </div>
</div>

<style>
.slidev-layout .note {
	margin-top: 22px;
	padding: 12px 18px;
	font-size: 0.8em;
	color: var(--s-muted);
	border-left: 6px solid var(--s-line);
}
.slidev-layout .flow,
.slidev-layout .ansible {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 14px;
	margin-top: 30px;
}
.slidev-layout .box,
.slidev-layout .node {
	flex: 1;
	min-width: 0;
	text-align: center;
	padding: 22px 14px;
	background: #fff;
	border: 3px solid var(--s-sky);
	border-radius: 20px;
	font-size: 0.8em;
}
.slidev-layout .box.accent { background: #e6f1f8; border-color: var(--s-accent); }
.slidev-layout .icon { font-size: 2em; line-height: 1.2; }
.slidev-layout .label { font-weight: 700; color: var(--s-accent-dark); }
.slidev-layout .sub { color: var(--s-muted); font-size: 0.9em; }
.slidev-layout .arrow { font-size: 1.8em; color: var(--s-accent); font-weight: 700; }
.slidev-layout .link {
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 140px;
	font-size: 0.75em;
	color: var(--s-accent-dark);
	font-weight: 700;
}
.slidev-layout .link .line {
	width: 100%;
	height: 4px;
	background: var(--s-accent);
	border-radius: 2px;
	margin-top: 6px;
}
.slidev-layout .tasks { margin-top: 12px; text-align: left; font-size: 0.9em; }
.slidev-layout .task {
	margin: 6px 0;
	padding: 6px 10px;
	background: #f0f8fc;
	border-radius: 10px;
}
.slidev-layout .pipeline {
	display: flex;
	flex-direction: column;
	gap: 16px;
	margin-top: 10px;
}
.slidev-layout .step {
	display: flex;
	align-items: center;
	gap: 18px;
	padding: 14px 22px;
	background: #fff;
	border: 2px solid var(--s-line);
	border-radius: 16px;
	font-size: 0.9em;
}
.slidev-layout .num {
	flex: 0 0 auto;
	width: 1.8em;
	height: 1.8em;
	line-height: 1.8em;
	text-align: center;
	border-radius: 50%;
	background: var(--s-accent);
	color: #fff;
	font-weight: 700;
}

/* ── 左にコード・右にリソース（コードのハイライトと連動） ── */
.slidev-layout .pair {
	display: grid;
	grid-template-columns: 1.15fr 1fr;
	gap: 28px;
	align-items: start;
}
.slidev-layout .pair-code pre { font-size: 0.55em; }
.slidev-layout .pair-res {
	position: relative;
	padding: 14px 18px 18px;
	min-height: 380px;
	background: #fff;
	border: 2px dashed var(--s-line);
	border-radius: 18px;
	font-size: 0.6em;
	transition: border-color 0.4s, box-shadow 0.4s;
}
.slidev-layout .pair-res.done {
	border: 2px solid #3fb27f;
	box-shadow: 0 0 0 6px rgba(63, 178, 127, 0.15);
}
.slidev-layout .cloud-label {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 10px;
	font-weight: 700;
	color: var(--s-muted);
}
.slidev-layout .done-badge {
	opacity: 0;
	color: #2e8f63;
	transition: opacity 0.4s;
}
.slidev-layout .pair-res.done .done-badge { opacity: 1; }

/* 出現前は透明＋少し下に。on で出現、active で今のハイライト行に対応する部分を強調 */
.slidev-layout .rbox,
.slidev-layout .chip {
	opacity: 0;
	transform: translateY(10px) scale(0.97);
	transition: opacity 0.45s, transform 0.45s, box-shadow 0.3s, border-color 0.3s;
}
.slidev-layout .rbox.on,
.slidev-layout .chip.on { opacity: 1; transform: none; }
.slidev-layout .rbox.active,
.slidev-layout .chip.active,
.slidev-layout .srv.active {
	border-color: var(--s-accent);
	box-shadow: 0 0 0 5px rgba(42, 155, 216, 0.3);
}
.slidev-layout .rbox {
	padding: 10px 14px 14px;
	border: 2px solid var(--s-sky);
	border-radius: 14px;
}
.slidev-layout .rbox.vpc { background: #f3f9fd; }
.slidev-layout .rbox.subnet { margin-top: 10px; background: #e6f1f8; }
.slidev-layout .rbox.ec2 { margin-top: 10px; background: #fff; text-align: center; }
.slidev-layout .rname { font-weight: 700; color: var(--s-accent-dark); }
.slidev-layout .rname code { font-size: 0.9em; }
.slidev-layout .cidr { margin-left: 0.6em; font-weight: 400; color: var(--s-muted); font-size: 0.9em; }
.slidev-layout .spec { color: var(--s-muted); }

.slidev-layout .hosts { display: flex; flex-direction: column; gap: 10px; }
.slidev-layout .srv {
	padding: 8px 12px;
	border: 2px solid var(--s-line);
	border-radius: 12px;
	background: #fafcfe;
	transition: opacity 0.4s, border-color 0.3s, box-shadow 0.3s, background 0.3s;
}
.slidev-layout .srv.target { border-color: var(--s-sky); background: #fff; }
.slidev-layout .srv.dim { opacity: 0.35; }
.slidev-layout .srv-head { font-weight: 700; }
.slidev-layout .grp {
	margin-left: 0.4em;
	padding: 0 0.5em;
	border-radius: 0.5em;
	background: #e6f1f8;
	color: var(--s-accent-dark);
	font-size: 0.85em;
	font-weight: 600;
}
.slidev-layout .srv .chip {
	display: inline-block;
	margin: 6px 6px 0 0;
	padding: 2px 10px;
	border: 2px solid var(--s-line);
	border-radius: 999px;
	background: #f0f8fc;
	font-size: 0.9em;
}
.slidev-layout .chip.run { color: #2e8f63; }
</style>

---

## 実際に見てみよう
