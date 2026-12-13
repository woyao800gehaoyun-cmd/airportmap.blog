# airportmap.blog 部署与搜索引擎接入指南

## 1. Cloudflare Pages 构建配置

在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 中选择本项目 GitHub 仓库，填写以下构建参数：

- **Production branch:** `main`
- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
- **Environment variables:**
  - `NODE_VERSION` = `20`
  - `PUBLIC_BING_VERIFICATION` = *(可选，填写 Bing Webmaster Tools 提供的验证码)*
  - `PUBLIC_GOOGLE_VERIFICATION` = *(可选，填写 Google Search Console 提供的验证码)*

绑定自定义域名：在 Pages 项目的 **Custom domains** 中添加 `airportmap.blog`（以及按需配置 `www.airportmap.blog` 301 重定向至主域）。

## 2. Bing Webmaster Tools 与 IndexNow 接入

1. 在 Bing Webmaster Tools 添加 `https://airportmap.blog/`，获取 HTML Meta 验证值并配置到 Cloudflare Pages 环境变量 `PUBLIC_BING_VERIFICATION`（或将 `BingSiteAuth.xml` 放入 `public/`）。
2. 提交站点地图：`https://airportmap.blog/sitemap-index.xml`。
3. 启用 IndexNow：
   - 生成 32 位十六进制密钥，例如 `a1b2c3...`。
   - 创建 `public/<KEY>.txt`，文件内容仅包含该密钥字符串。
   - 重新构建并部署上线后，执行：
     ```bash
     INDEXNOW_KEY=<KEY> npm run seo:indexnow
     ```

## 3. Google Search Console 接入

1. 在 Google Search Console 添加资源 `https://airportmap.blog/`，通过 DNS TXT 或 `PUBLIC_GOOGLE_VERIFICATION` 完成所有权验证。
2. 提交站点地图：`https://airportmap.blog/sitemap-index.xml`。
