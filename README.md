# 理工恐怖故事 · HLG

一款以中国高中为背景的校园恐怖探索游戏。这里保留两个可以独立游玩的 Windows x64 版本。

## 化学实验室 0.6.1 · 请把手拿开

[**下载 Windows 试玩包**](https://github.com/green-heart-group/sj-HLG/archive/f891cc492453b4176b890f244e257c80d2117863.zip)　·　[**下载源码工程**](https://github.com/green-heart-group/sj-HLG/archive/c391e2d21ab0b2e94b469a2d65052f0d2685b66f.zip)　·　[查看源码与构建方法](nightlab/README.md)

这是第一人称单场景试玩。门前只能挑一件物品，进门后每轮只有两点行动。你要在主任追上你之前救下同学，还得决定是马上撤离，还是多留一轮调查他的身份。

完整解压后双击 `HLG.exe`，请把 `art` 文件夹和 `HLG.texts.json` 留在程序旁边。需要 Microsoft Edge WebView2 Runtime 和 WebGL 2。含尖叫、闪光和近距离抓捕，按 `Esc` 可调整音量和动效。

[游玩与改文案说明](releases/nightlab-v0.6.1/Windows-x64/怎么玩.txt)　·　[版本说明与文件校验](releases/nightlab-v0.6.1/README.md)

## 全校探索 0.2.0

[下载全校探索版 Windows 试玩包](https://github.com/green-heart-group/sj-HLG/raw/refs/heads/master/releases/v0.2.0/HLG_Demo_0.2.0_Windows_x64.zip)，解压后双击 `HLG.exe`。无需安装 Rust，也不需要浏览器或联网。压缩包内有游玩说明、攻略、策划案对照和验证记录。

- [版本说明与下载校验](releases/v0.2.0/README.md)
- [游玩说明与攻略](native/docs/PLAYER_GUIDE.md)
- [原生版状态与已知缺口](docs/native/index.md)
- [原生版源码与构建方法](native/README.md)
- [完整文档索引](docs/index.md)

0.2.0 支持开局车卡与成长，使用属性、行动牌、支援手牌和骰子完成移动、探索与战斗。表世界保留 68 个原稿节点；里世界有 16 区、1101 个空间节点，会在探索中反复重组。

这是可玩的阶段版本。完整路线验证覆盖「循环」结局；原稿全部支线、成就触发链和其他结局的完整流程仍有缺口，详见上面的状态说明。

此前的 [HTML 演示](demo/demo-v2.html) 和 [原策划文档](docs/design/index.md) 继续保留，其进度单独记录。
