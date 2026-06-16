# AGENTS.md

## Overview

GitHub Pages 静态站点，展示信息目录卡片列表。

## Stack

- Single `index.html` with inline JS data and rendering logic
- Bootstrap 4, jQuery 3.3.1, Popper.js, Clipboard.js (all vendored in `css/` and `js/`)
- No build tools, no package manager dependencies, no tests, no linting

## Development

- Open `index.html` directly in a browser to preview
- Group data is a hardcoded JS array inside `index.html` (~line 64–166)
- To add/remove a group: edit the `gropuData` array in `index.html`
- Set `"url": "TODO"` to hide the "一键加群" button for a group

## Deployment

- Pushes to `master` auto-deploy via GitHub Pages
- Custom domain configured in `CNAME` file
