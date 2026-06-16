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
