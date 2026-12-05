# 上架状态 / Publishing status

仓库已发布：<https://github.com/sheny5954-wq/dsh-theme-bikini-bottom>
（public，默认分支 `main`，topics 含 `dsh-plugin`）。

市场收录 PR 已提交：
<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/21220>

该 PR 只包含一个文件 `data/plugins/sheny5954-wq__dsh-theme-bikini-bottom.yml`。
CI 里有一条「仓库创建满 1 天」的闸门：仓库创建于 2026-12-05，所以 PR 的检查会先挂起
（`mergeable_state: unstable`），CI 会自动重跑，约 16 小时后自然放行，**不需要重复提交**。
之后由市场维护者合并，目录与服务端索引通常在一天内更新。

合并后用户即可在 DSH 市场里看到「比奇堡的小伙伴」，安装命令：

```sh
dsh plugin --profile desktop add github:sheny5954-wq/dsh-theme-bikini-bottom
```

## 许可证

MIT（`LICENSE` + `package.json` 的 `"license": "MIT"`）。
版权行写的是 `The Bikini Bottom Buddies Authors`；想署自己的名字，改 `LICENSE` 第一行即可。

## 本地分发

`dist/` 下保留 npm 包（`.tgz`）与整仓压缩包（`.zip`），不进入仓库提交（见 `.gitignore`）。