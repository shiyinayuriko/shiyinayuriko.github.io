# 沸点传送门

信息目录卡片展示站点，支持一键跳转和复制功能。

## 开发

```bash
nvm use            # 切换到项目指定的 Node 版本
npm install        # 安装依赖
npm run dev        # 启动开发服务器（热更新）
npm run build      # 构建生产版本
npm run preview    # 本地预览构建产物
npm run format     # 格式化代码
```

## 数据管理

群数据位于 `public/data/groups.json`，编辑该文件以增删条目。

字段说明：
- `name` — 名称
- `gid` — 编号
- `desc` — 描述（支持 `\n` 换行）
- `url` — 跳转链接（`null` 表示暂无链接）

## 部署

推送 `master` 分支后，GitHub Actions 自动构建并部署到 GitHub Pages。

自定义域名配置在 `public/CNAME` 文件中。

## License

MIT
