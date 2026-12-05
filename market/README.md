# Market submission / 市场投稿

The DSH plugin market (`dshmarket`, served at `https://awesome-dsh-plugin.com`)
indexes public GitHub repositories. There is no upload API: a listing is one
YAML file added to the market's own repository by pull request.

市场没有上传接口，收录方式是在市场仓库里新增一个 YAML 条目并提交 PR。

## What the market requires

- The plugin lives in a **public GitHub repository**.
- That repository's `package.json` declares `dsh.bundle` (this package does:
  `dsh.bundle.patch: ./cordis.patch.yml`, plus `dsh.client` for the browser half).
- The repository carries the **`dsh-plugin`** topic.
- The repository is **at least 1 day old** (the catalog CI re-checks this gate).
- The submission is **one file** at `data/plugins/<owner>__<repo>.yml` in
  [`awesome-dsh-plugin/awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin).

The catalog then lists the plugin with the install command

```
dsh plugin --profile <profile> add github:<owner>/dsh-theme-bikini-bottom
```

## Steps

1. Create the repository `https://github.com/<owner>/dsh-theme-bikini-bottom`
   with the contents of this package and the `dsh-plugin` topic.
2. Copy `market/TEMPLATE--dsh-theme-bikini-bottom.yml` to
   `data/plugins/<owner>__dsh-theme-bikini-bottom.yml` in a fork of
   `awesome-dsh-plugin/awesome-dsh-plugin`, replacing every `<owner>`.
3. Open the pull request with the checklist from the market's `pr-body.md`:
   - [ ] I added **one file** at `data/plugins/<owner>__dsh-theme-bikini-bottom.yml`
     — that single file is the whole submission.
   - [ ] My repo's `package.json` declares **`dsh.bundle`** (and `dsh.client`
     for the browser half).
   - [ ] My repo is at least **1 day old** (created on the date the repo was
     published, so this gate may need one day).
   - [ ] `category: theme`.
   - [ ] The description states what the plugin does, no superlatives.
   - [ ] My repo has the `dsh-plugin` topic.

## Until the listing is live

Users can still install the package directly:

- from this folder with **Plugins → Add plugin**, or
- after publishing, with `dsh plugin --profile <profile> add github:<owner>/dsh-theme-bikini-bottom`.