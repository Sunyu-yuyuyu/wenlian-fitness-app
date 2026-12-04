# 项目上下文

「稳练」让第一次接触力量训练的人在健身房里选择想练的部位，找到动作，按图文步骤识别器械、调整姿势并完成试做。首页和发现共用可交互肌肉地图，支持正反面、解剖层次、局部放大、名称选择、主要目标与次要参与分组，以及器械和难度筛选。

## 从入口找到实现

| 需要了解的内容 | 先看这里 | 职责 |
| --- | --- | --- |
| 运行环境 | `package.json`、`package-lock.json`、`tsconfig.json` | 锁定 Expo 57.0.20、Expo Router 57.0.19、React 19.2.3、React Native 0.86.3、TypeScript 6.0.3。开启严格模式，`@/` 指向 `src/`。 |
| 导航与平台 | `app.json`、`src/app/_layout.tsx`、`src/app/(tabs)/_layout.tsx` | 入口为 `expo-router/entry`。根 Stack 包含四个标签及详情、教学路由。iOS、Android 与 Web 共用页面，Web 使用 Metro 静态导出，开启类型化路由。 |
| 肌肉地图 | `src/screens/home/index.tsx`、`src/screens/explore/index.tsx`、`src/screens/explore/body-map.tsx` | 首页复用 ExploreScreen。人体图使用 react-native-svg，图与名称列表选择同一区域。 |
| 内容接口 | `src/types/content.ts`、`src/data/exercise-groups/define-group.ts`、`src/data/exercises.ts` | 定义 Muscle、Exercise、Equipment 和教学步骤。按组装配课程，再汇总为统一动作目录。 |
| 解剖与器械 | `src/data/anatomy/regions.ts`、`src/data/anatomy/exercise-targets.ts`、`src/data/equipment.ts` | 定义可选区域、每个动作的目标区域、器械及其关联动作。 |
| 详情与教学 | `src/screens/exercise-detail/index.tsx`、`src/screens/exercise-learning/index.tsx`、`src/utils/content.ts` | 按 ID 读取动作、肌群及器械。详情展示组次、注意事项和出处，教学页维护当前步骤、视角与完成状态。 |
| 教学插画 | `src/data/exercise-illustrations.ts`、`src/data/exercise-illustrations-library.ts`、`assets/exercise-illustrations/` | 通过图集 ID 解析本地素材，原有动作保留双视角，扩充动作以一个视角的起始与发力图配器械识别图。 |

## 一条动作如何到达页面

1. `defineGroup` 用动作 ID 将课程、解剖目标和插画关联到同一条 Exercise。粗粒度肌群通过 `primaryMuscles` 等字段关联。地图的精细区域使用另一组 ID，由 `anatomy.primary` 和 `anatomy.secondary` 关联。器械目录按 `equipmentIds` 反查可做动作。
2. 点图或选名称会更新 `region` 路由参数。发现页筛选相关动作并按主次分组，卡片进入 `/exercise/[id]`。同一动作只有一份教学数据，可从多个区域打开。
3. 「开始学习」进入 `/exercise/[id]/learn`，可携带来源标签页、解剖区域及教学视角。详情汇总各步骤的注意事项，教学页在对应步骤呈现同一提醒。完成后可重看，或回到来源区域；无有效来源时回到动作主肌群的 `/muscle/[id]` 列表。
4. 核心教学随前端打包，无运行时业务 API 或数据库。步骤进度保存在页面组件状态中。Web 的器械、肌群、动作详情和教学路由通过 `generateStaticParams` 枚举本地 ID。

## 运行、构建与验证

在项目根目录使用 npm。新检出且源文件齐备时用 `npm ci` 安装锁文件依赖。Netlify 配置指定 Node.js 24。

| 任务 | 命令及结果 |
| --- | --- |
| 本地开发 | `npm start` 启动 Expo。用 `npm run ios`、`npm run android` 或 `npm run web` 打开对应平台。 |
| 类型检查 | `npm run typecheck` 执行 `tsc --noEmit`。 |
| 地图与内容一致性 | `npm run test:map` 运行 `scripts/check-muscle-map.cjs`，校验区域轮廓、动作目标、器械反查和插画内容唯一性。 |
| 浏览器回归 | 在静态导出预览运行时，以预览地址为参数执行 `node scripts/check-map-entry.cjs`、`node scripts/check-equipment-entry.cjs`、`node scripts/check-reviewed-lessons.cjs`。这些检查需要本机可解析 Playwright，并装有相应浏览器。 |
| Web 生产构建 | `npm run build:web` 静态导出至 `dist/` 并生成 `404.html`。预览与生产发布按 [README](../README.md) 手动执行。 |

## 当前边界与专题资料

- 当前工作区接入 101 项器械及用品、160 个动作教程和 43 个精细地图区域。审核编号与原有路由 ID 的对应关系、逐台支持的动作与图片见[正式录入报告](research/APP_IMPORT_REPORT.md)。
- 从首页可进 `/equipment`，按训练部位、器械类型筛选，或按名称、别名、动作及 EQ 编号搜索。器械详情按动作的 `equipmentIds` 反查，动作详情和地图使用同一条 Exercise。`equipmentOptions` 的内层表示可替代选项，外层表示须配合使用的器材。配重附件另有反查关联。教学的 `station` 参数支持回到来源器械，以及查看短直杆下压和固定哑铃高脚杯深蹲的专属示范。
- 两份已确认 Markdown 卡片保留在 `docs/research/`。项目维护者用 `python3 scripts/reviewed-catalog/import.py` 从审核卡、器械关联表、精细肌肉对照和器械卡用法重建 `src/data/reviewed/` 中的静态数据。修改来源后重新运行，再做上表中的检查。App 离线读取打包内容。训练计划仍通过 `src/utils/training-plan.ts` 在本机以动作 ID 保存。
- 历史专题文档记录早期版本的教学与地图。真机和现场试用的验证范围见[最新交接](SESSION_HANDOFF.md)。
