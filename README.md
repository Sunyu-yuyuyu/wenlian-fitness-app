# 稳练 App

「稳练」是面向完全没有健身经验的新手的力量训练 App。当前项目仅完成 Stage 0：可运行的项目骨架、四个底部导航和核心数据类型。

## 运行项目

1. 在终端进入项目目录。
2. 执行 `npm start`。
3. 手机安装 Expo Go 后扫描终端中的二维码。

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
- 训练引导、搜索、收藏和记录尚未开发。
- Stage 1 将实现「人体图 → 胸部 → 动作列表 → 坐姿器械推胸详情」。
