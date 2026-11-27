# Next-Navi ｜ AI导航站

精选 AI 工具的导航站，基于 Next.js 15 + React 19 + Tailwind CSS 4 构建。

**在线访问：[https://next-navi.vercel.app/](https://next-navi.vercel.app/)**（Vercel 自动部署，推 main 即上线）

> **DeepGeek 精选**：本站与 [AI Daily](https://aideepgeek.github.io/ai-daily/)（每天精选全球 AI 动态）及 [ThemeHub](https://theme-hub-six.vercel.app/)（75 个带已核实预览的免费建站主题）同属 DeepGeekAI，站内顶部、侧栏与页脚均可互达。

## 功能

- **109 个工具、19 个分类**：AI 对话、AI 机器人、AI 搜索、AI 编程、AI 开发与开源、AI 绘画、AI 视频、AI 音乐、AI 设计、AI 翻译、AI 语音、AI 办公、大模型 API、Agent 工具、AI 新闻等，另有 DeepGeek 精选入口。
- **中英文切换**：右上角一键切换中文 / English，分类名与工具描述同步切换，选择保存在浏览器本地。
- **黑白背景切换**：右上角一键切换浅色 / 深色模式，首次按系统偏好，之后记住你的选择，不闪屏。
- **实时搜索**：输入即过滤，按工具名、中英文描述、分类名匹配，支持清空与结果计数。
- **工具详情页**：`/card/[id]` 展示介绍与直达链接，并推荐同类工具。
- **图片优化**：本地 logo 由 Next.js 自动转 AVIF/WebP；没有本地 logo 的工具先用官网 favicon 兜底，拿不到再显示首字母占位。
- **数据驱动**：所有分类与卡片都在 `data.json` 里，加工具只需改一个文件，侧栏自动同步。

## 本地运行

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

```bash
npm run build   # 生产构建
npm run lint    # 代码检查
```

## 加一个新工具

在 `data.json` 里对应分类的 `cards` 中加一项：

```json
{
  "id": "1401",
  "name": "新工具",
  "description": "一句话中文介绍",
  "description_en": "One-line introduction in English",
  "img": "new-tool.jpg",
  "link": "https://example.com"
}
```

- `id` 全站唯一；`img` 可选，没有时会显示首字母占位图标，把图片放进 `public/img/` 即可。
- 只收录链接可访问的工具，失效链接直接清理，不凭猜测补链接。
- 新增分类时，在 `src/app/components/Navbar.tsx` 的 `iconsByTitle` 里顺手配一个图标。

## 相关项目

| 项目 | 说明 | 链接 |
| --- | --- | --- |
| AI Daily | 每天精选全球 AI 动态、工具评测与趋势分析 | [aideepgeek.github.io/ai-daily](https://aideepgeek.github.io/ai-daily/) |
| ThemeHub | 75 个免费主题，Jekyll / Hugo / Hexo / Astro，预览链接均已核实 | [theme-hub-six.vercel.app](https://theme-hub-six.vercel.app/)（[源码](https://github.com/aideepgeek/ThemeHub)） |
| next-navi | 本站源码 | [github.com/aideepgeek/next-navi](https://github.com/aideepgeek/next-navi) |

## 技术栈

Next.js 15（App Router）· React 19 · Tailwind CSS 4（class 驱动的深色模式）· MUI / Headless UI / Heroicons

## License

MIT
