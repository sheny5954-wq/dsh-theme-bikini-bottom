# 比奇堡的小伙伴 / Bikini Bottom Buddies

A fan theme for the DeepSeek Harness Web GUI. It recolors the interface with a
Bikini Bottom palette, raises translucent bubbles through the window, sends a
little school of fish after the pointer, and puts a SpongeBob companion under
the message composer.

一个给 DeepSeek Harness Web 界面用的海绵宝宝同人主题：比奇堡配色、上升的气泡、
跟着鼠标游的小鱼群，以及输入框下方会说话的海绵宝宝。

## What it does / 功能

- **Palette / 配色** — 76 `--dsw-*` token overrides for both light and dark
  schemes (Bikini Bottom daylight and deep-sea night).
- **Bubbles / 气泡** — translucent bubbles rise continuously; clicking anywhere
  blooms a small ring of bubbles at the pointer.
- **Fish / 小鱼** — three little Bikini Bottom fish trail the pointer at
  different speeds, with fluttering tail fins.
- **Companion / 海绵宝宝** — under the message composer in an open session:
  pupils follow the mouse, clicking him makes him speak a line (Chinese and
  English dictionaries), his speech balloon floats above the composer.
- **Toggle / 开关** — the “Bubbles” pill beside the companion stops the moving
  artwork; on the blank home screen the same pill sits at the bottom centre.
  The choice is remembered in the browser.
- **Accessibility / 无障碍** — `prefers-reduced-motion` hides the moving
  artwork, and every control has an accessible name and pressed state.

The palette is applied through `ctx.theme.overrideTokens`, so the plugin never
touches the host stylesheet and unloads cleanly.

## Install / 安装

From a local checkout:

1. Open **Plugins** in the DSH Web sidebar.
2. **Add plugin** → choose this folder.
3. Refresh the page.

Or, once the repository is published:

```sh
dsh plugin --profile <profile> add github:sheny5954-wq/dsh-theme-bikini-bottom
```

After installing, refresh the page once so the client half loads. Disable the
bundle in **Plugins** to restore the original interface.

## Requirements / 依赖

- DeepSeek Harness Web GUI (client half is `dsh.client`, `platform: web`).
- No runtime dependencies; React comes from the host module table.

## Notes / 说明

- The companion and its toggle only appear under the composer of an open
  session; the blank home screen shows the bottom-centre pill instead.
- The moving artwork is disabled when the OS asks for reduced motion.
- 与 Nickelodeon / 派拉蒙无关，这是非商业同人作品；海绵宝宝角色版权归其权利人所有。
  This is a non-commercial fan work, not affiliated with Nickelodeon or
  Paramount; SpongeBob characters belong to their rights holders.

## License / 许可证

MIT for the code and artwork in this repository; the characters are not ours.
代码与本仓库美术使用 MIT 许可；角色版权不属于本项目。