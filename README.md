# 2026世界杯智能比分预测中心：部署说明

本项目是一个单页网站，已包含：

- `index.html`：网站主页面
- `api/football.js`：Vercel Serverless API 代理
- `vercel.json`：Vercel 路由配置
- `netlify/functions/football.js`：Netlify Functions API 代理
- `netlify.toml`：Netlify 路由配置

## 推荐方式：Vercel

1. 解压部署包。
2. 将整个文件夹上传到 GitHub 仓库，确保 `index.html` 位于仓库根目录。
3. 登录 Vercel，选择 `Add New Project`，导入该 GitHub 仓库。
4. Framework Preset 选择 `Other` 或保持默认。
5. Build Command 留空；Output Directory 留空或填 `.`。
6. 在项目 Settings → Environment Variables 中添加：
   - Name: `APIFOOTBALL_KEY`
   - Value: 你的 API-FOOTBALL / API-Sports key
   - Environments: Production / Preview / Development 可全选
7. Redeploy 后，Vercel 会生成类似 `https://your-project.vercel.app` 的公网网址。
8. 打开网站，选择“Vercel 后端代理（推荐）”，勾选“启用实时数据修正”。

## 备用方式：Netlify

1. 解压部署包。
2. 将整个文件夹上传到 GitHub 仓库，确保 `index.html` 和 `netlify.toml` 位于仓库根目录。
3. 登录 Netlify，选择 `Add new site` → `Import an existing project`。
4. 连接 GitHub 仓库。
5. Build command 留空；Publish directory 填 `.`。
6. 在 Site configuration → Environment variables 中添加：
   - `APIFOOTBALL_KEY=你的 API-FOOTBALL / API-Sports key`
7. Deploy 后，Netlify 会生成类似 `https://your-site.netlify.app` 的公网网址。
8. 打开网站，选择“Vercel 后端代理（推荐）”这一项也可以正常工作，因为 Netlify 已将 `/api/football` 转发到 Netlify Function。

## 静态托管方式

也可以只上传 `index.html` 到 GitHub Pages 或普通服务器，此时基础预测和国家名称模糊匹配可用；但实时球员状态和首发阵容需要后端代理，不建议在纯静态模式下暴露 API key。

## 测试接口

部署后可访问：

`/api/football?endpoint=/status`

如果环境变量正确，会返回 API 使用状态；如果提示 `Missing APIFOOTBALL_KEY environment variable`，说明环境变量没有配置成功或需要重新部署。
