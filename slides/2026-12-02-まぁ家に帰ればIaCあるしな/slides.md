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
  <div class="cloud-label">AWS <span class="done-badge">apply 完了</span></div>
  <div class="rbox vpc" :class="{ on: $clicks >= 1, active: $clicks === 1 }">
    <div class="rname">VPC <code>main</code><span class="cidr">10.0.0.0/16</span></div>
    <div class="rbox subnet" :class="{ on: $clicks >= 2, active: $clicks === 2 }">
      <div class="rname">Subnet <code>public</code><span class="cidr">10.0.1.0/24</span></div>
      <div class="rbox ec2" :class="{ on: $clicks >= 3, active: $clicks === 3 }">
        <div class="rname">EC2 <code>web-01</code></div>
        <div class="spec">t3.micro</div>
      </div>
    </div>
  </div>
</div>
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
  <div class="cloud-label">おうちサーバ <span class="done-badge">playbook 完了</span></div>
  <div class="hosts">
    <div v-for="h in [{ n: 'web-01', g: 'web' }, { n: 'web-02', g: 'web' }, { n: 'db-01', g: 'db' }]" :key="h.n" class="srv" :class="{ target: h.g === 'web' && $clicks >= 1, active: h.g === 'web' && $clicks === 1, dim: h.g !== 'web' && $clicks >= 1 }">
      <div class="srv-head">{{ h.n }} <span class="grp">{{ h.g }}</span></div>
      <template v-if="h.g === 'web'">
        <div class="chip" :class="{ on: $clicks >= 2, active: $clicks === 2 }">root で実行</div>
        <div class="chip" :class="{ on: $clicks >= 3, active: $clicks === 3 }">nginx インストール済み</div>
        <div class="chip run" :class="{ on: $clicks >= 4, active: $clicks === 4 }">nginx 起動中</div>
      </template>
    </div>
  </div>
</div>
</div>

---

## Ansible はどうデプロイされる？

<!-- クリック番号は明示している（図とターミナルで同じ番号の要素が同時に出る） -->
<div class="ansible gh">
  <div class="node github" v-click="1">
    <div class="label">GitHub</div>
    <div class="sub">playbook を push</div>
  </div>
  <div class="link" v-click="2">
    <div class="ssh">ジョブ</div>
    <div class="line"></div>
    <div class="link-sub">Runner が<br>取りに行く</div>
  </div>
  <div class="homenet">
    <div class="homenet-label">おうちネットワーク <span class="homenet-sub">SSH は外に公開しない</span></div>
    <div class="homenet-body">
      <!-- v-click と :class を同じ要素に付けると表示制御が崩れるので、ここは $clicks だけで出し分ける -->
      <div class="node runner fade" :class="{ off: !($clicks >= 3), busy: [4, 5, 6, 7, 8, 9].includes($clicks) }">
        <div class="label">GitHub Runner</div>
        <div class="sub">self-hosted</div>
      </div>
      <div class="link fade" :class="{ off: !($clicks >= 5), running: [6, 7, 8, 9].includes($clicks) }">
        <div class="ssh">SSH</div>
        <div class="line"></div>
      </div>
      <div class="node host fade" :class="{ off: !($clicks >= 5), ok: $clicks >= 10 }">
        <div class="label">web-01</div>
        <div class="tasks">
          <div class="task" v-click="7">nginx インストール済み</div>
          <div class="task run" v-click="9">nginx 起動中</div>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="term">
  <div class="term-bar"><span></span><span></span><span></span> GitHub Actions のログ</div>
  <div class="term-line" v-click="4"><span class="t-prompt">$</span> ansible-playbook -i inventory playbook.yml</div>
  <div class="term-line" v-click="4"><span class="t-head">PLAY [web] ****************************************</span></div>
  <div class="term-line" v-click="6"><span class="t-head">TASK [nginx をインストール] ***********************</span></div>
  <div class="term-line" v-click="7"><span class="t-changed">changed: [web-01]</span></div>
  <div class="term-line" v-click="8"><span class="t-head">TASK [nginx を起動] *******************************</span></div>
  <div class="term-line" v-click="9"><span class="t-changed">changed: [web-01]</span></div>
  <div class="term-line" v-click="10"><span class="t-head">PLAY RECAP</span> web-01 : <span class="t-ok">ok=2</span> <span class="t-changed">changed=2</span> failed=0</div>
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

---

## 実際に見てみよう

---
clicks: 4
---

## misorairo-infra の中身

<!-- 以降のスライドは frontmatter の clicks で段階数を決め、$clicks だけで出し分ける -->
<div class="repo">
  <div class="repo-root">📁 misorairo-infra/</div>
  <div class="repo-row fade" :class="{ off: !($clicks >= 1), hl: $clicks === 1 }">
    <span class="repo-path">├─ docs/adr/</span>
    <span class="repo-count">18 本</span>
    <span class="repo-desc">設計判断（ADR）。変更はまず ADR を PR で出す</span>
  </div>
  <div class="repo-row fade" :class="{ off: !($clicks >= 2), hl: $clicks === 2 }">
    <span class="repo-path">├─ terraform/</span>
    <span class="repo-count">9 スタック</span>
    <span class="repo-desc">Proxmox の VM / LXC、SDN ネットワーク、Cloudflare</span>
  </div>
  <div class="repo-row fade" :class="{ off: !($clicks >= 3), hl: $clicks === 3 }">
    <span class="repo-path">├─ ansible/</span>
    <span class="repo-count">12 ロール</span>
    <span class="repo-desc">VM の中身（Authentik、Vault、Garage、Runner など）</span>
  </div>
  <div class="repo-row fade" :class="{ off: !($clicks >= 4), hl: $clicks === 4 }">
    <span class="repo-path">└─ .github/workflows/</span>
    <span class="repo-count">5 本</span>
    <span class="repo-desc">PR で plan / lint、main へのマージで自動 apply</span>
  </div>
</div>

---
clicks: 5
---

## 何を構成しているのか

<div class="arch">
  <div class="arch-cf fade" :class="{ off: !($clicks >= 4), hl: $clicks === 4 }">
    <span>🌐 インターネット</span>
    <span class="arch-arrow">→</span>
    <span class="arch-cf-box">☁️ Cloudflare <small>Tunnel / Access</small></span>
    <span class="arch-arrow">→</span>
    <span>🚇 cloudflared だけが入口</span>
    <span class="tag tf">Terraform</span>
  </div>
  <div class="arch-net fade" :class="{ off: !($clicks >= 2), hl: $clicks === 2 }">
    <div class="arch-label">🔀 SDN ネットワーク（VXLAN / EVPN）<span class="tag tf">Terraform</span></div>
    <div class="svc-grid fade" :class="{ off: !($clicks >= 3), hl: $clicks === 3, ans: $clicks >= 5 }">
      <div class="svc"><div class="svc-h">CI</div><div>🏃 Runner ×9</div></div>
      <div class="svc"><div class="svc-h">認証・秘密</div><div>🔐 Authentik</div><div>🐘 PostgreSQL</div><div>🗝️ Vault</div></div>
      <div class="svc"><div class="svc-h">ストレージ</div><div>🪣 Garage ×3</div><div>🖥️ Garage Web UI</div></div>
      <div class="svc"><div class="svc-h">アプリ</div><div>🔑 Vaultwarden</div><div>🧪 EVE-NG</div></div>
      <div class="svc"><div class="svc-h">公開</div><div>🚇 cloudflared ×2</div></div>
    </div>
  </div>
  <div class="arch-pve fade" :class="{ off: !($clicks >= 1), hl: $clicks === 1 }">
    <div class="arch-label">🧱 Proxmox クラスタ（HA）<span class="tag tf">Terraform</span></div>
    <div class="pve-nodes">
      <div class="pve-node">altair</div>
      <div class="pve-node">deneb</div>
      <div class="pve-node">vega</div>
      <div class="pve-nas">🗄️ Synology NFS（共有ストレージ）</div>
    </div>
  </div>
  <div class="arch-cap fade" :class="{ off: !($clicks >= 5) }">箱（VM / LXC・ネットワーク）は Terraform、中身は Ansible</div>
</div>

---
clicks: 6
---

## 変更はどう反映される？

<div class="cd">
  <div class="cd-step fade" :class="{ off: !($clicks >= 1), hl: $clicks === 1 }">
    <div class="icon">✍️</div>
    <div class="label">PR を出す</div>
    <div class="sub">設計は ADR に書く</div>
  </div>
  <div class="cd-arrow fade" :class="{ off: !($clicks >= 2) }">→</div>
  <div class="cd-step fade" :class="{ off: !($clicks >= 2), hl: $clicks === 2 }">
    <div class="icon">🔍</div>
    <div class="label">plan / check</div>
    <div class="sub">Runner が差分を PR にコメント</div>
  </div>
  <div class="cd-arrow fade" :class="{ off: !($clicks >= 3) }">→</div>
  <div class="cd-step fade" :class="{ off: !($clicks >= 3), hl: $clicks === 3 }">
    <div class="icon">✅</div>
    <div class="label">マージ</div>
    <div class="sub">main へ</div>
  </div>
  <div class="cd-arrow fade" :class="{ off: !($clicks >= 4) }">→</div>
  <div class="cd-step fade" :class="{ off: !($clicks >= 4), hl: $clicks === 4 }">
    <div class="icon">🚀</div>
    <div class="label">terraform apply</div>
    <div class="sub">network → auth → … を順に<br>state は Cloudflare R2</div>
  </div>
  <div class="cd-arrow fade" :class="{ off: !($clicks >= 5) }">→</div>
  <div class="cd-step fade" :class="{ off: !($clicks >= 5), hl: $clicks === 5 }">
    <div class="icon">⚙️</div>
    <div class="label">Ansible</div>
    <div class="sub">VM の中身を反映</div>
  </div>
</div>

<div class="answer fade" :class="{ off: !($clicks >= 6) }">

手元の端末に頼らず、PR のマージだけで適用まで

</div>
