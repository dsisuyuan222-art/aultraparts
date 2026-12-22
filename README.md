# AULTRA B2B 站点 · 上线包

这是可直接部署到 GitHub Pages / Netlify / Vercel / 任意静态托管的完整站点，已剔除所有备份、缓存、构建中间文件。

## 结构

```
index.html            入口（由 AULTRA-B2B站-Apple版.html 改名，GitHub Pages 必须以 index.html 为入口）
.nojekyll             阻止 GitHub 的 Jekyll 处理，避免以下划线开头的路径被忽略
assets/css/site.css
assets/js/site.js     全部交互与 6 语言词典
productos/            10 条线 / 3,859 个静态产品页（由 CRM 导出生成）
assets/js/catalog-data.js   10 个系统 / 3,859 条 CRM 目录数据 / 适配索引
assets/images/        Logo、头像、三张 banner（banner 在 images/banner）
assets/products/      1,806 张产品图（jpg，按 SKU 命名）
```

## 本地预览

```bash
cd dist
python3 -m http.server 8799
# 打开 http://127.0.0.1:8799/
```

不要直接双击 index.html 用 file:// 打开，浏览器对本地文件的限制会导致部分资源加载异常。

## 路由与参数

- 路由用 hash：`#/catalogo`、`#/producto/ALT-002947`、`#/vehiculo`、`#/lista`、`#/mayoristas`、`#/nosotros`、`#/contacto`、`#/ayuda`
- 语言：`?lang=es|en|zh|fr|ar|ru`，可叠加在任意路由前，如 `?lang=ru#/catalogo`
- Banner 指定屏（验收用）：`?hs=0|1|2`

## GitHub Pages 部署

```bash
cd dist
git init
git add -A
git commit -m "AULTRA B2B site"
git branch -M main
git remote add origin https://github.com/<你的账号>/<仓库名>.git
git push -u origin main
```

然后在仓库 Settings → Pages：

- Source: Deploy from a branch
- Branch: `main`，目录 `/ (root)`
- 保存后等 1–2 分钟，访问 `https://<你的账号>.github.io/<仓库名>/`

## 自定义域名

1. 仓库根目录加一个 `CNAME` 文件，内容为域名，例如 `aultra-parts.com`。
2. DNS 加一条 `CNAME` 记录指向 `<你的账号>.github.io`（或用 4 条 A 记录指向 GitHub Pages IP）。
3. Settings → Pages → Custom domain 填入域名并勾选 Enforce HTTPS。
