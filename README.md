# yzj-github.github.io

一片丹心（曾用名：奋进的小杨）的个人站 —— **技术名片**：技术栈、代表成果、研究笔记三线并重。纯静态，无外部依赖。

## 页面结构

```
.
├── index.html          # 首页：Hero 名片 + 技术栈 / 成果 / 笔记 三线预览 + 关于摘要 + 联系
├── stack.html          # 技术栈：5 大方向，分类 + 项目佐证
├── work.html           # 代表成果：精选 8 个项目
├── notes.html          # 研究笔记：专题文档 + secnote 项目索引
├── about.html          # 关于我
├── styleguide.html     # 设计规范：配色 / 字体 / 组件 / 原则
├── assets/
│   ├── style.css       # 设计系统 + 全站样式
│   ├── main.js         # 主题切换、滚动显现、移动端菜单、复制等交互
│   └── favicon.svg     # 站点图标
└── README.md
```

## 本地预览

```bash
python3 -m http.server 8000
# 首页：http://localhost:8000/
# 设计规范：http://localhost:8000/styleguide.html
```

## 站点定位

- **定位**：AI 安全研究员的「技术名片 + 成果索引」，面向同行、合作方与招聘方
- **页面结构**：多页面（首页 / 技术栈 / 成果 / 笔记 / 关于）
- **内容重心**：技术栈、代表成果、研究笔记三线均衡
- **技术栈呈现**：按方向分类，每一项标注对应项目佐证
- **视觉**：深墨底色 + 细网格 + 薄荷绿 / 天蓝信号色，等宽字体标签，支持深浅主题与减弱动效

## 内容维护

- 名称：一片丹心（曾用名：奋进的小杨），GitHub `@honysyang`
- 技术栈条目：`stack.html` 中 `.stack-item`，佐证链接可指向 `work.html#<项目>` 或 GitHub
- 项目卡片：`work.html` 中 `<a class="project-card">`，`project-card--featured` 占两列，锚点 `id` 供技术栈页引用
- 笔记：`notes.html` 中专题文档卡片；后续站内长文可新建 `notes/` 目录
- 设计变量：`assets/style.css` 顶部的 `:root` 与 `[data-theme="light"]`

## 部署

仓库 Settings → Pages → Source 选择 `main` 分支根目录。

当前仓库名为 `yzj-github.github.io`，访问地址：
`https://honysyang.github.io/yzj-github.github.io/`

如需根域名 `https://honysyang.github.io/`，请将仓库重命名为 `honysyang.github.io`（旧地址会自动跳转）。
