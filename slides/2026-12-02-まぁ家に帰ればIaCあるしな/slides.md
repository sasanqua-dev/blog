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

## 生ハム原木理論

---
layout: about
---

## 自己紹介

**さざんか / sasanqua**

- X: sasanqua-dev
- HP: note.sasanqua.dev

---

## そもそもIaCってなんだっけ

**IaC = Infrastructure as a Code**

### だからそれって何だっけ？

- インフラをコードで管理すること

---

## 具体的には？

- Terraform
    - リソースの管理が主
        - 例：AWS, Google Cloud, Proxmoxなど
        - APIを叩くこと多い
- Ansible
    - 構成の管理が主
        - どんなパッケージが入っているのかなど
        - コマンド実行することが多い

---

## おうちインフラ紹介

- ハード
    - CPU 12, RAM: 128GB, Storage: 8TB
- LXC
    - 18コンテナ
- VM
    - 24台
