# LSC PRO 官网（Astro 静态站）

客户选定的是设计方案**版本二 Performance Tech**（深海军蓝 + 红），设计稿、客户资料与待办只留在本机（`mockups/`、`docs/`），不进仓库。

## 开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
npm run preview  # 预览构建结果
npx astro check  # 类型检查
```

## 目录结构

```
src/
  data/
    site.ts          公司信息、联系方式、数据亮点、品牌列表  ← 客户资料改这里
    products.ts      全部产品数据（中英双语）                ← 加产品改这里
  i18n/ui.ts         界面文案（中英双语）
  layouts/Base.astro 页面骨架（含 SEO、hreflang、字体）
  components/        Header / Footer / Logo / ProductCard / Packshot
  pages/
    index.astro          根路径，按浏览器语言跳转
    [lang]/index.astro   首页
    [lang]/about.astro   关于我们
    [lang]/dealer.astro  成为经销商
    [lang]/contact.astro 联系我们
    [lang]/products/index.astro   产品目录（含前端筛选）
    [lang]/products/[slug].astro  产品详情（每款产品自动生成）
  styles/
    global.css       从设计稿移植的基础样式
    pages.css        新增页面样式 + 响应式
public/images/
  products/          TL 产品去背图（来自 mcinterworldwide.com）
  scene/             场景图（Unsplash 免费商用）+ 海报提取的产品实拍图
```

共 **75 个页面**：中英各 5 个主页面 + 各 32 个产品详情页 + 根路径跳转。

## 新增／修改产品

改 `src/data/products.ts` 里的 `PRODUCTS` 数组，加一条记录即可——产品详情页、目录页、筛选器、首页推荐、页脚都会自动更新。
产品图放 `public/images/products/`，在记录里写 `image: '文件名.png'`；没有图就写 `imagePending: true`，页面会显示统一风格的示意图（不会把「待提供」字样露给访客）。

## 部署

域名：**mcinter.acuventech.com**（DNS 已指向 VPS，走 `*.acuventech.com` 通配符证书）。
构建产物是纯静态文件，跟 `acuven_os` / `ta_os` 一样 rsync 到 VPS 的 `/srv/sites/`，由 `infra_nginx` 托管。

```bash
bash ../deploy/deploy.sh --dry-run   # 先看会改哪些文件
bash ../deploy/deploy.sh             # 构建 + 同步 + 冒烟测试
```

首次部署要先放 vhost（`deploy/mcinter.acuventech.com.conf`），步骤写在 `deploy/deploy.sh` 顶部注释里。
同步后记得把这份 vhost 也复制进 `vps_infra/nginx/conf.d/`，保持仓库副本与线上一致。
