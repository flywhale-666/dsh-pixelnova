# PixelNova · 像素星爆

在 DeepSeek Harness 的输入框里直接编辑图片。贴一张截图，圈出要讨论的位置，再把标好的图发出去。

## 安装与使用

在 DeepSeek Harness 的「插件 → 添加插件」中选择包含 package.json 的本地目录。无需编译，也无需额外 API 密钥。已在 Windows 桌面版 DSH 0.3.0-rc.1 上确认附件插槽注册。请先停用其他接管同一草稿附件栏的插件，包括旧版对话图片编辑器。

1. 将图片拖入或粘贴到输入框，单击缩略图打开预览。100% 表示适应窗口，滚轮缩放，拖动平移。
2. 点击「编辑」，框选裁剪，或使用画笔、矩形、椭圆、箭头、文字工具。白色旁的棋盘格用于框选马赛克。右键擦除标注，Ctrl+Z 撤销标注。点击 « 折叠工具栏。
3. 选择「保存并替换」，或复制、下载结果。替换会将新 PNG 放在草稿末尾，多图时请检查引用顺序。达到附件上限时，可先下载结果再手动替换。

## 数据与限制

编辑在客户端 Canvas 中完成。附件沿用 DSH 的上传流程，保存时会先添加新图再移除旧附件。插件没有独立的上传服务；不会改写磁盘原图或已发送消息。马赛克是视觉效果，不适合作为敏感信息的可靠脱敏手段。动图编辑后导出静态 PNG。编辑限制为最长边 16384 像素、总计 4000 万像素。剪贴板功能取决于客户端权限。

## English

PixelNova is a draft image editor for DeepSeek Harness. Add the repository folder in Plugins → Add plugin. No build or API key is needed. Disable competing composer attachment plugins first.

Click a draft thumbnail, choose Edit, then crop, annotate or pixelate. The zoom indicator uses fit-to-window as 100%. Save and replace appends the edited PNG to the end of the draft. Check image order before sending. Processing uses Canvas and DSH's existing attachment flow, not a separate image service. Original files and sent messages stay unchanged. Pixelation is not secure redaction.
