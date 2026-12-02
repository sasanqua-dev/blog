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

## Terraform のコード

ウェブサーバ1台を作るだけの、最小の `main.tf`

```hcl {all|1-4|5-7|all}
resource "aws_instance" "web" {
  ami           = "ami-0abcdef1234567890"
  instance_type = "t3.micro"

  tags = {
    Name = "web-01"
  }
}
```

<v-click>

<div class="note">

`resource` = 作りたいリソースの宣言。書いただけでは何も起きない。

</div>

</v-click>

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

## Ansible のコード

`playbook.yml`：web グループのサーバに nginx を入れて起動する

```yaml {all|1-3|4-9|10-15|all}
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

<v-click>

<div class="note">

上から順に実行される。`state: present` / `started` は「あるべき状態」を書いている。

</div>

</v-click>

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
</style>

---

## 実際に見てみよう
