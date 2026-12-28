# 理工恐怖故事 · 请把手拿开

**化学实验室 0.6.1** 是一个独立的第一人称场景。你从走廊选一件物品，进实验室救下同学，再想办法带他离开。每轮只有两点行动。把行动点花完，主任靠近时就可能来不及躲。

[直接下载 Windows x64 试玩包](https://github.com/green-heart-group/sj-HLG/archive/f891cc492453b4176b890f244e257c80d2117863.zip) · [游玩说明](tools/怎么玩.txt) · [第三方声明](THIRD-PARTY-NOTICES.txt)

## 我只想改物品和人物的文字

打开游戏后按 `F2`。用 `Ctrl+S` 保存到本机，或者点「打包分享」，把包含当前草稿的游戏 ZIP 发给别人。分享包不含你的进度、设置和本机备份。

源文件 [HLG.texts.json](HLG.texts.json) 记录随包的 108 条文字。编辑时保留各条目的键，改右侧的文字。把文件放在 `HLG.exe` 旁边，重启游戏即可读取。同一条文字优先用本机保存的修改，其次用随包文件，最后用程序内置的文字。因此，在自己的机器上验证随包文字前，先导出个人修改，再用编辑台核对覆盖项。

## 从源码生成 Windows 试玩包

在 Windows x64 上安装 Rust 的 MSVC 工具链、Visual Studio C++ 桌面构建工具和 Windows SDK。运行游戏和原生窗口测试还需要 Microsoft Edge WebView2 Runtime，以及支持 WebGL 2 的图形环境。第一次构建时 Cargo 会下载锁定的依赖。

打开包含本文件和 `Cargo.toml` 的目录，在 PowerShell 中运行以下命令。

```powershell
.\tools\build.ps1 -Verify
```

成功后，`dist\` 下会出现一个可玩的文件夹和一个同名 ZIP。把整个 ZIP 交给玩家。程序启动时会核对 `art\` 里的 22 张图片，遗漏或改动图片会提示重新解压。按需选用下列构建方式。

| 想得到的结果 | 在工程根目录运行 |
| --- | --- |
| 与公开版相同的目录结构，跳过测试 | `.\tools\build.ps1` |
| 将图片嵌入程序，保留随包文字、游玩说明和第三方声明 | `.\tools\build.ps1 -Standalone -Verify` |
| 只检查规则和读写，不打开游戏窗口 | `cargo test --locked --release --target x86_64-pc-windows-msvc` |
| 直接用 Cargo 编译内嵌图片的程序 | `cargo build --locked --release --target x86_64-pc-windows-msvc` |

直接编译的程序位于 `target\x86_64-pc-windows-msvc\release\HLG.exe`。如需读取随包文字，把根目录的 `HLG.texts.json` 复制到程序旁。打包脚本会自动完成这一步。构建产物、测试截图和临时存档都不进入源码包。

## 改哪一处

| 想修改的内容 | 从这里开始 |
| --- | --- |
| 车卡、出牌、属性判定、救人时限和结局 | [src/game.rs](src/game.rs) |
| 门前行动与主任的追踪、反应 | [src/corridor.rs](src/corridor.rs)、[src/pursuit.rs](src/pursuit.rs) |
| 原生窗口、回合状态和进度存档 | [src/main.rs](src/main.rs)、[src/engine.rs](src/engine.rs) |
| 手牌界面、操作提示与文字编辑台 | [ui/main.js](ui/main.js)、[ui/app.css](ui/app.css)、[ui/archive.js](ui/archive.js) |
| 实验室、光照贴图、桌面物品与检视 | [ui/lab.js](ui/lab.js)、[ui/props.js](ui/props.js)、[ui/inspect.js](ui/inspect.js) |
| 尖叫、脚步、回合切换音效 | [src/sound.rs](src/sound.rs)、[voice/](voice/) |
| 随包文字、个人覆盖与分享 ZIP | [src/textstore.rs](src/textstore.rs)、[src/portable.rs](src/portable.rs)、[src/art.rs](src/art.rs) |
| 规则回归样例和路线 | [src/game_checks.rs](src/game_checks.rs)、[tools/routes06.json](tools/routes06.json) |

### 修改界面后重新打包

普通构建直接使用 `assets/` 中已有的前端文件，不需要 Node、Python 或 Blender。[content/authored.json](content/authored.json) 保存编入程序的九条作者修订。改过它或 `ui/` 中的文件后，需要重新生成 `assets/app.js` 和 `assets/app.css`。如需让玩家看到同一份修改，请同步更新 `HLG.texts.json`。

```powershell
npm ci
npm run build
.\tools\build.ps1 -Verify
```

工程附带 Three.js 0.174.0 的运行模块和许可证。开发依赖由 `package-lock.json` 锁定。需要检查前端交互时，安装 Microsoft Edge，再依次运行以下命令。测试程序使用临时数据目录，通过标准输入输出把前端接到 Rust 规则引擎。

```powershell
cargo build --locked --release --features qa --target x86_64-pc-windows-msvc
npm run check:ui
```

若自定义了 Cargo 输出目录，用环境变量 `HLG_QA_EXE` 指定测试程序的完整路径。自定义浏览器可用 `HLG_TEST_BROWSER` 指定。对外发包时重新运行打包脚本，它会构建正式版。

### 重新生成模型、光照和音效

已有资源可以直接运行。以下操作会覆盖相应资源，建议在单独的工作副本中执行。实验室用 Blender 4.3.2 的 Python 脚本建模。模型与两套光照贴图共用同一套 UV，几何结构变化时要一起重做。

```powershell
blender -b --factory-startup --python-exit-code 1 -P tools/laboratory.py -- geo cpu
blender -b --factory-startup --python-exit-code 1 -P tools/laboratory.py -- bake cpu
blender -b --factory-startup --python-exit-code 1 -P tools/laboratory.py -- bake dark cpu
```

三条命令依次写入 `assets/lab.dat`、`assets/irradiance.png` 和 `assets/blackout.png`。两次光照烘焙耗时较长。重新处理声音需要 Python 和 NumPy，重画图标需要 Pillow。

```powershell
python tools/voice.py
python tools/steps.py
python tools/crest.py
```

原始音效输入在 `extras/audio/`。叫声和湿脚步分别生成到 `voice/`，图标生成到 `tools/hlg.ico`。运行打包脚本后生效。

## 怎样判断工程正常

`-Verify` 先运行 Rust 测试，再用独立的临时存档启动真正的 Windows 程序。窗口测试会检查进门、救人、物品检视、抓捕画面、第五轮撤离、文字读写和分享包的内容。随后它会解压刚生成的分享包，再次启动游戏，重新改写一条描述并核对其余 107 条。测试结果写入 `bake/`。内嵌图片版有 36 项 Rust 测试，外置图片版多一项，检查程序按清单读取的每张图片。

此目录只包含化学实验室。旧版全校探索工程和其他演示可从[仓库首页](https://github.com/green-heart-group/sj-HLG)进入。
