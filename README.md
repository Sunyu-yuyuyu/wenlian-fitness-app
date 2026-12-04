# 稳练 App

「稳练」是面向完全没有健身经验的新手的力量训练 App。首页和发现页提供可交互的人体肌肉地图，覆盖 43 个区域和 160 个分步图文教程。[查看器械、肌肉分类与动作清单](docs/research/APP_IMPORT_REPORT.md)。

## 公网访问与更新

手机和电脑可直接打开[稳练正式网站](https://wenlian-strength-107ce.netlify.app/)。该站点使用 Netlify 静态托管。教程、插画与前端一起发布，运行时无需业务 API、数据库或环境密钥。

本项目采用手动发布。在项目根目录运行 `npm run typecheck` 和 `npm run build:web`，生产文件位于 `dist/`。Expo 为动作和教学步骤分别生成 HTML，因此可以直接分享内部页面，刷新后仍能进入同一动作。

已登录 Netlify 的维护者可在新的检出目录先运行 `npx netlify-cli link --name wenlian-strength-107ce`。用 `npx netlify-cli deploy --dir dist --no-build` 上传预览，检查首页、动作插画和教学步骤后，用 `npx netlify-cli deploy --prod --dir dist --no-build` 发布同一目录。项目源码、开发服务器及本机凭据均无需上传。

## 运行项目

1. 在终端进入项目目录。
2. 使用 Node.js 24，在项目根目录执行 `npm ci` 安装锁定的依赖。
3. 执行 `npm start`。
4. 手机安装 Expo Go 后扫描终端中的二维码。

也可使用以下命令：

- `npm run ios`：在 iOS 模拟器中打开。
- `npm run android`：在 Android 模拟器中打开。
- `npm run web`：在浏览器中打开。
- `npm run typecheck`：检查 TypeScript 类型。

## 当前目录

```text
src/
├── app/          Expo Router 页面和导航
├── components/   多个页面共用的基础组件
├── screens/      页面的具体内容
├── data/         本地肌群、动作和器械数据
├── theme/        颜色、字号、间距和圆角
├── types/        核心数据类型
└── utils/        通用数据查找函数
```

## 当前范围

- 不需要登录或问卷。
- 数据全部保存在项目内。
- 点选人体或按名称选肌肉，按主要目标和次要参与查看动作，也可按器械和难度筛选。动作详情和对应步骤都展示专属注意事项。
- 48 个原有动作可切换两个视角，其他动作提供单视角分步教程，查看器械或用品、起始姿势和发力姿势。插画由动作的 `demoMedia.assetId` 关联。动作出处在详情页的「深入了解」内。
- 首页「我面前有一台不会用的机器」进入 101 项器械与用品目录。可按名称或动作搜索，叠加部位与类型筛选，再进入肌肉地图或动作教程。训练标签展示自己加入的动作，计划保存在当前设备。
