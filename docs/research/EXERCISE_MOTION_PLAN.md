# 稳练动作动态示范方案 · 第一阶段历史调研

> 2026-12-16 更新。用户已确定[零采购原则](../DECISIONS.md)。本文中的商业库审样、采购、费用比较和原第二阶段建议已失效，仅保留历史依据。全库盘点仍可查阅，后续以[第二阶段零采购方案](EXERCISE_MOTION_ZERO_COST.md)为准，制作与接入待确认。

2026-12-16 · 依据本地 main 的 aa201e0 及现有未提交改版。本文供选型，尚无获准接入的动态示范。配套的[全库清单](EXERCISE_MEDIA_INVENTORY.csv)可以按动作、器械和视角筛选。

## 1. 建议先决定什么

**优先审一套现成的三维动画，统一交付无声 MP4。** 下一阶段先在隔离预览里看 MoveKit 的五个对应版本，先看高位下拉和卧推。前者容易暴露钢索、配重和握点问题，后者能检验遮挡、支撑和保护设置。两条若已暴露全套共同的结构缺陷，尽早转向自制。预览无需采购。

- 五条均吻合教程、机位和风格，且能分离出完整自然的单次循环时，提交带时间码的审片表和实际报价。获得采购授权后才取正式文件，复核清晰版和编码成品。预览有水印或遮挡看不清的项目一律记为待核。
- 若成套资源不合格、授权不符或选择不购买，优先复用 Blender 现成人物骨架、约束和获准参考，统一制作五条。缺少可信参考或合适审核人时相应条目保持静态。避免把五套不同来源的角色拼成一个试点。
- 详情顶部播放，列表、姿势对照、识别图、分步教学及放大原图保留。试点每个动作一个默认固定机位，macOS 按现有 Safari、Chrome 网页验收。独立 Mac 客户端需另估工程量。
- 第一阶段未下载候选视频、采购、生成动画、安装依赖、改业务代码或发布。下文的帧率、大小、性能、人工成本及工作量均为拟议值或估算，不代表测试结果。

## 2. 全库盘点

从 [exercises.ts](../../src/data/exercises.ts) 读取实际组装后的目录，沿 [图集解析](../../src/data/exercise-illustrations.ts) 逐个枚举默认入口和每个有效器械入口，比较解析结果，再展开存在的视角。文件路径相对仓库根目录。按路径和 SHA-256 去重，用 Pillow 对三个教学素材目录的 807 个文件逐一解码、检查帧数和尺寸。逐图视觉抽查范围为五个试点的 14 张起始与动作图。未逐图评定全库训练规范、人物或版权。

| 统计口径 | 实际结果 |
| --- | --- |
| 动作与关联 | 12 组、160 个唯一动作 ID、43 个地图区域、101 项器械与用品、296 条器械关系。每个动作都关联同名 ID 的静态图集 |
| 分组分布 | 胸 16、背 23、肩 18、肱二头 8、肱三头 7、腹部与核心 14、臀 18、大腿前侧 31、大腿后侧 7、小腿 8、前臂 7、大腿内侧 3 |
| 视角与变式 | 112 个单视角、48 个双视角，合计 208 个默认图集视角。另有短直杆下压及固定哑铃高脚杯深蹲各 1 组，共 210 行 |
| 动作姿势图 | 210 张 start 和 210 张 move，均独立，合计 12,603,171 字节，约 12.02 MiB。未发现缺失、解码失败或完全相同的文件 |
| 准备图 | 210 个 setup 引用，187 个独立文件。109 个引用复用器械识别图，32 个复用本组起始图，余下 69 个为其他准备图。32 组没有独立准备图，可在清单筛选「起始图」复核 |
| 合计 | 630 个图位，去重 575 个文件，约 16.05 MiB。加上 101 张器械识别图，共使用 590 个不同文件。图集之外另有 217 张 PNG |
| 动态缺口 | 160 个动作的 demoMedia 均为 image-sequence，教学目录均为单帧图，动态已接入 0。首要覆盖单位是 160 个主动作，另计 2 个专属变式和 48 个附加视角，不能用 210 作为动作数 |

| 目录 | 目录文件数 | 被用于 start / move | 被用于 setup 的独立文件 | 说明 |
| --- | ---: | ---: | ---: | --- |
| [teaching](../../assets/exercise-illustrations/teaching/) | 336 | 240 | 96 | 含双视角和固定哑铃变式 |
| [reviewed](../../assets/reviewed/) | 234 | 180 | 75 | 89 对导入图及 1 对短直杆图。32 张起始图兼作准备图 |
| [equipment](../../assets/equipment/) | 20 | 0 | 16 | 器械识别图 |
| [exercise-illustrations 顶层](../../assets/exercise-illustrations/) | 217 | 0 | 0 | 旧 PNG 未被本次图集或器械识别引用，原样保留 |

**计数差异。** 本次运行 `npm run test:map` 通过。[现有脚本](../../scripts/check-muscle-map.cjs)计入双视角准备图，跳过单视角准备图。其 512 张为 416 张默认姿势图加 96 张准备图，加两个变式的 4 张姿势图得到 516。实际用于建立动作起止参考的是 420 张。6 张姿势图并非正方形，涉及坐姿绳索划船、高位滑轮跪姿下拉和绳索面拉，禁止统一拉伸或裁掉肢端。

**清单使用。** 每行唯一键为 exerciseId、station 限定、视角键。默认行代表未触发专属变式的图集。审核卡号可能复用，例如两种下拉同属 EX-008。side 和 rear 是历史键，哑铃弯举的 rear 实际标为正面。清单只记录静态快照，不能作为成片审核通过的凭据。

## 3. 获取途径及技术比较

核对范围包括作者目录、许可文本、设备文档和训练机构技术说明。下表对准确性的评价指可控制、可审核的程度。没有逐帧验证任何外部候选。

| 来源或技术 | 动作准确性与视觉一致性 | 授权及成本 | 设备与建议 |
| --- | --- | --- | --- |
| [Workout Free Videos](https://github.com/namnq/workout-free-videos) | 作者列出 57 条，后蹲、下拉、侧平举有近似条目。卧推和弯举存在变式差异，缺少五条完整同版组合 | 作者标 [CC0](https://creativecommons.org/publicdomain/zero/1.0/)，仍核原始来源、肖像等权利。无标示素材费，逐条审片和统一风格费时 | H.264 横屏候选。重点检查在小屏能否同时看清人和器械，暂不选作整套 |
| [wger](https://github.com/wger-project/wger#license)、[free-exercise-db](https://github.com/yuhonas/free-exercise-db#license--attribution) | 可核对名称、别名和变式，缺乏已证实的同风格完整动态覆盖 | wger 数据逐项核 CC 条款，后者明确区分 JSON 与图片权利。来源核对开销高 | 仅作检索线索，沿用稳练既有 ID |
| [Form 骨骼演示](https://github.com/blwsk/exercise-animations)、[BigThree100](https://digital-media-lab.uni-bremen.de/BigThree100/) | 前者有 8 个动作，可参考单周期设计，弯举变式不合。后者有深蹲、卧推等视频和惯性数据，仍需选择正确示范 | 未确认可整套复用的代码、派生资产及数据商用权，重定向和清理成本高 | 研究参考，不把 WebGL 引擎或研究原片放入 App |
| [MoveKit](https://movekit.com/open-exercise-dataset) | 五种变式均找到同库候选。镜头、保护设置、人物、节奏及循环接缝仍需看片确认 | 元数据 CC BY 4.0，水印供开发评估。正式视频另购。[单条页面](https://movekit.com/exercises/barbell-bench-press)曾显示 US$4.99，若五条同价约 US$24.95，各地区报价不同，未含审核、税费和返工 | 成品 H.264，适合先试。无须在运行时接第三方 API |
| [ExerciseDB.io](https://exercisedb.io/terms) | 有动态 GIF，变式和机型需逐项核验 | 商购，GIF 须结合其数据展示。转码和与现有课程组合的权限需确认 | 播放控制及数据耦合成本较高，暂缓 |
| 获授权教练实拍 | 能观察真实接触和负荷变化。服装、机型、机位、场地须连续一致 | 需教练、拍摄、场地和使用授权，补拍有成本 | 可统一转 MP4。优先用于自制动画参考和机型核验 |
| [MakeHuman 核心资产](https://static.makehumancommunity.org/about/license.html) + [MPFB 与 Rigify](https://static.makehumancommunity.org/mpfb/docs/rigging_posing/rigify.html) + Blender | 同一人物、器械和灯光可复用，可逐帧修正握点、支撑和遮挡。初始绑定与特殊机型工作量较高 | 核心资产 CC0，工具及社区资产分别核许可。主要投入为建模、动画、渲染与审核 | 离线渲染成 MP4，手机无须运行骨骼解算。推荐的自制路线 |
| [Wan2.2 图生视频](https://github.com/Wan-Video/Wan2.2)、两图插帧、现有 ComfyUI | 首尾图缺少三维深度、遮挡和中间受力信息。外观可能接近，无法单靠首尾约束保证手指、杆件和绳索连续 | 逐项查权重和输入权利。官方 5B 示例有 24 GB 显存配置，本机 M4 未实测视频，重试成本难估 | 仅供视觉探索。前次静态试画已发现握把变化，不据此制作标准示范 |

[MoveKit 协议](https://movekit.com/license)第 2–5 节允许许可方产品内的编辑、受控托管及离线播放，限制分发原文件、素材目录、模型训练等。采购前核实际签约主体和当期条款，保存许可、订单及来源摘要，正式文件不放公开仓库或公开下载清单。水印预览与正式产物分开。继续遵守[项目素材边界](../DECISIONS.md)，不抓取或再分发 MuscleWiki 图文视频。现有教学出处也不自动授予媒体改编权。

**估算口径。** 购入路线总成本为实付许可加每条审片、剪辑、复核及端测工时。自制路线另加一次性角色与场景搭建、各机型建模及逐条调姿。为比较两条路径，建议五条各记制作时长、人工修订轮次、机器耗时、审核工时和通过数，用总投入除以合格条数。当前没有生产实测，不按五条线性外推特殊器械预算。

## 4. 五个试点如何审片

名称按[已确认动作卡](EXERCISE_CANDIDATES.md)和实际教学步骤消歧。下表候选时长为厂商页面整段时长，可能含多次重复。拟定秒数只用于演示设计，不给新手规定训练节拍。每条只用一个固定机位，辅助机位留给审片。

| 稳练动作及 ID | 商业候选 | 固定机位及拟定周期 | 关键观察点及技术对照 |
| --- | --- | --- | --- |
| 架内杠铃深蹲 `rack-squat` · EX-051 | [Barbell Squat](https://movekit.com/exercises/barbell-squat) 7.7 秒 | 侧前方偏侧，全脚、架体、保护杆与杠端入画。5.5 秒 | 离架站稳 → 受控屈髋屈膝 → 可控最低位 → 起立稳定。核上背托杠、足底接触、膝与脚朝向、杠与架净空。排除前蹲、史密斯路径及强制统一蹲深。[ACE 后蹲](https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/) |
| 杠铃平板卧推 `ex-070` · EX-070 | [Barbell Bench Press](https://movekit.com/exercises/barbell-bench-press) 6.7 秒 | 凳侧略偏脚端，略俯视，避开杠片挡腕肘。5 秒 | 出杠稳定 → 控制下降 → 下端换向 → 推回稳定。核双脚、臀背支撑、手腕与前臂、握距、轨迹及保护条件。无弹胸、穿胸或碰钩。[ACE 平凳杠铃推](https://www.acefitness.org/resources/everyone/exercise-library/5/chest-press/) |
| 坐姿哑铃弯举 `dumbbell-curl` · EX-025 | [Seated Dumbbell Curl](https://movekit.com/exercises/seated-dumbbell-curl) 7.7 秒 | 侧前方，错开双臂投影，保留靠背及双脚。4.5 秒 | 坐稳掌心向前 → 双侧屈肘 → 高位受控 → 缓慢放下。核上臂、腕线、手柄接触和凳边净空。排除站姿、上斜与锤式。[ACE 坐姿弯举](https://www.acefitness.org/resources/everyone/exercise-library/44/seated-biceps-curl/)本次已读到正文，历史卡保留当时访问记录 |
| 高位下拉 `lat-pulldown` · EX-008 | [Lat Pulldown](https://movekit.com/exercises/lat-pulldown) 9.1 秒 | 侧前方，能看清面部、横杆、腿垫、滑轮和配重。5 秒 | 坐稳握杆 → 肘向下 → 杆在脸前接近上胸 → 受控升回。核躯干稳定、绳路、杆与配重联动，排除颈后、窄距对握。厂商文字写到下巴下方，需核实际止点与本课是否一致。[ACE 坐姿下拉](https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/) |
| 站姿哑铃侧平举 `db-lateral` · EX-024 | [Dumbbell Lateral Raise](https://movekit.com/exercises/dumbbell-lateral-raise) 8.5 秒 | 正面稍偏侧，双手最高处也不裁边。4.5 秒 | 双手垂于身侧 → 向侧前方抬起 → 肩高附近或更低受控停顿 → 缓慢下放。核躯干、肘腕、双侧同步及肩带自然运动，无借摆。排除绳索和器械版。[ACE 侧平举](https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/) |

现图抽查发现[卧推起始图](../../assets/reviewed/ex-070-start.jpg)下缘截断脚部，[弯举侧面](../../assets/exercise-illustrations/teaching/dumbbell-curl-side-move.jpg)遮住远侧手臂，[下拉默认图](../../assets/exercise-illustrations/teaching/lat-pulldown-side-move.jpg)偏后。原图适合定位课程，无法单独验证三维轨迹。保留原始静态体验，审片时另查支撑和遮挡。深蹲、卧推的保护、出架和回架是单次循环以外的教学环节，继续保留在步骤和前置提醒中。主画面标明「单次动作示范」，避免用户把循环当完整器械操作。

## 5. 从候选到合格成片

1. **先锁定证据。** 记录动作 ID、器械组合、握法、支撑点、拍摄机位、步骤版本和允许的动作幅度。教练结合具体机型、示范者比例和技术资料确认，争议项先挂起。候选预览逐条记录起点、过程、换向、回程时间码。原片没有一整次合格重复时淘汰。自然周期确需超出 4–6 秒可单独说明，不强行倍速、补帧或倒放。
2. **自制时复用成熟工具。** 统一穿着的成年角色、比例、器械尺度、材质、柔光、无干扰背景及相机焦距，固定曝光与机位。使用获准教练示范的正侧参考，必要时按 [FreeMoCap](https://docs.freemocap.org/tutorials/capture-environment/) 标定多机位并保证关键点可见。既有 [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker) 33 点可辅助找异常帧。被遮住的手腕、手指和器械需独立校正。没有可信动捕时以已确认的关键姿势和轨迹人工定帧，不从两张图片推断隐藏关节。
3. **让人和器械共享约束。** 用 Blender 的[逆向运动学](https://docs.blender.org/manual/en/latest/animation/constraints/tracking/ik_solver.html)控制四肢末端和肘膝朝向，禁用非生理拉伸。按动作确定驱动物，整根杠和杠片保持刚性，两个握点随同一根杠变化。哑铃与握点锁定，足底、臀凳分别检查接触。[父级约束](https://docs.blender.org/manual/en/latest/animation/constraints/relationship/child_of.html)避免手和负重互相循环驱动。下拉按实际绕绳、滑轮倍率和配重行程建模。仅靠骨骼限位无法证明动作正确。
4. **检查循环。** 例如 5 秒 × 30 帧，用 0 至 149 帧交付，150 帧只验证与第 0 帧的姿势、器械状态和速度连续。对已有视频先找同相位边界，禁止用溶解掩盖错位。检查换向缓急、首尾跳动、阴影闪烁、呼吸及衣物稳定。检查编码后文件和真实播放器连续 10 圈，区分素材接缝和播放器重启停顿。
5. **分开验收。** 自动核查路径、唯一键、哈希、帧率、时长、静音、首帧、可解码性。自制源文件再测骨长、握点相对位移、脚滑、关节突变、交叉碰撞和绳长。只有成片时以慢放和逐帧叠线复核可见轨迹，对不可见项要求补证。由熟悉动作和机型的人审核技术，由视觉审核人按正常速度、慢放、逐帧检查最终画面。留审核人、日期、时间码、结论和文件摘要。任一可见畸变、异常关节、器械漂移、穿模、闪烁、跳帧或动作错误均退回。换源、重剪、重编码须重验相应版本。

## 6. 交付格式、体积和跨端方案

| 方案 | 取舍 |
| --- | --- |
| **无声 MP4 / H.264 AVC** | 首选。拟用 720×720、30 fps 恒帧率、8 位 yuv420p、Baseline 3.1 起测、首帧关键帧、无音轨、[faststart](https://ffmpeg.org/ffmpeg-formats.html#mov_002fmp4_002f3gp)。优质原生 24/25 fps 优先保留，避免人为补帧。横版源保比例并留边，若人物太小则换源。参考 [Android 媒体支持](https://developer.android.com/media/platform/supported-formats)及 [MDN 编码器对照](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Video_codecs)，仍需逐端实测 |
| 动态 WebP、GIF、APNG | 插图可用。[SDK 57 expo-image](https://docs.expo.dev/versions/v57.0.0/sdk/image/) 的 stopAnimating 限 Android、iOS，Web 需额外控制实现。长序列解码、颜色和大小需另测，不作统一主格式 |
| Lottie、Rive、实时三维 | 矢量骨骼适合简单提示。复杂器械遮挡和立体接触要重做动画。实时三维可转视角，但要在各端承担模型、着色、加载和兼容测试，固定机位无此需求 |

**大小预算。** 用同片源做 540 与 720 两档比较，检查手指、绳索与器械边线。5 秒平均 0.6–1.2 Mbit/s 对应约 375–750 kB，按十进制码率乘时长除以 8，另有封装开销。建议目标每条不超过 750 kB，超过 1 MB 单独复核，优先保障动作细节。按上述范围估算，5 条约 1.9–3.75 MB，160 条约 60–120 MB，210 条约 79–158 MB，未计播放器、封面及打包开销。按实际样片重算。

**试点分发。** 原生端仅将通过的五条以内成片用 Metro 静态字面量引用随包交付，离线可播，按需创建播放器，避免重复写磁盘。懒加载减少解码和内存占用，随包文件仍增加安装体积。Web 采用同源版本化静态文件，页面只在需要时赋源，按内容哈希换 URL，媒体文件独立配置长期 HTTP 缓存。检查 MIME、[Range 与 206](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Range_requests)、二次访问及导出后实际请求。保持现有 Netlify 手动发布流程。预览水印文件仅留在独立评估环境，不混进正式构建。

**规模化备选。** 若不希望原生安装包增加几十至上百 MB，保留核心静态教学离线，动画按需从自控 HTTPS 静态站加载。原生远程 MP4 可用 [expo-video 缓存](https://docs.expo.dev/versions/v57.0.0/sdk/video/) 的 useCaching，初拟在创建播放器前设 64 MiB 上限并验证清理，Web 依赖浏览器缓存。系统可能回收缓存，不能承诺首次离线或永久可播。若要求全量动画首次离线可用，需接受随包体积或另定下载包。未决定更换现有离线架构。

## 7. App 接入设计（确认后实施）

[项目配置](../../app.json)使用 Expo Router 和静态 Web 导出。已核对 [SDK 57](https://docs.expo.dev/versions/v57.0.0/) 及 [expo-video](https://docs.expo.dev/versions/v57.0.0/sdk/video/) 的本地资源、事件、缓存和重播 API。当前 [package.json](../../package.json) 未声明 expo-video，本机 Expo 的匹配表为 ~57.0.3，在线文档推荐 ~57.0.5。确认后用 `npx expo install expo-video` 按本项目解析并核对锁文件，不升级 SDK。

**资源关系**

- 保持 [DemoMedia](../../src/types/content.ts) 为 image-sequence。[现有解析器](../../src/data/exercise-illustrations.ts)只在该类型分支返回默认图集，直接改为 video 会导致静态图丢失。新增独立可选动态目录，避免改动导入脚本生成的数据。
- 拟由 `src/data/exercise-motion.ts` 以「动作 ID + 器械变式 + 视角键」查找已批准版本，同时记录真实机位、适用器械、无障碍说明、时长、尺寸、字节、版本和 SHA-256。资源名如 `assets/exercise-motion/rack-squat/default/side.<hash>.mp4`。静态注册，禁止动态拼接 require。维护台账单独存来源、许可、审核记录，客户端只含可展示项。
- 跟随 [器械变式](../../src/data/reviewed/attachment-variant.ts)与图集规则。先验证 station 属于该动作，再精确匹配。普通入口只在确认机型兼容时共用默认片。`rope-pushdown + eq-048` 必须是短直杆，`goblet-squat + dumbbells` 必须是固定哑铃。专属变式或已选第二视角无片，直接回对应原图。保留坐姿绳索划船跨视角对照。记录实际镜头名，不能把历史键 side 直接对用户称为侧面。

**页面和状态**

1. [列表缩略图](../../src/components/exercise-thumb.tsx)仍取 side.start，[器械详情](../../src/screens/equipment/detail.tsx)仍取按器械解析的 side.move。首页、探索、收藏、计划、搜索与教学不创建播放器。仅在[详情](../../src/screens/exercise-detail/index.tsx)的 ExerciseOverview.preview 槽位挂载动态组件，保留原宽高比、静态放大、对照区、前置安全提醒、开始学习、计划、收藏、出处和返回参数。视频本身不套用静态图的 SVG 去底滤镜。
2. 静态 HTML 和首次水合先显示原图。等 [useQueryReady](../../src/utils/use-query-ready.ts) 生效并确定器械及视角，路由聚焦、应用前台、区域可见时才初始化 useVideoPlayer。采用 contain、静音、loop、Web playsInline。收到 onFirstFrameRender 再撤封面，监听 statusChange、playingChange 同步控件。首次切换若风格跳变明显，可在授权后用同版首帧作详情封面，原图始终可看。
3. 播放或暂停、从头重播、查看原图各有独立按钮，避开肢体和器械，沿用深色薄荷绿样式。重播执行 replay 后 play。保留键盘、读屏标签和焦点，系统减少动态效果时默认静态并允许主动播放。遇[浏览器拦截](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)显示点按播放，检查 [iPhone 行内播放](https://webkit.org/blog/6784/new-video-policies-for-ios/)。
4. [路由失焦](https://docs.expo.dev/versions/v57.0.0/sdk/router/)、进入分步教学、打开覆盖弹层、切后台、隐藏标签页或滚出可见区域均暂停。Web 监听 IntersectionObserver 和 visibilitychange。原生在 [ExercisePage](../../src/components/exercise-page.tsx) 透传 ScrollView 滚动与布局信息，在同一坐标系计算可见高度。建议首次可见一半启动，低于四分之一暂停，避免边界反复触发。仅自动暂停的片允许自动恢复，用户主动暂停一直保留到主动播放或切换动作。卸载释放，切换键时作废旧监听及超时，禁止两个播放器并行。
5. 无片或未批准时维持原页面。网络、解码错误或首帧超时（初拟 4 秒）回退当前图并提供手动重试。加载中不遮住学习入口，旧请求不能覆盖新动作。Web 冷启动离线依赖页面和静态资源本身可用，不承诺整站离线。

## 8. 试点验收与后续边界

| 验收项 | 建议通过条件及记录 |
| --- | --- |
| 教学准确及画面 | 五条各交单次循环、四阶段关键帧、来源权限、逐项复核表和未决项。检查握点、关节、器械、背景、光照、节奏与接缝。必要时提供辅助视角核对。内容与视觉任一未通过，保留原图 |
| 用户路径 | 从肌群、器械、搜索、收藏、计划进入详情，切视角、暂停、重播、开关放大图、滚动、前后台、进教学再返回。验证两种专属变式、两种下拉、三种侧平举、非试点和无效 ID 不串片。320、390、820 及桌面宽度检查无跳动、遮挡和横向溢出 |
| 延迟与资源 | 用接近发布的构建，从满足播放条件到首帧按设备测。每端每条至少 10 次冷开、10 次复访，报告中位数、P95 和最慢样本。初定原生本地 P95 ≤ 500 ms，Web 10 Mbit/s、往返 80 ms 冷开 ≤ 1.5 秒、缓存复访 ≤ 500 ms。记录真实大小、缓存响应、掉帧和内存。未达标先查原因 |
| 生命周期及故障 | 列表视频请求数和播放器数均为 0，详情同时播放最多 1 个。离屏不推进，连续切页 20 次无残留实例或持续内存增长。模拟慢网、断网、404、损坏文件、缓存清除、自动播放拒绝和快速切换，均可继续看图学习 |
| 平台 | macOS Safari 和 Chrome，实体 iPhone 的原生及 Safari，实体 Android 的原生及 Chrome，至少覆盖一台中低端 Android。记设备、系统、浏览器、版本和网络。仿真及原生导出单列，不能代替安装运行。条件不足标未测 |
| 项目回归 | 确认后按变更执行 `npm run typecheck`、`npm run test:map`、`npm run build:web`，在静态预览执行现有教学、器械、地图、首次学习及计划路径检查。增测动态键唯一性、未审文件隔离及播放器行为，核对导出和离线包的实际内容 |
| 新手试用 | 请新手在有保护和监督的环境先看演示，说出下一步、关键支撑与停止条件，记录是否误把演示节奏当作训练要求。涉及真实器械先由熟悉机型者确认 |

**当前依赖。** 本机 PATH 未找到 Blender、FFmpeg、ffprobe 或 adb，开发目录指向 Command Line Tools。既有 ComfyUI 可用于辅助核对，暂停的重绘任务不续跑。下一阶段按所选路线核实工具、设备、内容审核人和授权。当前没有动画质量、首帧时间、真机兼容通过的结论。

**阶段边界。** 第二阶段只做上述五个 ID，先审预览，再交付合格片与实测结果。试点效果经用户确认后，第三阶段才建立批量流程，按同类器械和风险分批。台账状态建议依次记录待取材、待核权、制作中、待技术审核、待视觉审核、待端测、批准、退回或撤回。每次变更保留原因和责任人，构建只读取批准版本，撤回后恢复静态。静力支撑、行走、交替有氧、跳箱和投掷分别设计保持、完整步态或安全复位，禁止把落地、抛出等过程倒放。第四阶段核对全量缺口、回归、授权记录和文档。发布仍需单独指示。

**待确认。** 建议同意先免费审看这五个明确变式，采用 MP4 和详情单播放器，保留静态教学与 macOS Web 范围。若希望从一开始使用自有角色，可直接选择 Blender 路线。两种选择都不包含自动采购、公开发布或全库批处理。
