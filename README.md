# yzj-github.github.io

「30岁之约」—— 一片丹心（曾用名：奋进的小杨）的个人博客。写给自己，也写给时间。

## 页面结构

```
.
├── index.html              # 博客首页：刊头 + 卷首语头条 + 最新文章 + 侧栏 + 30岁之约横幅
├── articles.html           # 全部文章（支持 ?cat=pact|vuln|agent|harness|eng 筛选）
├── posts/                  # 文章详情页
│   ├── 30s-pact.html       # 卷首语 · 三十岁之前，先和自己定一个约
│   ├── dag-to-planner-worker.html  # 阅读笔记 · 从 DAG 到 Planner-Worker
│   ├── openclaw-zero-click.html
│   ├── skill-security-scanner.html
│   ├── dsh2shell.html
│   ├── secpt-harness.html
│   └── artex.html
├── stack.html              # 技术栈：AI Agent 安全 4 大方向 + 项目佐证
├── work.html               # 代表成果：精选 5 个核心项目
├── about.html              # 关于我
├── styleguide.html         # 设计规范（纸刊设计系统）
├── notes.html              # 旧笔记页，自动跳转到 articles.html
├── assets/
│   ├── style.css           # 设计系统 + 全站样式
│   ├── main.js             # 主题切换、菜单、文章筛选、阅读进度、目录高亮、复制
│   └── favicon.svg         # 朱砂印章图标
└── README.md
```

## 本地预览

```bash
python3 -m http.server 8000
# 首页：http://localhost:8000/
# 设计规范：http://localhost:8000/styleguide.html
```

## 设计方向

- **纸刊博客风**：暖纸底色 `#f4efe4`、墨色文字 `#1c1a16`、朱砂红 `#b23a2b`、宋体标题与正文、等宽标签
- **首页**：刊头「30岁之约」+ 卷首语头条 + 最新文章列表 + 作者/专栏/标签侧栏 + 横幅
- **文章页**：居中宋体阅读版式、左侧目录、顶部阅读进度条、标签与上下篇导航
- **主题**：默认纸色（light），右上角可切换夜读（dark），偏好存 localStorage
- **零外部依赖**：系统字体、内联 SVG，GitHub Pages 直接部署

## 新增文章

1. 复制 `posts/` 下任一文章页，修改标题、正文（`.prose`）与目录（`.toc` 对应 `h2[id]`）
2. 在 `index.html`「最新文章」与 `articles.html` 列表中加入条目；`data-cat` 对应筛选值：`pact` / `vuln` / `agent` / `harness` / `eng`
3. 更新侧栏与页脚的专栏计数

## 部署

仓库 Settings → Pages → Source 选择 `main` 分支根目录。

当前仓库名为 `yzj-github.github.io`，访问地址：
`https://honysyang.github.io/yzj-github.github.io/`

如需根域名 `https://honysyang.github.io/`，请将仓库重命名为 `honysyang.github.io`（旧地址会自动跳转）。
