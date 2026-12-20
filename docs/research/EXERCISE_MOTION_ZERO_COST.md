# 稳练动作动态示范 · 第二阶段零采购方案

2026-12-16 · 调研与设计，待确认。依据[已确认的零采购原则](../DECISIONS.md)、[第一阶段盘点](EXERCISE_MOTION_PLAN.md)和[当前课程清单](EXERCISE_MEDIA_INVENTORY.csv)。配套的[160 项选材与人时表](EXERCISE_MOTION_SCOPE.csv)可按动作 ID、估算组和候选 ID 筛选。

**建议先尝试迁移免费骨骼动画，缺什么再做什么。** 站姿哑铃侧平举、杠铃平板卧推有直接对应的可编辑候选。架内深蹲缺架体，坐姿弯举缺正确支撑，高位下拉缺可核对的完整机械联动。五条都要在同一人物与场景上审查。目前 **0 条获准上线**。素材、软件许可、API、订阅和新增设备采购预算均为 **¥0**。按现有人员和设备估算，五条连同共用场景约 **83–147 人时**，不含 App 开发。

## 1. 免费资源按具体文件核权

核查顺序为发布者的许可原文、对应版本的逐件记录、动作定义和器械、可编辑性，最后才是成片。此次只读目录、许可、文本定义及元数据，未取原片、GLB 或动捕包，未逐帧检查、解码或实测。下表的许可判断只适用于所列对象。动作质量、身份授权和最终分发分别验收。

### 优先检查的动画与器械

| 来源及实际授权 | 可用范围 | 对稳练的价值及限制 |
| --- | --- | --- |
| **Kimorel** · [原创资产声明](https://github.com/alcazardaas/kimorel/blob/95ea7173402628fa983dba8199b2a1e33aa28882/docs/asset-license-cc0.md) · [逐件许可](https://github.com/alcazardaas/kimorel/blob/95ea7173402628fa983dba8199b2a1e33aa28882/assets/ASSET_LICENSES.json) | 所选原创 GLB 均逐条标 CC0 1.0、可商用与再分发，允许修改、随 App 提供改版或渲染物。生成器和查看器另属 MIT。只取核实过的资产 | 首选可编辑骨骼。另查到同许可的 `dumbbell.glb`、`barbell.glb`、`flat-bench.glb`，先核尺寸、握柄与碰撞体。上游均标 `needs-review`，不会自动获得稳练审核 |
| **Forge Motion** · [作者声明](https://github.com/Dante3750/forge-motion/blob/f0be0a6b26e14e6731b7a5115367b02ec07f2533/README.md#credits) · [v3 图集索引](https://github.com/Dante3750/forge-motion/blob/e2e58ec1faadc95b257efffe4af5f9821ec5e44e/v3/index.json) | CC0 明确涵盖渲染图，可商用、裁切、重编和内嵌分发。未见同等授权覆盖脚本与姿态参数，均不复用 | [动作定义](https://github.com/Dante3750/forge-motion/blob/f0be0a6b26e14e6731b7a5115367b02ec07f2533/render/patterns.py)和索引有下表五个近似条目。每视角 32 帧，640² 两张高清 WebP 图集，排除缩略图和 `.preview.webp`。不能调骨骼或机位，放成 5 秒只有 6.4 个不同画面/秒，不以补帧冒充连续动作 |
| **Mesh2Motion** · [资产范围](https://github.com/Mesh2Motion/mesh2motion-app#readme) · [CC0 原文](https://github.com/Mesh2Motion/mesh2motion-app/blob/main/LICENSE-CC0.MD) | 官方自有模型、绑定、动画为 CC0，代码 MIT。允许自有动画商用改造和分发，用户上传件另核 | [片段索引](https://github.com/AssiamahS/opengym3d/blob/ea3a60130fdcfb3c4771e44d09f84ebab4ee9bae/assets/ASSET_LIBRARY.json)可定位 Pushup、Walk 等，可试全库俯卧撑和步态迁移。索引为第三方线索，取件回到原作者，未核得五项完整器械动作 |
| **Workout Free Videos** · [发布者声明](https://github.com/namnq/workout-free-videos#license) · [LICENSE](https://github.com/namnq/workout-free-videos/blob/main/LICENSE) | 发布者将仓库视频、数据和代码置于 CC0 1.0，可商用改编、随 App 分发。逐片仍须核对原作者、可能的肖像和标识 | `barbell-back-squat`、`lat-pull-down`、`dumbbell-lateral-raise` 为 MP4 线索，未证实有 3D 源骨架。卧推和弯举变式不符，暂不采用整套 |

**Kimorel 数量差异。** 固定提交 `95ea7173` 的许可说明仍写 50 项，[动作表](https://github.com/alcazardaas/kimorel/blob/95ea7173402628fa983dba8199b2a1e33aa28882/packages/data/src/exercises.json)与逐件许可表现有 100 个动作 GLB。按名称、器械和起姿人工初筛 39 项，逐一关联 assetId、路径、原创标记、CC0、商用和分发字段，以及[上游审核表](https://github.com/alcazardaas/kimorel/blob/95ea7173402628fa983dba8199b2a1e33aa28882/packages/data/src/asset-review.json)的哈希。CSV 中的 SHA-256 是上游声明值。取件时须与实际字节和同版声明核对，不能靠排序推断哪 50 项获授。遇矛盾未解，冻结该文件，独立定帧。不得把项目首页的“预览”字样当授权，亦不得把有独立 CC0 声明的开发稿当作教学成片。

### 可迁移的开放动捕数据

| 数据集及条款 | 可提取内容 | 适用范围 |
| --- | --- | --- |
| [UI-PRMD 原作者](https://www.idahofallshighered.org/vakanski/ui-prmd.html) · [ODC PDDL 1.0](https://opendatacommons.org/licenses/pddl/1-0/) | 开放数据库与数据可商用、修改、再分发。采用 Vicon 或 Kinect 单次分段 TXT 的位置与角度，同一段只用一个坐标体系。保留作者引用 | m01 深蹲、m07 站姿肩外展用作骨架映射和相位对照，剔除错误示范 `_inc`。未提供本课杠铃、架体和哑铃接触依据 |
| [Kuopio Full-Body v1.1.1](https://doi.org/10.5281/zenodo.22110232) · [DataCite 登记](https://api.datacite.org/dois/10.5281/zenodo.22110232) | CC BY 4.0。第 7 项 curls 为交替哑铃弯举，第 9 项 squats_deep 为深蹲，均有光学和惯性数据。第 19 项 side_fly 只有惯性与肌电，光学栏为否 | 仅用于单臂屈肘时序、蹲起节奏等交叉检查。不可直接作为双侧坐姿、架内负重或有完整手部轨迹的侧平举。Zenodo 页面未直连成功，核了 DOI 登记，包内文件说明待核 |
| [Ohio State ACCAD Open Motion](https://accad.osu.edu/research/motion-lab/mocap-system-and-data) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Figure Quick Walk 的 BVH 含骨架与运动，C3D 标记点需拟合。署名后可商用、修改和分发 | 验证重定向、足底锁定与步态，不能假设步行样本带负重 |
| [AddBiomechanics 1.0 Core](https://www.addbiomechanics.org/download_data.html) · CC BY 4.0 | 关节轨迹、个体骨架与地面接触力可用于接触时相检查。逐段确认上游来源、署名和上肢覆盖 | 多来源汇总，未选定可直接驱动五项的完整片段。仅有下肢记录时不推算手和器械 |
| [分腿蹲关键点 v1](https://data.mendeley.com/datasets/j27pz6t73g/1) · CC BY 4.0 | Perception Neuron 3 Pro 骨骼关键点，先核坐标、支撑和文件格式 | 后续分腿类动作的参考，不能替代双脚架内后蹲 |

**不纳入生产的来源。** [MoveKit](https://movekit.com/open-exercise-dataset) 的 CC BY 仅适用元数据，水印视频限评估。[RepDB](https://repdb.co/exercise-animations/) 无水印免费动画仍为 CC BY-NC 4.0。[Mendeley 3D landmarks v2](https://data.mendeley.com/datasets/493s6f753v/2) 为 CC BY-NC 3.0。[BigThree100](https://digital-media-lab.uni-bremen.de/BigThree100/) 页面未核得商用修改与分发授权。[Movement Lab](https://github.com/alex-chan/movement-lab/blob/main/CREDITS.md) 混有 BY-SA、BY-NC 和未统一授权部分，不整包使用。[OpenGym3D 的 MIT](https://github.com/AssiamahS/opengym3d/blob/ea3a60130fdcfb3c4771e44d09f84ebab4ee9bae/LICENSE) 不能覆盖[后蹲引用的 Mixamo 文件](https://github.com/AssiamahS/opengym3d/blob/ea3a60130fdcfb3c4771e44d09f84ebab4ee9bae/exercises/back_squat.json)，[Adobe FAQ](https://helpx.adobe.com/in/creative-cloud/faq/mixamo-faq.html) 允许免费商业项目使用，未据此确认开放源动作包再分发。[侧平举](https://github.com/AssiamahS/opengym3d/blob/ea3a60130fdcfb3c4771e44d09f84ebab4ee9bae/exercises/lateral_raise.json)仍为草稿。个人免费、不可改编、限研究、试用或转正式需付费的条目全部排除。沿用项目边界，不抓取 MuscleWiki 或教学出处的媒体。

**随包许可做法。** [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/legalcode.en) 不强制署名，内部仍存来源。[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode.en) 和 BY 3.0 允许商用、改造及内嵌再分发，须在 App 离线许可页及 Web 出处保留作品名、作者、原链接、版本化许可、原有声明、修改及既往修改说明，不附加限制授权的条款或 DRM。分发渠道若无法满足则改用 CC0 或原创。许可不解决第三方肖像、隐私、商标和专利。每项资产记录来源、提交或 DOI、许可快照、文件摘要、改动、审核人和所影响的成片 ID，撤回时按关联停用。自录只用有书面商业改编和发布同意的成年示范者及获准场地，明确保留期限与删除方式，原始录像留本地。

## 2. 推荐架构与自主生产

### 本地工具与输出边界

| 组件 | 授权和职责 |
| --- | --- |
| [Blender](https://github.com/blender/blender/blob/main/release/license/license.md) + [Rigify](https://github.com/blender/blender/blob/main/scripts/addons_core/rigify/__init__.py) | 主线发布说明 GPL-3.0-or-later，Rigify 入口 SPDX 为 GPL-2.0-or-later。负责建模、蒙皮、约束、烘焙和渲染。[软件 GPL 不自动传给原创画面](https://docs.blender.org/manual/id/5.1/getting_started/about/license.html)。只分发成片，不随 App 附带插件、脚本或工程 |
| [MakeHuman](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md) / [MPFB 2](https://github.com/makehumancommunity/mpfb2/blob/master/LICENSE.md) | 程序分别为 AGPL-3.0-or-later、GPL-3.0-or-later。随包图形资产按各自许可 B–D 节为 CC0，允许商用改造、渲染与再分发。优先在 Blender 中直接用 MPFB，省去独立 MakeHuman 转换。[从 MPFB 面板生成 Rigify 并导入权重](https://static.makehumancommunity.org/mpfb/docs/rigging_posing/rigify.html)。外部衣物、头发、贴图逐件核，不默认沿用 CC0 |
| [FreeMoCap](https://github.com/freemocap/freemocap/blob/main/LICENSE) 与[导入插件](https://github.com/freemocap/freemocap_blender_addon/blob/main/LICENSE) | AGPL v3，限本项目本地采集和可视化，不分发工具、不提供网络服务。自录坐标的权利另核。[追踪依赖](https://github.com/freemocap/freemocap/blob/main/pyproject.toml)与[后端](https://github.com/freemocap/skellytracker)可能带独立模型及权重，当前未核清具体版本的全部条款，**不启用，也不把动捕节省计入基线** |
| [FFmpeg](https://ffmpeg.org/legal.html) / [Expo](https://github.com/expo/expo/blob/main/LICENSE) | FFmpeg 默认 LGPL-2.1-or-later，启用可选部件可能变为 GPL 或不可再分发。仅作本地编码检查备选，核实际构建。Expo 主仓 MIT，后续如接播放器须保留声明并核匹配版本和原生依赖。视频编码专利、分发地区及托管额度另核，发生付费要求就停用该路径 |

### 一套母版，按动作约束重建

1. **先判可用性。** 对照课程 ID、握法、支撑、机型、完整往返、许可及画面一致性。可直接采用的完整免费片优先。局部匹配则提取获准的关节曲线，记录保留与重做部位。若修复比手工关键帧更慢或关键接触不可证，切换自制。不能只改动作名或给徒手骨架加重物。
2. **统一人物。** 一名成年角色，固定骨长、比例、发型、无标识短袖短裤和鞋。石墨中性背景、浅色上衣与薄荷细节，器械和服装明度分开。共用柔光、轮廓光、地面阴影、曝光和色彩管理。固定等效 50 mm 起测，按动作调整距离和方位，画幅边缘预留约 8%，整次不运镜。审片另出正侧工作视角，不计作对外版本。
3. **统一骨架和器械。** 分离控制骨与变形骨，统一米制、轴向、静止姿态、左右命名和根节点。先用本地授权的器械尺寸与参考核对哑铃、杠杆和凳，再做架体挂钩、保护杆、靠背、长杆、绳轮和配重模块。记录握点、支撑面、转轴、限位、滑轮倍率。一个部件只有一个运动来源，双手跟同一根杆，独立哑铃跟各自手掌，避免循环驱动。
4. **迁移并修正。** GLB 或 BVH 先对齐参考姿态、骨轴和采样率，按腿长修根位移，保留目标角色骨长。标记点先拟合骨架，再按稳定、发力、换向、还原分段。用逆向运动学锁定接触点，控制肘膝朝向，禁用拉伸，手调锁骨、肩胛、腕指和遮挡段，烘焙后再检查。模板保存握距、站距、凳角、支点、活动范围、节奏、相机和审核帧，不用统一关节角覆盖全库。
5. **动捕取舍。** 若已有足够设备、获授权示范和已核权追踪模型，按[多机位条件](https://docs.freemocap.org/tutorials/capture-environment/)标定同步，身体关键部位始终至少两机可见，尽量三机。先在无遮挡动作比较采集、清洗与重定向总工时。卧推架和下拉杆遮挡严重时，改用授权正侧参考及手工定帧。机械轨迹单独解算。没有可靠参考或审核人则暂缓该条。
6. **只向客户端交付审批通过的成片。** 沿用[现有图集解析](../../src/data/exercise-illustrations.ts)，保留 image-sequence。拟以 exerciseId、有效 station 变式、视角键查独立目录，未命中精确变式或视角就显示原图。[详情](../../src/screens/exercise-detail/index.tsx)最多一播放器，列表和分步教学维持静态，保留免登录、放大、暂停、重播、减少动态效果及步骤内提醒。原生五条随包，Web 同源按需加载，离屏、后台、失焦即停。参考 [Expo SDK 57 Video](https://docs.expo.dev/versions/v57.0.0/sdk/video/)，本次未安装或实现。全库优先评估随包体积，不依赖新增云服务。

## 3. 五项试点的制作与退回标准

先查五项的完整免费文件。制作顺序建议先用侧平举验证骨架迁移，再用高位下拉验证最复杂的机械交互，之后做卧推、深蹲和弯举。每项一条单次示范，秒数仅用于估帧。以下动作要点以稳练当前课程为准，外链仅交叉核对动作，不取用对方图片视频。

| 动作、拟时长、人时 | 先查的免费资源与缺口 | 制作、镜头和逐项否决条件 |
| --- | --- | --- |
| [架内杠铃深蹲](../../src/data/exercise-groups/commercial-gym.ts#L80) `rack-squat` · 5.5 秒 · 10–18 | Kimorel `barbell-back-squat`、Forge `squat_bb`。均未证实有本课四柱架和保护杆 | 侧前偏侧，按实机补架。站稳→髋膝屈曲→可控低点→站稳。上背托杠，双手随杠，整脚、膝足朝向、两端净空均可核。碰架、脚滑、强套固定深度或史密斯轨道退回。[后蹲对照](https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/) |
| [杠铃平板卧推](EXERCISE_CANDIDATES.md#L205) `ex-070` · 5 秒 · 10–18 | Kimorel `barbell-bench-press` 明确平凳双手共杠，Forge `bench_bb` 备查。双钩与保护条件另核 | 凳侧偏脚端略俯视。出杠稳定→降向胸骨附近→平稳换向→推回。以杠为主控，双腕锁握点，足底、臀背和凳面单独检查。截脚、杠片挡腕、碰钩、弹胸或穿体退回。[平凳卧推对照](https://www.acefitness.org/resources/everyone/exercise-library/5/chest-press/) |
| [坐姿哑铃弯举](../../src/data/exercise-groups/shoulders-arms.ts#L71) `dumbbell-curl` · 4.5 秒 · 6–10 | Kimorel `dumbbell-biceps-curl` 和 Forge `curl_db` 是站姿，Kuopio 为交替。只考虑前者的屈肘相位 | 侧前方错开双臂，重建靠背、坐骨和脚支撑。双掌向前→双侧弯肘→受控高位→缓放。分别检查腕线、上臂与凳边净空。站姿、后仰借力、锤式或肘明显前移退回。[坐姿对照](https://www.acefitness.org/resources/everyone/exercise-library/44/seated-biceps-curl/) |
| [高位下拉](../../src/data/exercise-groups/chest-back.ts#L91) `lat-pulldown` · 5 秒 · 16–28 | Kimorel 此版无对应项。先核 Forge `pulldown` 和 Workout `lat-pull-down`。前者有杆、绳、滑轮和座凳定义，未确认压腿垫与配重联动 | 侧前方同时露出脸、杆、腿垫、出绳口和配重。按实机自建缺失结构。稳坐→肘向下→长杆经脸前近上胸→受控升回。按各段绳长与承重绳段数解配重位移，禁止假定 1∶1。穿脸、颈后、对握、臀离座、绳松或配重反向退回。[下拉对照](https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/) |
| [站姿哑铃侧平举](../../src/data/exercise-groups/commercial-gym.ts#L290) `db-lateral` · 4.5 秒 · 5–9 | Kimorel `dumbbell-lateral-raise` 为 4 秒、18 关节的原创站姿候选，先按原速审。Forge `lateral_raise` 备查 | 正面略偏侧，全程保留手端。身侧→侧前方抬起→肩高附近或更低→慢放。迁移上臂相位，补肩带、微屈肘、平腕与双铃握点。躯干甩动、耸肩、刻意拇指下翻或裁边退回。[侧平举对照](https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/) |

**质量门槛。** 深蹲和卧推仅循环稳定后的单次重复，起落架、保护和退出仍在原教学中。标明“单次动作示范”。每条保存四阶段关键帧、两个工作视角、技术及视觉审核记录、版本和摘要。拟在接触期逐帧检查握点相对漂移 ≤5 mm、固定脚滑移 ≤10 mm、刚性器械长度变化 ≤1 mm。这是制作报警线，须按母版实测校准，不能证明动作安全。任何可见穿模、关节翻转、支撑错误、机型冲突均退回。熟悉机型的动作审核人看原速和慢放，另一人查小屏可读性、遮挡及编码后循环。缺一不放行。由新手在监督下指出支撑点、下一步和停止条件，若把循环误解为完整操作则返修。

## 4. 160 项的生产可行性和预算

**可以按动作族分批制作，尚不能承诺 160 条全部合格。** [逐项估算表](EXERCISE_MOTION_SCOPE.csv)按默认主动作去重，每项只计一次。工时是团队已有 Blender 经验、可用现有机型资料和内部审核人员、含一次常规返修的规划假设。逐条含找源核权、局部器械建模、动作迁移或定帧、接触修正、镜头、出片与人工复核，不含等待、学习、补拍、额外大改或无人值守渲染。39 条候选不按完成率抵扣。

| 范围 | 数量与单价（人时） | 小计（人时） | 复用和例外 |
| --- | --- | ---: | --- |
| 共用母版 | 一次 | 36–64 | 人物、服装与绑定 16–28，基础器械、材质、灯光与镜头 12–22，导出和检查模板 8–14 |
| P 试点 | 5，见上表 | 47–83 | 试点含架体、绳轮等专用调整。连同母版 83–147，按 8 小时为 10.4–18.4 人日 |
| A 基础动作 | 40 × 4–8 | 160–320 | 复用哑铃、凳、徒手支撑和相位。静力保持不制造假往返 |
| B 机型或多点接触 | 84 × 9–18 | 756–1,512 | 同轴杠杆、绳索、腿举等按机型分组。调座椅、轴线、双手间距后重新求解与审核 |
| C 特殊动作 | 31 × 16–32 | 496–992 | 弹力带、战绳、步态、有氧、投掷与跳箱等独立设计。按完整步态或安全复位剪辑，禁止倒放落地或投出 |
| **含母版和五条的全库** | **160 条** | **1,495–2,971** | **约 187–371 个 8 小时人日**。若只有一人每周能投入 30 小时，约 50–99 周，仍需独立审核资源 |

- 现有 48 个附加视角按原场景可复用估每条 1–3 小时，另加 48–144。短直杆下压、固定哑铃高脚杯深蹲两种专属变式各 4–10 小时，另加 8–20。若 210 个位置全做，合计 **1,551–3,135 人时**。重摆姿态的机位须重估。试点播放器接入和三端验证另预留 24–48 人时，未获授权，不计入动画成本。
- 采购支出固定 ¥0。内部人工按实际人时乘内部综合时薪核算，电费按平均功率（kW）×运行小时×当地电价计算。没有时薪、功耗与实测速率，暂不虚报现金总成本。现有设备、场地、免费托管或内部审核不足就缩小批次、保留静态，不新增付费服务。
- 五项分别记录检索、修复、自制、审核人时与失败原因。试点确认后才考虑按 A、B、C 各抽 2 项验证估算，特别补测投掷和柔性器械。任一类两条都超过上限或出现共性错误就暂停该类，先修母版、重估再扩量。分批可自动完成文件校验、相机出片、编码与接触异常报告，每条仍需人工签核。母版更新时按依赖重验关联动作。

## 5. 性能与后续验收目标

| 环节 | 预算或通过条件，均未实测 |
| --- | --- |
| 本地出片 | Blender EEVEE 先测代表帧，720×720、30 fps、无音轨。五条按拟定 24.5 秒共 735 帧。若每帧 1–5 秒，单次主镜渲染约 12–61 分钟。全库按平均 5 秒为 24,000 帧，约 6.7–33.3 机时。额外视角和返工另计，不把假设当 M4 实测 |
| 分发 | 候选 MP4/H.264、yuv420p、首帧关键帧、文件头前置，先核零新增费用和[设备兼容](https://developer.android.com/media/platform/supported-formats)。0.6–1.2 Mbit/s × 秒数 ÷ 8，五条约 1.84–3.68 MB，160 条约 60–120 MB，210 条约 78.75–157.5 MB，均不含封装及播放器。单条超过 1 MB 复核，不能压掉手指与绳索 |
| 循环与播放 | 5 秒示例输出第 0–149 帧，第 150 帧仅查姿态、速度和器械状态与首帧连续。每端连续 10 圈无跳变、明显停顿和闪烁，目标掉帧率低于 1%。列表视频请求为 0，详情同时最多 1 个播放器，切页 20 次无残留或持续内存增长 |
| 首帧与回退 | 每设备每条冷开、复访各至少 10 次，记录中位数、P95 和最慢值。原生本地 P95 ≤500 ms，Web 在 10 Mbit/s、往返 80 ms 下冷开 ≤1.5 秒、缓存复访 ≤500 ms。首帧前保留原图，4 秒仍无画面或解码失败时可看图重试，不挡学习入口 |
| 测试范围 | iPhone 原生和 Safari、中低端 Android 原生和 Chrome、Mac Safari 和 Chrome。核对双视角、station、返回和离线原图。初次 Web 离线不承诺整站可用。设备不足项记录未测 |

**停在确认点。** 本阶段没有下载安装依赖、生成动画、改业务代码、换图、发版或发起采购。建议下一步仅确认是否进入五项取件核权、试作与审片。播放器开发、全库制作和发布均未启动。
