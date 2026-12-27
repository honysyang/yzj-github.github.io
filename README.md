# yzj-github.github.io

个人主页 · 风格规范与页面模板（纯静态，无外部依赖）。

## 文件结构

```
.
├── index.html          # 首页模板（内容为占位符）
├── styleguide.html     # 设计规范：配色 / 字体 / 组件 / 原则
├── assets/
│   ├── style.css       # 设计系统 + 页面样式
│   ├── main.js         # 主题切换、滚动显现、导航高亮、复制等交互
│   └── favicon.svg     # 站点图标
└── README.md
```

## 本地预览

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/
# 设计规范：http://localhost:8000/styleguide.html
```

## 设计方向

- 关键词：冷静 / 精准 / 克制 / 技术感
- 深墨底色 + 细网格 + 薄荷绿（`--accent`）与天蓝（`--accent-2`）信号色
- 等宽字体做标签与元信息，系统无衬线做正文
- 支持深浅色主题（右上角切换，记忆到 localStorage）
- 所有颜色、圆角、间距、动效变量集中在 `assets/style.css` 顶部的 `:root` / `[data-theme="light"]`

## 后续填充内容

- `index.html`：替换占位文案（名字、定位、介绍、项目、笔记、联系方式）
- 项目卡片：复制 `<a class="project-card"> ... </a>` 即可新增；`project-card--featured` 占两列
- 链接：GitHub、邮箱、仓库地址等占位 `#` / `https://github.com/` / `your@email.com`
- 站点图标：替换 `assets/favicon.svg`

## 部署

仓库 Settings → Pages → Source 选择 `main` 分支根目录。

当前仓库名为 `yzj-github.github.io`，默认地址为：
`https://honysyang.github.io/yzj-github.github.io/`

如需根域名 `https://honysyang.github.io/`，请将仓库重命名为 `honysyang.github.io`（旧地址会自动跳转）。
