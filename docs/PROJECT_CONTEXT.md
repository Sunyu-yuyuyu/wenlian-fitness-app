# 项目上下文

「稳练」让第一次接触力量训练的人在健身房里选择想练的部位，找到动作，按图文步骤识别器械、调整姿势并完成试做。首页展示训练总览。探索提供可交互肌肉地图，支持正反面、解剖层次、局部放大、名称选择、主要目标与次要参与分组，以及器械和难度筛选。

## 从入口找到实现

| 需要了解的内容 | 先看这里 | 职责 |
| --- | --- | --- |
| 运行环境 | `package.json`、`package-lock.json`、`tsconfig.json` | 锁定 Expo 57.0.20、Expo Router 57.0.19、React 19.2.3、React Native 0.86.3、TypeScript 6.0.3。开启严格模式，`@/` 指向 `src/`。 |
| 导航与平台 | `app.json`、`src/app/_layout.tsx`、`src/app/(tabs)/_layout.tsx` | 入口为 `expo-router/entry`。根 Stack 包含四个标签及详情、教学路由。iOS、Android 与 Web 共用页面，Web 使用 Metro 静态导出，开启类型化路由。 |
| 界面主题 | `src/theme/colors.ts`、`src/theme/dashboard.ts`、`src/components/glass.tsx`、`src/components/screen.tsx` | 四个标签页以 tabs 参数预留悬浮底栏空间。Web 与 iOS 的导航和计划面板使用 expo-blur，Android 用深色底与高光。 |
| 图片预览 | `src/components/studio-preview.tsx`、`src/components/exercise-thumb.tsx`、`src/components/exercise-figure.tsx` | 部分白底图在预览时淡化背景，导入图卡、放大视图、器械识别及姿势对照沿用原图。首页和计划共用 mint-dumbbell.jpg，社区使用 mint-rope.jpg。 |
| 首页 | `src/screens/home/index.tsx`、`use-dashboard.ts`、`dashboard.ts`、`analysis-cards.tsx`、`src/theme/dashboard.ts` | 默认按打卡日期统计本周或本月训练，另展示当前计划明细和计划肌群分布。可选的 readHistory 仍能接入含实际组次的记录。 |
| 社区 | `src/app/(tabs)/community.tsx`、`src/screens/community/`、`src/theme/community.ts` | 共鸣广场和我的笔记共用编辑器及卡片。复用首页的 `src/components/dashboard.tsx` 与 `src/theme/dashboard.ts`。 |
| 我的 | `src/screens/me/`、`src/theme/me.ts`、`src/utils/profile.ts`、`src/utils/training-plan.ts` | `/me` 展示资料、目标和入口。`/profile` 编辑个人资料，`section=goal`、`section=settings` 分别编辑目标和偏好。`/favorites` 管理收藏。 |
| 训练计划 | `src/app/workout.tsx`、`src/screens/workout/index.tsx` | 首页、我的及动作详情沿用根 Stack 的 `/workout`。探索、详情及计划共用 `src/components/plan-editor.tsx` 设置组数和重量。 |
| 肌肉地图 | `src/screens/explore/index.tsx`、`src/screens/explore/body-map.tsx` | 旧首页有效 region 参数转到探索并保留选区。人体图使用 react-native-svg，图与名称列表选择同一区域。 |
| 内容接口 | `src/types/content.ts`、`src/data/exercise-groups/define-group.ts`、`src/data/exercises.ts` | 定义 Muscle、Exercise、Equipment 和教学步骤。按组装配课程，再汇总为统一动作目录。 |
| 解剖与器械 | `src/data/anatomy/regions.ts`、`src/data/anatomy/exercise-targets.ts`、`src/data/equipment.ts` | 定义可选区域、每个动作的目标区域、器械及其关联动作。 |
| 详情与教学 | `src/screens/exercise-detail/index.tsx`、`src/screens/exercise-learning/index.tsx`、`src/utils/content.ts` | 按 ID 读取动作、肌群及器械。详情和教学共用 `src/components/exercise-page.tsx` 页头、按钮和 `src/theme/exercise.ts` 样式，教学页维护当前步骤、视角与完成状态。 |
| 教学插画 | `src/data/exercise-illustrations.ts`、`src/data/exercise-illustrations-library.ts`、`assets/exercise-illustrations/` | 通过图集 ID 解析本地素材，原有动作保留双视角，扩充动作以一个视角的起始与发力图配器械识别图。 |

## 首次学习与动作分级

首页右上角「⋯」保留搜索、器械、按部位练和首次学习入口。首次学习从 `src/data/learning-guidance.ts` 读取三个动作 ID，详情与教学共享前置提示。组装动作时统一计算显示难度，不修改导入卡原始评级。新手筛选、基础动作和内容复核见[首次训练内容复核](LEARNING_REVIEW.md)。

## 一条动作如何到达页面

1. `defineGroup` 用动作 ID 将课程、解剖目标和插画关联到同一条 Exercise。粗粒度肌群通过 `primaryMuscles` 等字段关联。地图的精细区域使用另一组 ID，由 `anatomy.primary` 和 `anatomy.secondary` 关联。器械目录按 `equipmentIds` 反查可做动作。
2. 点图或选名称会更新 `region` 路由参数。探索页筛选相关动作并按主次分组，卡片进入 `/exercise/[id]`。同一动作只有一份教学数据，可从多个区域打开。
3. 「开始学习」进入 `/exercise/[id]/learn`，可携带来源标签页、解剖区域及教学视角。详情的 `target-diagram.tsx` 复用探索的路径，按训练侧重或首个主要区域选择局部视角，完整目标见展开项。详情汇总各步骤的注意事项，教学页在对应步骤呈现同一提醒。两页均可点图放大。完成后可重看，或回到来源区域；从首次学习或直接搜索进入时返回首页或搜索。无有效来源时回到动作主肌群的 `/muscle/[id]` 列表。
4. `src/utils/use-query-ready.ts` 让静态首屏与首次客户端渲染一致，随后应用查询参数指定的肌肉区域、器械、视角或笔记标签。
5. 核心教学随前端打包，无运行时业务 API 或数据库。步骤进度保存在页面组件状态中。Web 的器械、肌群、动作详情和教学路由通过 `generateStaticParams` 枚举本地 ID。

## 运行、构建与验证

在项目根目录使用 npm。新检出且源文件齐备时用 `npm ci` 安装锁文件依赖。Netlify 配置指定 Node.js 24。

| 任务 | 命令及结果 |
| --- | --- |
| 本地开发 | `npm start` 启动 Expo。用 `npm run ios`、`npm run android` 或 `npm run web` 打开对应平台。 |
| 类型检查 | `npm run typecheck` 执行 `tsc --noEmit`。 |
| 地图与内容一致性 | `npm run test:map` 运行 `scripts/check-muscle-map.cjs`，校验区域轮廓、动作目标、器械反查和插画内容唯一性。 |
| 首页统计 | `node scripts/check-dashboard.cjs` 使用独立测试记录验证周期与汇总。 |
| 浏览器回归 | 在静态导出预览运行时，以预览地址为参数执行 `node scripts/check-workout-entry.cjs`、`node scripts/check-me-entry.cjs`、`node scripts/check-community-entry.cjs`（本机模式）、`node scripts/check-dashboard-entry.cjs`、`node scripts/check-map-entry.cjs`、`node scripts/check-equipment-entry.cjs`、`node scripts/check-reviewed-lessons.cjs` 和 `node scripts/check-first-visit.cjs`。这些检查需要本机可解析 Playwright，并装有相应浏览器。 |
| Web 生产构建 | `npm run build:web` 静态导出至 `dist/` 并生成 `404.html`。预览与生产发布按 [README](../README.md) 手动执行。 |

## 当前边界与专题资料

- 当前工作区接入 101 项器械及用品、160 个动作教程和 43 个精细地图区域。审核编号与原有路由 ID 的对应关系、逐台支持的动作与图片见[正式录入报告](research/APP_IMPORT_REPORT.md)。
- 从首页可进 `/equipment`，按训练部位、器械类型筛选，或按名称、别名、动作及 EQ 编号搜索。器械详情按动作的 `equipmentIds` 反查，动作详情和地图使用同一条 Exercise。`equipmentOptions` 的内层表示可替代选项，外层表示须配合使用的器材。配重附件另有反查关联。教学的 `station` 参数支持回到来源器械，以及查看短直杆下压和固定哑铃高脚杯深蹲的专属示范。
- 两份已确认 Markdown 卡片保留在 `docs/research/`。项目维护者用 `python3 scripts/reviewed-catalog/import.py` 从审核卡、器械关联表、精细肌肉对照和器械卡用法重建 `src/data/reviewed/` 中的静态数据。修改来源后重新运行，再做上表中的检查。App 离线读取打包内容。
- 历史专题文档记录早期版本的教学与地图。真机和现场试用的验证范围见[最新交接](SESSION_HANDOFF.md)。

## 训练计划与打卡

- `src/utils/training-plan.ts` 按动作 ID 保存单份可重复使用的计划。`wenlian.training-plan.v2` 保存有序的 `{id, kg, sets}` 数组。没有 v2 时读取旧的 `wenlian.training-plan.v1` ID 列表，组数和重量均标为 null，用户首次修改后写入 v2。空数组代表已清空，不再回退到旧计划。
- 从探索快捷加入或从详情保存后回到动作列表。首页展示前三项，可展开全部。总组数和首要肌群分布只汇总已配置的动作，计划不随首页周月切换而改变。
- `src/screens/me/check-in.tsx` 通过 `src/utils/check-ins.ts` 将本地日历日期按 YYYY-MM-DD 存在 `wenlian.check-ins.v1`，同日去重。首页和我的共用 `useDashboard`，在聚焦、跨日和回到前台时刷新。每个签到日计一次训练和一个训练日，用于目标进度、趋势和最近训练。没有实际次数、完成组或时长输入，不估算实际负重总量。

## 本机资料与收藏

- AsyncStorage 的 `wenlian.profile.v1` 保存内置头像、昵称、训练经验、简介、主要目标、每周次数、首页默认周期和收藏排序。本机周目标优先于可选历史提供方的周目标，不自动折算成月目标。没有完成记录时仅显示目标。
- `wenlian.favorites.v1` 独立于训练计划保存动作 ID。在详情页收藏或取消，收藏页可移除、排序和打开教学。教学通过 `from=favorites` 返回收藏页。
- 上述数据与社区账号无关，共用设备时没有账号隔离。清除站点或应用数据会清空这些内容。

## 社区笔记

- 底栏顺序为首页、探索、社区、我的。`/community` 默认打开共鸣广场，`/community?view=mine` 直达我的笔记。新笔记默认私密。笔记不计入训练成绩。
- 默认由 `src/utils/notes.ts` 用 AsyncStorage 的 `wenlian.community.v1` 保存本机笔记、共鸣和评论。广场含三篇标明出处类型的示例。本机的公开和私密仅控制列表展示，共用设备时并无账号隔离。清除应用或站点数据会清空笔记。
- 可选的 `src/utils/note-store.web.ts` 适配 WorkBuddy 的 `notes`、`note_likes`。Web 构建环境同时配置 `EXPO_PUBLIC_WORKBUDDY_ENDPOINT` 和 `EXPO_PUBLIC_WORKBUDDY_PUBLISHABLE_KEY` 后启用，仅使用允许前端公开的配置。切换配置时用 `npx expo export --platform web --clear` 刷新 Metro 缓存，再按 README 构建并检查产物。启用前需核实允许的站点来源、表权限、作者自动赋值、私密读取隔离和共鸣唯一性。前端过滤无法替代服务端授权。
- 云端支持既有邮箱密码登录、退出、读取、写入、编辑、删除和共鸣。未迁移验证码注册、密码重置或对话演示，没有云端评论表。本机数据不自动上传，原生端使用本机模式。分享只在公开笔记上提供，传递标题和正文。

## 组员版与本仓库的关系（2026-12-14）

上文描述本仓库的 Expo 源码。组员提供的《稳练小程序-完整代码包.zip》是独立的 Web 版本，以下路径相对压缩包内的 `wenlian-on-app/`。包内未见微信原生小程序工程或内层 Expo 的 TSX 源码。下面记录原包实现。社区笔记的接入范围见上节，其余功能仍未合并。

| 功能 | 组员版实现 | 与本地的关系 |
| --- | --- | --- |
| 导航 | 根目录 `index.html` 用三个 iframe 分别打开 `/`、`/explore`、`/workout`，另实现「训练笔记」和「我的」 | 本地 `src/app/(tabs)/_layout.tsx` 有首页、探索、社区、我的四栏。组员版「我的」由外层页面绘制，不能只看内层 `app/me/` |
| 动作教学 | `app/` 为 Expo Web 构建产物。18 个 `app/exercise/<id>/index.html` 的 ID 均与本地导出匹配，例如 `db-fly` | 包内未见器械、肌群或分步教学的独立 HTML 文件。静态文件数不能推断内层动作总数或运行时可达范围 |
| 账号与笔记 | 外层通过 WorkBuddy Cloud SDK 调用邮箱验证码、密码登录和密码重置。广场展示公开笔记，「我的笔记」按作者筛选。写笔记和共鸣需要登录，分别使用云表 `notes`、`note_likes` | 本地核心教学仍可免登录使用。前端筛选不能证明云端已限制私密笔记的读取权限 |
| 训练记录 | 外层「我的」可录入动作、组数、次数和重量，支持筛选和查看详情。浏览器 `localStorage` 按 `wl_train_records_<用户ID或guest>` 分开保存 | 记录与云端笔记分开存储，未见训练记录跨设备同步逻辑 |

组员版 `server.py` 固定站点目录为 `/workspace/wenlian-on-app`，默认端口 3000。它按 `Sec-Fetch-Dest` 区分外层页面与 iframe，给内嵌动作详情注入隐藏开屏的脚本。直接打开 HTML 无法复现这套路由。仓库的 Expo 和 Netlify 流程保持原样。
