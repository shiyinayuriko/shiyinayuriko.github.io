# AGENTS.md

## Overview

GitHub Pages 静态站点，展示信息目录卡片列表。

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS
- Data: `public/data/groups.json` loaded via fetch
- No tests, no ESLint (yet)

## Development

```bash
nvm use                # Switch to project Node version (20)
npm install            # Install dependencies
npm run dev            # Start dev server with hot reload
npm run build          # Build for production
npm run preview        # Preview production build locally
npm run format         # Format code with Prettier
```

## Key Files

- `public/data/groups.json` — Group data (edit to add/remove groups)
  - `url: null` = no join link (hides button)
  - `url: ""` = empty link (also hides button, different semantics from null)
- `src/api/groups.ts` — Data fetching layer (change URL here when migrating to API)
- `src/components/GroupCard.tsx` — Card component for each group

## Deployment

- Pushes to `master` auto-deploy via GitHub Actions → GitHub Pages
- Custom domain configured in `public/CNAME`
- Build output is in `dist/` (git-ignored)

## Known Issues

- `gid: "601929892"` duplicated (两条不同记录) — one has wrong gid
- `url: ""` and `url: null` have different semantics but same UI behavior

## Architecture Decisions

- **数据层使用 fetch 而非 import** — `groups.json` 通过 `fetch()` 加载，而非直接 `import`。目的是与未来的后端 API 保持相同调用方式，迁移时只需改 `src/api/groups.ts` 内部 URL，消费侧代码不变。
- **数据迁移路径** — 静态 JSON → 后端 API → 数据库 + 动态管理。每一步只改 `api/groups.ts`。
- **Tailwind CSS 而非 Bootstrap** — 不存在"换框架"问题，重新设计 UI 时只改 class 名。
- **Prettier 先于 ESLint** — Prettier 是代码格式规范（项目本身的一部分），ESLint 是外部工具，后续单独引入。

## Future Plans

- UI 重新设计
- 数据字段扩展（分类等）
- 引入 ESLint
- 修正 gid 601929892 重复问题（确认正确群号）
- 统一 url 的 `null` 和 `""` 语义

