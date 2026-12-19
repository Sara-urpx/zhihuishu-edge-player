# 智慧树新形态课程连播 · Edge

适用于 Windows 版 Microsoft Edge 的本地扩展，基于 [OCS v5.8.1](https://github.com/ocsjs/ocsjs/releases/tag/5.8.1) 适配智慧树「新形态课程」学习页。

[下载 v1.5.3 完整包](https://github.com/Sara-urpx/zhihuishu-edge-player/releases/download/v1.5.3/zhihuishu-edge-player-1.5.3.zip) · [快速开始](快速开始.txt)

## 功能

- 从当前知识点向后依次打开未完成的必学视频和课件，跳过选学资源。
- 有绿色讲解时段时只播放对应片段。无时段或时段持续全零时，按整条视频播放。
- 播放器加载或时段跳转超时后自动刷新当前标签页并重试。不同窗口可以分别启动和停止。

## 安装

1. 下载并解压完整包。若已安装同类脚本或旧版扩展，先停用它们。
2. 在 Edge 地址栏打开 `edge://extensions`，开启「开发人员模式」，点击「加载解压缩的扩展」，选择含 `manifest.json` 的 `extension` 文件夹。安装后请保留这个文件夹。
3. 登录自己的智慧树账号，打开新形态课程的知识点学习页，刷新后点击左下角「运行 OCS v5.8.1」。需要停止时点击「停止 OCS」。

无需另装篡改猴。双击包内的 **先看这里.html** 可离线查看双窗口使用、升级和常见问题。

请遵守课程要求。学习进度以平台实际记录为准，验证和测验需要自行处理。

本项目为非官方适配版。上游 OCS 使用 [MIT 许可证](extension/OCS-LICENSE.txt)。
