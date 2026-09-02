# 李汝楷 · 个人主页

零依赖原生 HTML/CSS/JS，双击 `index.html` 即可本地浏览（空间设计页 PDF 模式需 http 环境）。

## 目录结构

```
index.html / about.html / experience.html / coding.html / spatial.html
assets/css/    base · layout · components · pages
assets/js/     content(唯一内容源) · i18n · progress · ui · main
assets/img/    站点图片（avatar-about.jpg 4:5、avatar-exp.jpg 1:1 待你放入）
assets/portfolio/  放作品集 PDF 的位置
```

## 替换内容

- **所有占位文案**：全局搜索 `TODO:`，集中在 `assets/js/content.js`。
- **头像**：分别用两张——`avatar-about.jpg`（4:5，给「个人简介」）和 `avatar-exp.jpg`（1:1，给「实习经历」），都放进 `assets/img/`。
- **首页扇形卡片**：在 `content.js` 的 `feedCards` 里给每项填 `img` 路径即可换成真实作品图。

## 更换作品集 PDF（空间设计页）

1. 把新 PDF 命名为 `portfolio.pdf`，放进 `assets/portfolio/`
2. 打开 `assets/js/content.js`，把 `PF.portfolio.mode` 从 `"placeholder"` 改为 `"pdf"`
3. 重新部署即可 —— 页数、尺寸、宽高比全部自动读取，不用改任何布局代码

注意：PDF 模式必须通过 http(s) 访问（`file://` 下浏览器会拦截 pdf.js）。其余页面不受限。

## 隐藏操作

- **重置浏览进度**：footer 版权年份连点 5 次，或控制台执行 `PF.progress.reset()`
- **切换语言**：右上角 `中 / EN`，选择会被记住
