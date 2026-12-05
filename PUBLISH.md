# 发布清单 / Publishing checklist

市场没有上传接口：`dshmarket` 的 README 明确写着 **“This repo is the market app, not the catalog”**，
收录要往 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
提一个 PR，内容是 `data/plugins/sheny5954-wq__dsh-theme-bikini-bottom.yml` 这一个文件。
这份包已经把该条目、PR 清单和打包产物都准备好了，只差「公开仓库 + 你的 GitHub 账号」这两件我无法代办的事。

## 0. 已有的产物

| 文件 | 用途 |
|---|---|
| `dist/dsh-theme-bikini-bottom-1.0.0.tgz` | 标准 npm 包，可直接分发/安装 |
| `dist/dsh-theme-bikini-bottom-1.0.0.zip` | 整个仓库内容的压缩包 |
| `market/TEMPLATE--dsh-theme-bikini-bottom.yml` | 市场收录条目，替换 `sheny5954-wq` 后提交 |
| `market/README.md` | 收录规则与步骤 |

## 1. 建公开仓库

在 GitHub 新建 **public** 仓库 `sheny5954-wq/dsh-theme-bikini-bottom`（不要勾选初始化 README），
然后在本目录执行：

```sh
git init
git add .
git commit -m "Bikini Bottom Buddies 1.0.0"
git branch -M main
git remote add origin https://github.com/sheny5954-wq/dsh-theme-bikini-bottom.git
git push -u origin main
```

给仓库加 topic **`dsh-plugin`**（仓库页右侧 About → Topics）。

> 市场 CI 有一条「仓库至少创建满 1 天」的闸门；今天提的 PR 可能先挂起，CI 会自动重跑，约 16 小时后自然放行，不用重复提交。

## 2. 提交收录 PR

1. Fork [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。
2. 把 `market/TEMPLATE--dsh-theme-bikini-bottom.yml` 复制为
   `data/plugins/sheny5954-wq__dsh-theme-bikini-bottom.yml`，把两处 `sheny5954-wq` 换成你的 GitHub 用户名。
3. 提 PR，正文用市场 `pr-body.md` 的清单：

```md
- [x] I added **one file** at `data/plugins/sheny5954-wq__dsh-theme-bikini-bottom.yml` — that single file is the whole submission.
- [x] My repo's `package.json` declares **`dsh.bundle`** (`dsh.bundle.patch: ./cordis.patch.yml`, plus `dsh.client` for the browser half).
- [ ] My repo is at least **1 day old** — created <日期>。
- [x] `category: theme`。
- [x] Description states what the plugin does, no superlatives.
- [x] My repo has the `dsh-plugin` topic.
```

## 3. 收录之后

市场会在一天内自动抓到条目，用户即可在市场/Discover 里看到「比奇堡的小伙伴」，
安装命令为：

```sh
dsh plugin --profile desktop add github:sheny5954-wq/dsh-theme-bikini-bottom
```

## 4. 许可证

已按 MIT 声明：仓库根目录 `LICENSE`，`package.json` 里 `"license": "MIT"`。
版权行写的是 `The Bikini Bottom Buddies Authors`；想署自己的名字，改 `LICENSE` 第一行即可。