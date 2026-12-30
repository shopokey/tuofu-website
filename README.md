# 拓富新材料官网
本地预览：安装 Node 22+，运行 `npm install`，再运行 `npm run dev`。

## 部署到 Cloudflare
1. 把本文件夹上传到 GitHub 仓库。
2. Cloudflare 控制台 → Workers & Pages → 创建 → 导入该仓库。
3. 构建命令 `npm run build`，部署命令 `npx wrangler deploy`。
4. 域名 tuofuxcl.com 接入 Cloudflare（在此注册，或把原注册商的 DNS 服务器改为 Cloudflare 提供的两条）。
5. 在项目的“域和路由”里添加 tuofuxcl.com 和 www.tuofuxcl.com。

## 修改内容
联系方式、材料、品牌在 `src/data/site.js`。
