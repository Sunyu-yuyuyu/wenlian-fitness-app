import type { ReviewedStation } from './types';

// 由 scripts/reviewed-catalog/import.py 按已确认编号生成。
export const stationCards: Record<string, ReviewedStation> = {
  "seated-chest-press-machine": {
    "reviewId": "EQ-001",
    "name": "坐姿推胸机",
    "englishName": "Seated Chest Press",
    "aliases": [
      "推胸机",
      "坐姿胸推机",
      "练胸机器"
    ],
    "category": "machine",
    "reviewedCategory": "胸部固定力量",
    "description": "靠着背垫把两侧握把向前推，练习胸部推力。",
    "recognition": "找带靠背的座椅、胸前两侧的推把。插销式机型旁边还有一列配重片。",
    "guide": "调座高，让握把在胸中段两侧，双脚踩稳。若有起始角度调节，先选肘部不会被拉到身后的位置。 握把太高会让你抬肩去推。调整后确认座椅卡稳，再坐回去。",
    "difference": "与上斜推胸机按把手相对胸部的起点和推行方向区分。",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部",
    "secondaryLabel": "三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "supported": "坐姿器械推胸",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "incline-press-machine": {
    "reviewId": "EQ-002",
    "name": "上斜推胸机",
    "englishName": "Incline Chest Press",
    "aliases": [
      "上胸推举机",
      "上斜胸推机"
    ],
    "category": "machine",
    "reviewedCategory": "胸部固定力量",
    "description": "沿前上方的摆臂轨迹推举，侧重上胸。",
    "recognition": "找写着 Incline Press 的器械。靠垫后倾，握把向前上方移动。",
    "guide": "坐实并贴住斜靠背，调座高让握把从上胸两侧起步，手腕与前臂对齐。 坐下要抬肩才能够到握把时，先调座椅，参考机身图示。",
    "difference": "看是否沿前上方推，斜靠背本身不足以确认型号。",
    "primaryLabel": "胸大肌锁骨部",
    "secondaryLabel": "胸大肌胸肋部、胸大肌腹部、三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "supported": "上斜器械推胸",
    "sources": [
      {
        "name": "Iso-Lateral - Manuals Hub",
        "url": "https://resources.lifefitness.com/hub/life-fitness/en-US/1000419-0001-xd_32ce9968be620066-6b5ac64-1817a3e5ec1--7f3d.ditamap?onepage=true"
      }
    ]
  },
  "pec-deck-machine": {
    "reviewId": "EQ-003",
    "name": "蝴蝶机（单功能夹胸结构）",
    "englishName": "Pec Deck",
    "aliases": [
      "夹胸机",
      "飞鸟机",
      "蝴蝶夹胸"
    ],
    "category": "machine",
    "reviewedCategory": "胸部固定力量",
    "description": "从两侧向胸前合拢摆臂",
    "recognition": "找有靠背、两侧各一根横向摆臂的机器。若也能练后肩，先找机身的夹胸图示。",
    "guide": "先看摆臂起点和机身模式标示。夹胸时背贴垫，反向时胸贴垫。调座椅到握把约在胸肩高度，插销入孔后再试拉。 把手在身后、要硬拉肩才能够到时，把起点调近或请工作人员帮忙。",
    "difference": "单功能型只能夹胸；双功能型还需反向起始档和胸前支撑，原条目有条件覆盖后一模式。",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "三角肌前束",
    "supported": "夹胸；已有反向模式另见双功能卡",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "dumbbells": {
    "reviewId": "EQ-004",
    "name": "哑铃",
    "englishName": "Fixed Dumbbells",
    "aliases": [
      "固定哑铃",
      "手铃"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "单手握住独立重量，可做推、拉、弯举及下肢训练。",
    "recognition": "短手柄两端各有一块重量，端面一般标有重量和单位。",
    "guide": "看清端面重量和单位。双手训练取相同的一对，握在手柄中央。可调款须按说明锁紧两端。 若拿起时就需要扭腰或歪身，换更轻的一对。",
    "difference": "固定哑铃重量标在端头；可调型另有锁片机构。",
    "primaryLabel": "按现有关联动作汇总：胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部、斜方肌上束、背阔肌、菱形肌、斜方肌中束、三角肌前束、三角肌中束、肱二头肌、肱肌、股外侧肌、股内侧肌、股直肌、臀大肌、股二头肌、半腱肌、半膜肌、前臂屈肌群、前臂伸肌群、肱桡肌",
    "secondaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、三角肌后束、斜方肌下束、内收肌群、竖脊肌、腹直肌",
    "supported": "哑铃卧推、上斜哑铃卧推、平凳哑铃飞鸟、哑铃耸肩、支撑单臂哑铃划船、坐姿哑铃肩推、站姿哑铃侧平举、哑铃弯举、牧师凳弯举、高脚杯深蹲、哑铃罗马尼亚硬拉、支撑哑铃屈腕、支撑哑铃伸腕、哑铃锤式弯举",
    "sources": [
      {
        "name": "Rogue Dumbbells - Weight Training - Rubber Hex | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-dumbbells?sku=IP0509-10-2"
      }
    ]
  },
  "flat-bench": {
    "reviewId": "EQ-005",
    "name": "平板训练凳",
    "englishName": "Flat Bench",
    "aliases": [
      "平凳",
      "卧推凳"
    ],
    "category": "support",
    "reviewedCategory": "训练辅助凳",
    "description": "水平长凳为卧推和坐姿动作提供支撑。",
    "recognition": "只有水平长垫和固定凳脚，背垫下面没有调角度的支架。",
    "guide": "将四脚放在平整地面，轻推凳面确认不晃。卧推时头、背、臀有支撑，双脚能踏地。 不确定如何安全躺下或结束时，先用空手练习，或请工作人员在旁协助。",
    "difference": "只提供水平支撑，一体卧推架另有承杠立柱。",
    "primaryLabel": "按现有关联动作汇总：胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部、背阔肌、菱形肌、斜方肌中束、胫骨前肌、前臂屈肌群、前臂伸肌群",
    "secondaryLabel": "三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、肱二头肌、三角肌后束",
    "supported": "哑铃卧推、平凳哑铃飞鸟、支撑单臂哑铃划船、坐姿抬前脚掌、支撑哑铃屈腕、支撑哑铃伸腕",
    "sources": [
      {
        "name": "Flat Bench | Facility & Home Gym Equipment | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/flat-bench"
      }
    ]
  },
  "lat-pulldown-machine": {
    "reviewId": "EQ-006",
    "name": "高位下拉机",
    "englishName": "Lat Pulldown Machine",
    "aliases": [
      "高拉机",
      "下拉机",
      "拉背器"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "坐在压腿垫下，把头顶握把向上胸拉以训练背部。",
    "recognition": "找头顶挂着长杆、座椅前有压腿垫的器械。",
    "guide": "调坐高或压腿垫，坐稳后脚掌踏地、垫子贴大腿。长杆选对称握位，对握变式仅用于可换把机型。换把前放稳配重并检查扣环。 腿垫留太大空隙，人会被拉离座位。先调到能稳稳坐住。",
    "difference": "座位、压腿垫和顶端牵引点组成一站，与可任意调高滑轮的龙门架不同。",
    "primaryLabel": "按现有关联动作汇总：背阔肌",
    "secondaryLabel": "大圆肌、肱二头肌、肱肌、肱桡肌、斜方肌下束、菱形肌、前臂屈肌群",
    "supported": "高位下拉、窄距对握高位下拉",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "cable-row-station": {
    "reviewId": "EQ-007",
    "name": "低位绳索划船机",
    "englishName": "Low Row Pulley",
    "aliases": [
      "低拉机",
      "低位划船",
      "坐姿拉背机"
    ],
    "category": "cable",
    "reviewedCategory": "绳索设备",
    "description": "脚抵踏板向腹部拉握把，训练背部水平拉力。",
    "recognition": "找低位滑轮、长凳和前方脚踏板，通常没有胸垫。",
    "guide": "装好短握把，检查扣环闭合。坐距以膝略弯、伸手够到把手且背部能自然伸展为准。 扣环没闭合时，握把可能脱开。重新扣好后再施力。",
    "difference": "低位出绳、有脚踏，握把路径由人控制；胸托摆臂机沿机械轨迹。",
    "primaryLabel": "按现有关联动作汇总：背阔肌、菱形肌、斜方肌中束",
    "secondaryLabel": "大圆肌、三角肌后束、肱二头肌、肱肌、肱桡肌、竖脊肌、前臂屈肌群",
    "supported": "坐姿绳索划船",
    "sources": [
      {
        "name": "SelectEDGE Lat Pulldown/Low Row Combo – Legend Fitness Commercial-Grade Strength Equipment Made in USA",
        "url": "https://www.legendfitness.com/product/selectedge-lat-pulldownlow-row-combo/"
      },
      {
        "name": "PureGym 教练示范，坐姿绳索划船（本次直连未取到正文，待核实）",
        "url": "https://www.puregym.com/exercises/back/rows/seated-cable-row/"
      }
    ]
  },
  "chest-supported-row-machine": {
    "reviewId": "EQ-008",
    "name": "带胸垫划船机",
    "englishName": "Chest Supported Row Machine",
    "aliases": [
      "胸托划船机",
      "坐姿器械划船机"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "胸贴支撑垫向后拉握把，练习背部发力。",
    "recognition": "找座椅正前方有胸垫、胸垫两侧有固定轨迹握把的器械。",
    "guide": "调座高及可调胸垫，使胸骨靠稳、手臂可向前伸而无需弓背。两脚踩稳再握把。 胸垫顶到喉咙或腹部就重新调高度，确认垫和座椅都卡牢。",
    "difference": "胸垫承担躯干支撑；独立臂和联动臂要看左右把是否可单独移动。",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中束",
    "secondaryLabel": "大圆肌、三角肌后束、肱二头肌、肱肌、肱桡肌",
    "supported": "坐姿器械划船",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded iso lateral row",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-row"
      }
    ]
  },
  "assisted-pull-up-machine": {
    "reviewId": "EQ-009",
    "name": "辅助引体机",
    "englishName": "Assisted Pull-Up Machine",
    "aliases": [
      "助力引体机",
      "辅助引体向上机",
      "辅助双杠臂屈伸机（组合款）"
    ],
    "category": "bodyweight",
    "reviewedCategory": "自重支撑设备",
    "description": "活动膝垫或脚板托住部分体重，辅助完成引体向上。",
    "recognition": "找有上方引体握杆、固定台阶和可上下移动膝垫的辅助引体机。",
    "guide": "分清固定台阶和活动托垫，按标示选足够辅助。握稳横把再逐侧上垫，退出时先踏回固定台阶。 这台机器的配重是辅助。插销式机型通常选得越重，给你的帮助越大。",
    "difference": "跪垫或踏板提供向上助力；双杠模式需另有双侧握把。",
    "primaryLabel": "按现有关联动作汇总：背阔肌、肱三头肌长头、肱三头肌内侧头、肱三头肌外侧头、胸大肌胸肋部",
    "secondaryLabel": "大圆肌、肱二头肌、肱肌、肱桡肌、斜方肌下束、前臂屈肌群、三角肌前束",
    "supported": "辅助引体、辅助双杠臂屈伸",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "shoulder-press-machine": {
    "reviewId": "EQ-010",
    "name": "肩推机",
    "englishName": "Shoulder Press Machine",
    "aliases": [
      "推肩机",
      "坐姿肩推机"
    ],
    "category": "machine",
    "reviewedCategory": "肩部固定力量",
    "description": "背靠垫把手向上推，训练肩部推举。",
    "recognition": "找有靠背、两侧握把向头顶上方推的机器。",
    "guide": "调座椅使手柄在肩部附近，脚掌能着地。轻试起点，若被迫耸肩或过度反弓，停下重调。 握把过低时，手臂要从很深的位置推起。按机身指示调整到能轻松握住的位置。",
    "difference": "推把从肩两侧往上走，与上斜推胸的前上推方向不同。",
    "primaryLabel": "三角肌前束、三角肌中束",
    "secondaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、斜方肌上束、斜方肌下束",
    "supported": "器械肩推",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "adjustable-bench": {
    "reviewId": "EQ-011",
    "name": "可调靠背凳",
    "englishName": "Adjustable Bench",
    "aliases": [
      "可调训练凳",
      "上斜凳",
      "可调节训练凳",
      "上斜训练凳"
    ],
    "category": "support",
    "reviewedCategory": "训练辅助凳",
    "description": "可改变靠背角度，为肩推、上斜卧推等动作提供支撑。",
    "recognition": "座垫和背垫分开，背垫下方有可锁在不同角度的支撑件。",
    "guide": "空凳时托住靠背调整角度，确认卡槽完全咬合再轻压测试。坐下时臀贴座垫，脚掌踏稳。 让支撑杆完全落进卡槽或让插销复位，空手压一压靠背，确认它已锁稳。",
    "difference": "背垫能调档，是否支持下斜须看具体型号。",
    "primaryLabel": "按现有关联动作汇总：胸大肌锁骨部、三角肌前束、三角肌中束、肱二头肌、肱肌",
    "secondaryLabel": "胸大肌胸肋部、胸大肌腹部、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、斜方肌上束、斜方肌下束、肱桡肌、前臂屈肌群",
    "supported": "上斜哑铃卧推、坐姿哑铃肩推、哑铃弯举",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · benches",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches"
      }
    ]
  },
  "lateral-raise-machine": {
    "reviewId": "EQ-012",
    "name": "侧平举机",
    "englishName": "Lateral Raise Machine",
    "aliases": [
      "侧举机",
      "肩外展机"
    ],
    "category": "machine",
    "reviewedCategory": "肩部固定力量",
    "description": "通过两侧臂垫向外抬臂，训练肩外侧。",
    "recognition": "找座位两侧有向外、向上抬起的短摆臂和手臂软垫的机型。",
    "guide": "调座高让肩与摆臂轴位置相配，上臂外侧贴垫，握把只用来稳定身体。 垫子顶在肘尖或前臂位置不合适时，按图调整坐高再试。",
    "difference": "肘垫或手柄绕身体两侧上抬，和肩推的伸肘上推不同。",
    "primaryLabel": "三角肌中束",
    "secondaryLabel": "斜方肌上束、斜方肌下束",
    "supported": "器械侧平举",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded lateral raise",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-lateral-raise"
      }
    ]
  },
  "cable-station": {
    "reviewId": "EQ-013",
    "name": "龙门架",
    "englishName": "Dual Adjustable Pulley",
    "aliases": [
      "绳索训练器",
      "大飞鸟",
      "滑轮训练器",
      "双滑轮",
      "双滑轮训练器",
      "绳索交叉训练器"
    ],
    "category": "cable",
    "reviewedCategory": "绳索设备",
    "description": "调节滑轮高度和附件，可向多个方向拉动绳索。",
    "recognition": "两侧立柱之间留有站位，滑轮能沿立柱上下定位，绳端有附件扣。",
    "guide": "配重放稳后调滑轮车到动作所需高度，确认定位销入孔。连接握把、绳把或脚踝带，检查弹簧扣闭合。 绳索把胸口拽向器械时，减重，并让肩和髋都朝正前方。",
    "difference": "通常有两个相隔的出绳点，能双侧夹胸；单柱训练器只有一侧可用。",
    "primaryLabel": "按现有关联动作汇总：胸大肌胸肋部、胸大肌锁骨部、背阔肌、大圆肌、三角肌中束、三角肌后束、斜方肌中束、菱形肌、肱二头肌、肱肌、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、腹外斜肌、腹内斜肌、臀大肌",
    "secondaryLabel": "三角肌前束、腹直肌、斜方肌上束、斜方肌下束、肱桡肌、前臂屈肌群、腹横肌、股二头肌、半腱肌、半膜肌、臀中肌",
    "supported": "站姿绳索夹胸、绳索直臂下压、高位滑轮跪姿下拉、绳索侧平举、绳索面拉、绳索弯举、绳索下压、绳索过顶臂屈伸、绳索抗旋转推、绳索后踢腿",
    "sources": [
      {
        "name": "Signature Series Dual Adjustable Pulley | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/signature-series-dual-adjustable-pulley"
      }
    ]
  },
  "preacher-bench": {
    "reviewId": "EQ-014",
    "name": "牧师凳",
    "englishName": "Preacher Curl Bench",
    "aliases": [
      "斜托弯举凳",
      "传教士凳"
    ],
    "category": "support",
    "reviewedCategory": "训练辅助凳",
    "description": "斜垫托住上臂，让弯举时肘部有稳定支撑。",
    "recognition": "座位前方有倾斜的宽臂垫，坐下后上臂可以整段靠住。",
    "guide": "坐高调到腋下轻靠垫上沿，整段上臂有支撑。先空手伸屈，肘部避免抵在硬边上。 托垫顶到腋窝或肘悬在外面时，先调整坐高。",
    "difference": "斜面垫固定上臂，阻力来自另配杠铃或哑铃。",
    "primaryLabel": "按现有关联动作汇总：肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌",
    "supported": "牧师凳弯举",
    "sources": [
      {
        "name": "Seated Arm Curl | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/seated-arm-curl"
      }
    ]
  },
  "seated-dip-machine": {
    "reviewId": "EQ-015",
    "name": "坐姿双杠下压机",
    "englishName": "Seated Dip Machine",
    "aliases": [
      "臂屈伸机",
      "三头下压机"
    ],
    "category": "machine",
    "reviewedCategory": "手臂固定力量",
    "description": "坐着把身侧的双把向下推，侧重伸肘。",
    "recognition": "找两侧握把向下压的坐姿下压机。它有座椅，部分机型还有固定大腿的软垫。",
    "guide": "调坐高，让起点握把在身体两侧、肩膀可以放松。机型有固定带时按图系好，先试一小段。 如果必须往后扭肩才能握到把，重新调位置或换绳索下压。",
    "difference": "双手将两侧把手向下推，身体留在座位；辅助双杠机是身体随踏板移动。",
    "primaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "secondaryLabel": "胸大肌胸肋部、胸大肌腹部、三角肌前束、胸小肌",
    "supported": "器械双杠臂屈伸",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded seated dip",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-seated-dip"
      }
    ]
  },
  "crunch-machine": {
    "reviewId": "EQ-016",
    "name": "卷腹机",
    "englishName": "Abdominal Crunch Machine",
    "aliases": [
      "腹肌训练机",
      "腹肌机",
      "坐姿卷腹机"
    ],
    "category": "machine",
    "reviewedCategory": "腹部固定力量",
    "description": "借助支撑垫和阻力练习躯干前屈。",
    "recognition": "找写着 Abdominal Crunch 的座式器械。按机身图确认肩垫或握把，以及脚的支撑位置。",
    "guide": "按本机图示放脚和胸垫或握把，起点能舒适坐直。确认前屈时垫子不顶颈部。 垫子如果顶到脖子，停下重新调座高。",
    "difference": "阻力垫随躯干屈曲移动；背伸机对伸展提供阻力。",
    "primaryLabel": "腹直肌",
    "secondaryLabel": "腹外斜肌、腹内斜肌",
    "supported": "器械卷腹",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "exercise-mat": {
    "reviewId": "EQ-017",
    "name": "防滑训练垫",
    "englishName": "Exercise Mat",
    "aliases": [
      "瑜伽垫",
      "健身垫",
      "地垫"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "提供防滑接触面，适合支撑、侧卧和仰卧训练。",
    "recognition": "可平铺的薄长方形软垫，两面有防滑纹路。",
    "guide": "将垫完全铺平，压一下四角确认不卷边、不打滑。留出伸腿和翻身的空间。 若抬起两条腿就难以稳住腰，先让一脚踩地。",
    "difference": "地面缓冲用品，本身不设阻力或目标肌肉。",
    "primaryLabel": "按现有关联动作汇总：腹直肌、腹外斜肌、腹内斜肌、腰方肌、臀大肌、内收肌群",
    "secondaryLabel": "腹横肌、臀中肌、股二头肌、半腱肌、半膜肌、竖脊肌",
    "supported": "死虫式、平板支撑、屈膝侧桥、臀桥、侧卧下侧腿内收",
    "sources": [
      {
        "name": "Core Mats | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/core-mats"
      }
    ]
  },
  "hip-thrust-machine": {
    "reviewId": "EQ-018",
    "name": "臀推机",
    "englishName": "Hip Thrust Machine",
    "aliases": [
      "臀冲机",
      "臀桥机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "上背靠垫，以伸髋推起髋部阻力。",
    "recognition": "找带背部支撑、脚踏板和髋带或髋垫的臀推机。",
    "guide": "把固定带或压垫放在髋部前侧，避开腹部。调整脚距让抬髋时足底踏实，先认清解锁和回挂位置。 固定件应按机身图压在髋部。位置滑向腹部或不知如何解锁时，先请人示范。",
    "difference": "负荷作用在髋前，脚踏平台、上背有支撑；腿举为双足推踏板运动。",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "股二头肌、半腱肌、半膜肌、内收肌群",
    "supported": "器械臀推",
    "sources": [
      {
        "name": "Hammer Strength Plate-Loaded Glute Drive | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/hammer-strength-plate-loaded-glute-drive"
      }
    ]
  },
  "hip-abduction-machine": {
    "reviewId": "EQ-019",
    "name": "髋外展机",
    "englishName": "Hip Abduction Machine",
    "aliases": [
      "外展机",
      "坐姿开腿机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "大腿向外推开软垫，训练髋外侧。",
    "recognition": "找大腿两侧有软垫的座式机器。组合机先确认软垫在大腿外侧，机身选择外展模式。",
    "guide": "坐稳贴靠背，软垫在大腿外侧。组合机先按图切到外展，空载确认起始角度舒适。 组合机可能装在内收模式。先确认标示和软垫方向再施力。",
    "difference": "大腿把垫子向外推；内收机则向内夹。",
    "primaryLabel": "臀中肌、臀小肌",
    "secondaryLabel": "臀大肌",
    "supported": "髋外展机",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "seated-leg-press-machine": {
    "reviewId": "EQ-020",
    "name": "坐姿腿举机",
    "englishName": "Seated Leg Press",
    "aliases": [
      "腿推机",
      "蹬腿机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "背靠垫双脚推开踏板，训练髋膝伸展。",
    "recognition": "本教程用插销式坐姿腿举。找有靠背、整块大脚板，旁边有配重列的型号。",
    "guide": "调整靠背或座距，使脚掌能完全贴板，起点膝髋舒适弯曲。提踵仅限机身说明明确允许的型号。 如果起点已经把膝盖挤向胸口，先把座位调远一些，确认座椅锁好。",
    "difference": "坐姿向前蹬，斜轨腿举要识别滑车、倾角和保险钩。",
    "primaryLabel": "按现有关联动作汇总：股外侧肌、股内侧肌、股直肌、臀大肌、腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "secondaryLabel": "内收肌群",
    "supported": "腿举、腿举机提踵",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "leg-extension-machine": {
    "reviewId": "EQ-021",
    "name": "腿屈伸机",
    "englishName": "Leg Extension Machine",
    "aliases": [
      "伸腿机",
      "腿伸展机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "小腿前方顶起滚垫，以伸膝训练大腿前侧。",
    "recognition": "找有座椅和小腿前方滚垫的器械。侧边可看到摆臂转轴。",
    "guide": "调靠背使膝关节靠近摆臂轴，滚垫落在脚踝上方的小腿前侧。小腿能自由摆动再选阻力。 滚垫压在脚背或膝盖没对到转轴时，先停下来重新调。",
    "difference": "滚垫在小腿前方，对伸膝提供阻力；腿弯举滚垫抵后侧。",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌",
    "secondaryLabel": "项目未细分，待核实",
    "supported": "腿屈伸",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "hack-squat-machine": {
    "reviewId": "EQ-022",
    "name": "哈克深蹲机",
    "englishName": "Hack Squat Machine",
    "aliases": [
      "哈克机",
      "斜轨深蹲机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "背和肩贴垫，沿斜轨屈伸髋膝。",
    "recognition": "找有斜轨、背垫、肩垫和固定大踏板的深蹲机。",
    "guide": "先请工作人员演示安全钩及限位。肩贴肩垫、脚掌全踩踏板，确认空车重量能控制才解除挂钩。 不熟悉锁止或空机也太重时，先请工作人员示范，或选高脚杯深蹲。",
    "difference": "肩背随滑车沿导轨，V 型与钟摆机则有明显摆臂支点。",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "supported": "哈克深蹲",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · hack squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hack-squat"
      }
    ]
  },
  "fixed-barbell": {
    "reviewId": "EQ-023",
    "name": "固定重量直杠铃",
    "englishName": "Fixed Weight Barbell",
    "aliases": [
      "直杆杠铃",
      "定重杠铃",
      "小杠铃"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "双手共同握住一根固定重量的直杆，可用来做站姿弯举。",
    "recognition": "可用固定直杠或可装片直杠。装片款先核实空杆重量，两端对称装片并锁好。",
    "guide": "先看两端重量标记，取整支重量合适的直杆。用相对杆中心等距的握位，手腕伸直；这类杠铃无需拆装杠铃片。 重量不清楚时先问工作人员，避免只能靠甩动才能举起。",
    "difference": "两端重量固定，无法通过装片微调。",
    "primaryLabel": "按现有关联动作汇总：肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群",
    "supported": "站姿直杠弯举",
    "sources": [
      {
        "name": "Hammer Strength 4-Sided Urethane Fixed Barbells | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/hammer-strength-4-sided-urethane-fixed-barbells?variant=44850643861701"
      }
    ]
  },
  "kettlebell": {
    "reviewId": "EQ-024",
    "name": "壶铃",
    "englishName": "Kettlebell",
    "aliases": [
      "壶形哑铃",
      "壶式举重器"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "环形把手可用双手持握，适合胸前负重深蹲。",
    "recognition": "重心在下方，壶体上方有可双手抓握的封闭环形把。",
    "guide": "确认把手干燥、壶体无松动。选能平稳提至胸前的重量，双手握稳把手两侧再开始。 壶铃离胸太远容易把你向前拉。先抱近一点或空手练。",
    "difference": "把环在球体上方，重心位于握点下，适于摆动。",
    "primaryLabel": "按现有关联动作汇总：股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌、腹直肌",
    "supported": "高脚杯深蹲",
    "sources": [
      {
        "name": "Rogue Kettlebells | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-kettlebells"
      }
    ]
  },
  "seated-leg-curl-machine": {
    "reviewId": "EQ-025",
    "name": "坐姿腿弯举机",
    "englishName": "Seated Leg Curl",
    "aliases": [
      "坐姿勾腿机",
      "坐式屈腿机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "坐着向后下方勾起小腿，训练大腿后侧。",
    "recognition": "找有靠背、大腿上方固定垫和小腿后方滚垫的坐姿机器。",
    "guide": "靠背调到膝与摆臂轴相近，脚踝上方的小腿后侧抵住滚垫。把上方压垫固定在大腿前侧。 滚垫靠近膝窝或压住脚跟时，按机身图把它移到小腿下段。",
    "difference": "有靠背与大腿压垫，坐姿屈膝；俯卧型髋屈曲较少。",
    "primaryLabel": "股二头肌、半腱肌、半膜肌",
    "secondaryLabel": "腓肠肌内侧头、腓肠肌外侧头",
    "supported": "坐姿腿弯举",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "prone-leg-curl-machine": {
    "reviewId": "EQ-026",
    "name": "俯卧腿弯举机",
    "englishName": "Lying Leg Curl",
    "aliases": [
      "卧式勾腿机",
      "俯卧屈腿机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "俯卧时向臀部方向勾腿，以屈膝训练大腿后侧。",
    "recognition": "找可趴下的长垫和在脚踝后方升起的滚垫。",
    "guide": "趴稳后膝靠近机身转轴，滚垫在脚踝上方。握稳把手，骨盆能贴住长垫再开始。 若滚垫落在脚跟、或膝远离转轴，先下机重调。",
    "difference": "身体俯卧、滚垫抵小腿后方，和坐姿型的髋角不同。",
    "primaryLabel": "股二头肌、半腱肌、半膜肌",
    "secondaryLabel": "腓肠肌内侧头、腓肠肌外侧头",
    "supported": "俯卧腿弯举",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "standing-calf-machine": {
    "reviewId": "EQ-027",
    "name": "站姿提踵机",
    "englishName": "Standing Calf Raise Machine",
    "aliases": [
      "站姿小腿机",
      "站式提踵机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "肩垫承载阻力，站立抬高脚跟训练小腿。",
    "recognition": "找有肩垫、固定握把和窄踏台的站姿小腿机。",
    "guide": "调肩垫使双膝微松时能站进器械，前脚掌踏实踏台。先确认安全支撑和退出方式。 只有脚尖搭在边缘容易滑。前脚掌站稳后才开始。",
    "difference": "膝接近伸直，肩垫传力；坐姿型则由大腿垫加载。",
    "primaryLabel": "腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "secondaryLabel": "项目未细分，待核实",
    "supported": "站姿提踵机",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "seated-calf-machine": {
    "reviewId": "EQ-028",
    "name": "坐姿提踵机",
    "englishName": "Seated Calf Raise Machine",
    "aliases": [
      "坐姿小腿机",
      "坐式提踵机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "屈膝坐着抬脚跟，侧重比目鱼肌。",
    "recognition": "找座椅、压住大腿前段的软垫和让脚跟悬空的小踏板。",
    "guide": "调腿垫压在大腿靠近膝盖处，避开膝盖骨。脚前掌踩稳踏板后按图解锁，回挂承重后再抽腿。 腿垫若直接压膝盖骨，按图重新调到大腿下端。",
    "difference": "大腿远端压垫传力，膝弯曲；有别于肩垫式站姿。",
    "primaryLabel": "比目鱼肌",
    "secondaryLabel": "腓肠肌内侧头、腓肠肌外侧头",
    "supported": "坐姿提踵",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded seated calf raise",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-seated-calf-raise"
      }
    ]
  },
  "upright-bike": {
    "reviewId": "EQ-029",
    "name": "直立式健身车",
    "englishName": "Upright Exercise Bike",
    "aliases": [
      "健身单车",
      "立式自行车",
      "有氧单车"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "坐着连续踩踏，以可调阻力练习有氧耐力。",
    "recognition": "找有固定底座、车座和左右踏板的直立式健身车。车座下方有高度锁。",
    "guide": "停车下车后解锁座杆。调到坐稳慢踩时，脚在最低处膝仍微弯；锁紧座杆并检查脚带。 若要歪着臀部才踩得到，停车下车，把座位调低再试。",
    "difference": "固定把手、坐姿踏蹬；飞轮单车的调节和停轮方式依结构而异。",
    "primaryLabel": "按现有关联动作汇总：股外侧肌、股内侧肌、股直肌",
    "secondaryLabel": "臀大肌、腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "supported": "坐姿健身车骑行",
    "sources": [
      {
        "name": "Integrity Lifecycle Upright Exercise Bike | Shop Life Fitness",
        "url": "https://shop.lifefitness.com/products/integrity-lifecycle-upright-exercise-bike"
      }
    ]
  },
  "adductor-machine": {
    "reviewId": "EQ-030",
    "name": "髋内收机",
    "englishName": "Hip Adduction Machine",
    "aliases": [
      "内收机",
      "夹腿机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "坐姿将两腿向中线合拢，训练大腿内侧。",
    "recognition": "座前两侧摆臂的软垫抵在大腿内侧。组合机须先选内收模式。",
    "guide": "按标示打开起始角度，坐稳后把大腿放在垫外侧，选能舒适张腿的起点。 先用能轻松控制回程的阻力试做，动作连续且稳定后再小幅增加。",
    "difference": "垫子位于大腿内侧，从张开位向内夹。",
    "primaryLabel": "内收肌群",
    "secondaryLabel": "项目未细分，待核实",
    "supported": "坐姿器械髋内收",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "kickback-machine": {
    "reviewId": "EQ-031",
    "name": "站姿臀部后踢机",
    "englishName": "Standing Glute Kickback Machine",
    "aliases": [
      "臀部后蹬机",
      "后踢机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "站稳后向后蹬动单侧摆臂，练习伸髋。",
    "recognition": "胸前有支撑，脚下有固定站台和单侧活动踏板或滚垫。",
    "guide": "调胸垫到上身可稳定贴靠的位置，辨认固定踏板，再按机身图放好动作侧的脚。 先用能轻松控制回程的阻力试做，动作连续且稳定后再小幅增加。",
    "difference": "一脚支撑，另一脚向后推独立踏板；与双侧臀推不同。",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "股二头肌、半腱肌、半膜肌",
    "supported": "站姿器械后蹬腿",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "lumbar-machine": {
    "reviewId": "EQ-032",
    "name": "坐姿背伸机",
    "englishName": "Seated Back Extension Machine",
    "aliases": [
      "背部伸展机",
      "腰背伸展机"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "骨盆有支撑时，让躯干从轻微前屈回到直立。",
    "recognition": "座椅上方横垫抵住上背，横垫连到带阻力的摆臂。",
    "guide": "调脚托和座位，让骨盆贴座、上背接触横垫。按机身指引缩小起始角度。 先用能轻松控制回程的阻力试做，动作连续且稳定后再小幅增加。",
    "difference": "躯干推靠垫做伸展；罗马椅主要靠身体重力。",
    "primaryLabel": "竖脊肌",
    "secondaryLabel": "项目未细分，待核实",
    "supported": "坐姿器械背伸",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "cable-column": {
    "reviewId": "EQ-033",
    "name": "单柱滑轮训练器",
    "englishName": "Adjustable Cable Column",
    "aliases": [
      "单臂拉力器",
      "单滑轮",
      "高位滑轮",
      "低位滑轮"
    ],
    "category": "cable",
    "reviewedCategory": "绳索设备",
    "description": "单条钢索可从不同高度施力，适合单手拉、推和绳把双手动作。",
    "recognition": "一根立柱带一条出绳和可上下定位的滑轮车。",
    "guide": "配重落稳后按动作调滑轮高度。松开定位销后轻拉滑轮车，确认锁定再扣附件。 先用能轻松控制回程的阻力试做，动作连续且稳定后再小幅增加。",
    "difference": "单个配重塔和出绳点，可单臂操作；双侧对向夹胸需两点牵引。",
    "primaryLabel": "按现有关联动作汇总：背阔肌、大圆肌、三角肌中束、三角肌后束、斜方肌中束、菱形肌、肱二头肌、肱肌、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、腹外斜肌、腹内斜肌、臀大肌",
    "secondaryLabel": "腹直肌、斜方肌上束、斜方肌下束、肱桡肌、前臂屈肌群、腹横肌、股二头肌、半腱肌、半膜肌、臀中肌",
    "supported": "绳索直臂下压、高位滑轮跪姿下拉、绳索侧平举、绳索面拉、绳索弯举、绳索下压、绳索过顶臂屈伸、绳索抗旋转推、绳索后踢腿",
    "sources": [
      {
        "name": "Adjustable Cable Column – Legend Fitness Commercial-Grade Strength Equipment Made in USA",
        "url": "https://www.legendfitness.com/product/adjustable-cable-column/"
      }
    ]
  },
  "adjustable-dumbbells": {
    "reviewId": "EQ-034",
    "name": "可调节哑铃",
    "englishName": "Adjustable Dumbbells",
    "aliases": [
      "可调哑铃",
      "快调哑铃"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "在一副握柄上切换重量，练习哑铃推举、划船和弯举等动作。",
    "recognition": "两端能选择配重，常见型号配有专用底座。",
    "guide": "将整只哑铃放平在底座内再选择重量，两端锁定后低位轻提检查带起的配重片。 不确定如何安全躺下或结束时，先用空手练习，或请工作人员在旁协助。",
    "difference": "同一手柄切换重量，锁扣/选择器须完全到位。",
    "primaryLabel": "按现有关联动作汇总：胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部、斜方肌上束、背阔肌、菱形肌、斜方肌中束、三角肌前束、三角肌中束、肱二头肌、肱肌、股二头肌、半腱肌、半膜肌、臀大肌、前臂屈肌群、前臂伸肌群、肱桡肌",
    "secondaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、三角肌后束、斜方肌下束、竖脊肌、内收肌群",
    "supported": "哑铃卧推、上斜哑铃卧推、平凳哑铃飞鸟、哑铃耸肩、支撑单臂哑铃划船、坐姿哑铃肩推、站姿哑铃侧平举、哑铃弯举、牧师凳弯举、哑铃罗马尼亚硬拉、支撑哑铃屈腕、支撑哑铃伸腕、哑铃锤式弯举",
    "sources": [
      {
        "name": "Pro 32 Adjustable Dumbbells | Up to 32 lbs | PowerBlock〔直连受限〕",
        "url": "https://powerblock.com/collections/adjustable-dumbbells/products/pro-32-adjustable-dumbbells"
      }
    ]
  },
  "olympic-bar": {
    "reviewId": "EQ-035",
    "name": "可装片直杠铃",
    "englishName": "Olympic Barbell",
    "aliases": [
      "奥杆",
      "奥林匹克杠铃",
      "标准杠铃"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "用杠铃片改变阻力，可配合训练架练习深蹲等动作。",
    "recognition": "中央为直杆，两端有比握持区粗的套筒，可另装片和卡箍。",
    "guide": "先查空杆重量、套筒规格。放在稳固支点上，两侧交替装同重量的片并锁好卡箍。 重量不清楚时先问工作人员，避免只能靠甩动才能举起。",
    "difference": "杆身和配重片分离；核对套筒直径和卡箍。",
    "primaryLabel": "按现有关联动作汇总：肱二头肌、肱肌、股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群、内收肌群、竖脊肌",
    "supported": "站姿直杠弯举、架内杠铃深蹲",
    "sources": [
      {
        "name": "The Ohio Bar - Black Oxide | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-ohio-bar"
      }
    ]
  },
  "ez-bar": {
    "reviewId": "EQ-036",
    "name": "EZ 弯举杠",
    "englishName": "EZ Curl Bar",
    "aliases": [
      "曲杆",
      "EZ杠",
      "曲杠"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "用斜向握位做屈肘，给手腕提供不同于直杆的握角。",
    "recognition": "杠身中间有左右对称的折弯握位，装片段在两端。",
    "guide": "在左右相同斜段试握，选手腕能保持平直的位置。装片款两侧对称并锁好。 先用能轻松控制回程的阻力试做，动作连续且稳定后再小幅增加。",
    "difference": "握区呈折线，前臂角度与直杠不同。",
    "primaryLabel": "按现有关联动作汇总：肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群",
    "supported": "站姿 EZ 杠弯举",
    "sources": [
      {
        "name": "Rogue Curl Bar | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-curl-bar"
      }
    ]
  },
  "trap-bar": {
    "reviewId": "EQ-037",
    "name": "六角杠铃",
    "englishName": "Trap Bar",
    "aliases": [
      "陷阱杠",
      "六角杠",
      "Hex Bar"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "站在框架中央，从身体两侧提起重量，练习髋膝伸展。",
    "recognition": "六角框可站人，两侧有平行握柄，端部有装片套筒。",
    "guide": "确认两端装片一致且已锁紧。站在框内中央，左右握住同一高度的握柄。 从空杆或练习杆开始。无法平稳起放时请教练协助。",
    "difference": "人站在框内从身体两侧握持；高低把会改变起杠高度。",
    "primaryLabel": "按现有关联动作汇总：臀大肌、股外侧肌、股内侧肌",
    "secondaryLabel": "竖脊肌、股二头肌、前臂屈肌群",
    "supported": "六角杠硬拉",
    "sources": [
      {
        "name": "Rogue TB-2 Trap Bar - 60LB Hex Bar with Knurled Handles | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-tb-2-trap-bar"
      }
    ]
  },
  "smith-machine": {
    "reviewId": "EQ-038",
    "name": "史密斯机",
    "englishName": "Smith Machine",
    "aliases": [
      "史密斯架",
      "导轨杠铃架"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "杠沿双侧导轨移动，可借助分档挂钩练习深蹲。",
    "recognition": "杠的两端固定在导轨上，沿立柱排列多个挂点，下方有可调限位。",
    "guide": "请工作人员演示本机解挂方向，把安全限位设在预计最低点下方，空杆验证再开始。 从空杆或练习杆开始。无法平稳起放时请教练协助。",
    "difference": "杠沿轨道运动，可转动挂钩复锁；不同机型轨道角度不一。",
    "primaryLabel": "按现有关联动作汇总：股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "supported": "史密斯深蹲",
    "sources": [
      {
        "name": "Smith Machine | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/smith-machine"
      }
    ]
  },
  "power-cage": {
    "reviewId": "EQ-039",
    "name": "力量训练笼",
    "englishName": "Power Rack",
    "aliases": [
      "深蹲笼",
      "四柱深蹲架",
      "力量架"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "用自由杠做深蹲时提供起杠支点和安全支撑。",
    "recognition": "四根立柱围成框架，两侧有同高挂钩和横跨前后的保护杆或带。",
    "guide": "两侧挂钩略低于肩，保护杆调至预计最低点略下方。用空杆核对深度与保护位置。 从空杆或练习杆开始。无法平稳起放时请教练协助。",
    "difference": "笼内有承杠钩及保护杆；开放双柱架需另核保护臂。",
    "primaryLabel": "按现有关联动作汇总：股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "supported": "架内杠铃深蹲",
    "sources": [
      {
        "name": "Infinity Series - Weightlfiting Power Racks | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strength-equipment/power-racks/rogue-infinity-series"
      }
    ]
  },
  "pullup-station": {
    "reviewId": "EQ-040",
    "name": "引体向上架",
    "englishName": "Pull-Up Station",
    "aliases": [
      "单杠架",
      "引体架"
    ],
    "category": "bodyweight",
    "reviewedCategory": "自重支撑设备",
    "description": "悬垂后将身体拉向固定横杆，练习背部垂直拉力。",
    "recognition": "头顶固定横杆，下方有净空，无随人上升的辅助托垫。",
    "guide": "选能借固定台阶安全握杆和退出的位置，确认架体稳固且脚下没有杂物。 先试能控制下降的范围，不能稳定支撑时改用辅助机。",
    "difference": "头顶横杆固定，无配重辅助跪垫。",
    "primaryLabel": "按现有关联动作汇总：背阔肌",
    "secondaryLabel": "肱二头肌、肱肌、大圆肌、斜方肌下束",
    "supported": "正握引体向上",
    "sources": [
      {
        "name": "MIL Pull-up Station | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-mil-pull-up-station"
      }
    ]
  },
  "dip-bars": {
    "reviewId": "EQ-041",
    "name": "双杠训练架",
    "englishName": "Parallel Dip Bars",
    "aliases": [
      "双杠架",
      "臂屈伸架"
    ],
    "category": "bodyweight",
    "reviewedCategory": "自重支撑设备",
    "description": "双手支撑体重，屈伸手肘推起身体。",
    "recognition": "身体两侧各有一条平行固定扶杠，脚下留有悬空空间。",
    "guide": "选择两手能在身体两侧自然支撑的间距。先找稳固上落台阶并检查架体。 先试能控制下降的范围，不能稳定支撑时改用辅助机。",
    "difference": "左右平行握杆支撑体重，无配重助力机构。",
    "primaryLabel": "按现有关联动作汇总：肱三头肌长头、肱三头肌内侧头、肱三头肌外侧头、胸大肌胸肋部",
    "secondaryLabel": "三角肌前束",
    "supported": "自重双杠臂屈伸",
    "sources": [
      {
        "name": "Life Fitness Dip/Leg Raise | Life Fitness",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/life-fitness-dip-leg-raise"
      }
    ]
  },
  "treadmill": {
    "reviewId": "EQ-042",
    "name": "跑步机",
    "englishName": "Treadmill",
    "aliases": [
      "电动跑台",
      "跑步台"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "通过移动跑带控制步速，适合步行及逐步提高有氧强度。",
    "recognition": "前方有控制台，跑带两边是固定边条，面板有停止键。",
    "guide": "先站在两侧固定边条上，找到停止键。配安全夹的机型先把夹子夹牢衣物。 从低速短时间开始，保持能完整说话的节奏。",
    "difference": "电动跑带连续后移；与自行车和椭圆机的固定脚踏不同。",
    "primaryLabel": "按现有关联动作汇总：臀大肌、股内侧肌、股外侧肌、比目鱼肌",
    "secondaryLabel": "胫骨前肌、臀中肌",
    "supported": "跑步机步行",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · treadmills",
        "url": "https://www.lifefitness.com/en-us/catalog/cardio/treadmills"
      }
    ]
  },
  "elliptical": {
    "reviewId": "EQ-043",
    "name": "椭圆机",
    "englishName": "Elliptical Cross-Trainer",
    "aliases": [
      "椭圆仪",
      "太空漫步机"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "双脚沿椭圆轨迹连续踏动，提供低冲击有氧练习。",
    "recognition": "两个长踏板与轨道相连，多数机型同时有固定和活动扶手。",
    "guide": "扶固定把，先踏低位踏板。站稳并选低阻力后，再试活动把手。 从低速短时间开始，保持能完整说话的节奏。",
    "difference": "脚不离开椭圆轨迹踏板；楼梯机使用梯级。",
    "primaryLabel": "按现有关联动作汇总：臀大肌、股外侧肌、股内侧肌",
    "secondaryLabel": "比目鱼肌、臀中肌",
    "supported": "椭圆机交替踏步",
    "sources": [
      {
        "name": "Integrity+ Elliptical Cross-Trainer | Life Fitness",
        "url": "https://www.lifefitness.com/en-us/catalog/cardio/ellipticals/integrity-cardio-elliptical-cross-trainer"
      }
    ]
  },
  "spin-bike": {
    "reviewId": "EQ-044",
    "name": "动感单车",
    "englishName": "Indoor Cycling Bike",
    "aliases": [
      "室内单车",
      "飞轮单车",
      "Spin Bike"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "用飞轮与可调阻力连续踩踏，可练习稳定踏频。",
    "recognition": "有明显飞轮、运动型车把和阻力调节件，常见机型可按压制动。",
    "guide": "停车后调座高和前后距离，让脚踏最低点时膝微弯，手够车把时肩放松。先确认制动方式。 从低速短时间开始，保持能完整说话的节奏。",
    "difference": "飞轮储能；部分型号脚踏随飞轮转，按机型制动。",
    "primaryLabel": "按现有关联动作汇总：股外侧肌、股内侧肌、股直肌",
    "secondaryLabel": "臀大肌、比目鱼肌",
    "supported": "飞轮单车坐姿骑行",
    "sources": [
      {
        "name": "IC7 Indoor Cycle | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/ic7-indoor-cycle"
      }
    ]
  },
  "row-erg": {
    "reviewId": "EQ-045",
    "name": "划船测功仪",
    "englishName": "Rowing Ergometer",
    "aliases": [
      "有氧划船机",
      "划船器",
      "RowErg"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "沿滑轨蹬腿并拉动手柄，训练连续划桨的有氧耐力。",
    "recognition": "长滑轨上有移动坐垫，前方是固定脚托、拉柄和阻力装置。",
    "guide": "调脚托高度让绑带横过前脚掌宽处。坐稳后握把，确认滑轨和把手回程顺畅。 从低速短时间开始，保持能完整说话的节奏。",
    "difference": "带滑座、脚踏及牵引把；训练连续全身划桨，与固定坐姿低拉不同。",
    "primaryLabel": "按现有关联动作汇总：股内侧肌、股外侧肌、臀大肌、背阔肌",
    "secondaryLabel": "竖脊肌、肱二头肌、菱形肌",
    "supported": "划船测功仪基础划桨",
    "sources": [
      {
        "name": "Concept2 RowErg Rowing Machine",
        "url": "https://www.concept2.com/ergs/rowerg?xs=1"
      }
    ]
  },
  "stairmill": {
    "reviewId": "EQ-046",
    "name": "循环楼梯机",
    "englishName": "StepMill",
    "aliases": [
      "登楼机",
      "登山机",
      "楼梯机"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "在持续转动的台阶上交替上步，练习负重登阶耐力。",
    "recognition": "一组实体台阶循环下行，两侧有扶手和停机控制。",
    "guide": "先在停稳时扶好上机，找到停止按键，选能完整踩稳每一步的低速。 从低速短时间开始，保持能完整说话的节奏。",
    "difference": "梯级循环移动，区别于交替上下的两块踏板。",
    "primaryLabel": "按现有关联动作汇总：臀大肌、股内侧肌、股外侧肌",
    "secondaryLabel": "比目鱼肌、臀中肌",
    "supported": "楼梯机连续登阶",
    "sources": [
      {
        "name": "Life Fitness PowerMill Specifications – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/16427781253783-Life-Fitness-PowerMill-Specifications"
      }
    ]
  },
  "air-bike": {
    "reviewId": "EQ-047",
    "name": "风阻自行车",
    "englishName": "Air Bike",
    "aliases": [
      "风扇车",
      "风阻单车",
      "Fan Bike"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "通过脚踏和活动把手带动风扇，调节手脚节奏即可改变强度。",
    "recognition": "前部有大型风扇护罩，两支长把手随蹬踏前后摆动。",
    "guide": "停车调座高，踩到底膝仍微弯。确认手把活动范围内无人，鞋带收好再上车。 从低速短时间开始，保持能完整说话的节奏。",
    "difference": "扇轮、踏板与可动把手联动；固定把风阻单车主要由脚驱动。",
    "primaryLabel": "按现有关联动作汇总：股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "背阔肌、肱三头肌外侧头、肱二头肌",
    "supported": "风阻单车推拉骑行",
    "sources": [
      {
        "name": "AssaultBike Classic – Assault Fitness",
        "url": "https://assaultfitness.com/bikes/assault-bike-classic/"
      }
    ]
  },
  "eq-048": {
    "reviewId": "EQ-048",
    "name": "直杆",
    "englishName": "Straight Cable Bar",
    "aliases": [
      "滑轮直把"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "双手对称施力",
    "recognition": "金属横杆，中央扣接",
    "guide": "放稳配重再连接，检查扣合。双手握在对称位置。短直杆可做下压或弯举，长下拉杆用于头顶下拉。",
    "difference": "短直杆与长下拉杆的宽度、配套工位不同",
    "primaryLabel": "下拉为背阔肌；下压为肱三头肌",
    "secondaryLabel": "前臂握持肌",
    "supported": "高位下拉、绳索弯举、下压（按杆长）",
    "sources": [
      {
        "name": "Cable Attachments | Life Fitness Shop",
        "url": "https://shop-uk.lifefitness.com/products/cable-attachments"
      }
    ]
  },
  "eq-049": {
    "reviewId": "EQ-049",
    "name": "V 型对握把",
    "englishName": "Close-Grip Row Handle",
    "aliases": [
      "三角把"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "窄距对握拉动",
    "recognition": "两侧平行握位，中央扣环",
    "guide": "放稳配重再连接，检查扣合。双掌相对握住两侧，适用于允许换把的划船或下拉机。",
    "difference": "和掌心朝下的 V 形下压把按握向区分",
    "primaryLabel": "背阔肌、肩胛后缩肌（划船）",
    "secondaryLabel": "肱二头肌",
    "supported": "坐姿划船、对握下拉",
    "sources": [
      {
        "name": "Cable Attachments | Life Fitness Shop",
        "url": "https://shop-uk.lifefitness.com/products/cable-attachments"
      }
    ]
  },
  "eq-050": {
    "reviewId": "EQ-050",
    "name": "绳索把手",
    "englishName": "Triceps Rope",
    "aliases": [
      "双头绳"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "两手可分别改变路径",
    "recognition": "软绳两端有挡头，中央扣环",
    "guide": "放稳配重再连接，检查扣合。检查绳端挡头和绳体，握住两端，可用于下压或面拉。",
    "difference": "短绳连接配重塔；战绳由人制造绳波",
    "primaryLabel": "下压为肱三头肌；面拉为后肩肌群",
    "secondaryLabel": "握持肌和肩部稳定肌",
    "supported": "绳索下压、面拉、过顶臂屈伸",
    "sources": [
      {
        "name": "Cable Attachments | Life Fitness Shop",
        "url": "https://shop-uk.lifefitness.com/products/cable-attachments"
      }
    ]
  },
  "eq-051": {
    "reviewId": "EQ-051",
    "name": "单手把手",
    "englishName": "Single Cable Handle",
    "aliases": [
      "D 形把"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "单侧牵引",
    "recognition": "单手握柄或环形带，上端扣接",
    "guide": "放稳配重再连接，检查扣合。手掌穿过把环握住手柄，用于单侧侧平举等动作。",
    "difference": "握位容纳一只手，双绳夹胸需两件",
    "primaryLabel": "侧平举为三角肌中束",
    "secondaryLabel": "肩袖、肩胛稳定肌",
    "supported": "单臂侧平举、单臂推胸",
    "sources": [
      {
        "name": "Cable Attachments | Life Fitness Shop",
        "url": "https://shop-uk.lifefitness.com/products/cable-attachments"
      }
    ]
  },
  "eq-052": {
    "reviewId": "EQ-052",
    "name": "脚踝绑带",
    "englishName": "Ankle Cuff",
    "aliases": [
      "踝环"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "把牵引传到下肢",
    "recognition": "软垫环和扣点绕脚踝上方固定",
    "guide": "放稳配重再连接，检查扣合。绕在脚踝上方扣牢，用低位滑轮做后踢；先轻拉检查扣点。",
    "difference": "与手握附件按连接身体的位置区分",
    "primaryLabel": "伸髋为臀大肌；外展为臀中肌、臀小肌",
    "secondaryLabel": "支撑腿髋稳定肌",
    "supported": "绳索后踢腿、髋外展",
    "sources": [
      {
        "name": "Premium Cable Attachments for Functional Trainers and Cable Machines | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/theindex/gear-how-tos/premium-cable-attachments-for-functional-trainers-and-cable-machines"
      }
    ]
  },
  "eq-053": {
    "reviewId": "EQ-053",
    "name": "双功能夹胸／反向飞鸟机",
    "englishName": "Pectoral Fly / Rear Deltoid",
    "aliases": [
      "夹胸后肩双功能机"
    ],
    "category": "machine",
    "reviewedCategory": "胸部固定力量",
    "description": "夹胸或后肩水平外展",
    "recognition": "座位双向使用，摆臂起始角度可切换",
    "guide": "停稳配重再按机身标识调整摆臂和坐向，逐侧确认插销锁稳。",
    "difference": "单功能夹胸机无后束档，专用后肩机无夹胸档",
    "primaryLabel": "夹胸为胸大肌；反飞为三角肌后束",
    "secondaryLabel": "夹胸有三角肌前束；反飞有肩胛后缩肌",
    "supported": "蝴蝶机夹胸、器械反向飞鸟",
    "sources": [
      {
        "name": "Axiom Series Pectoral Fly / Rear Deltoid | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/axiom-series-pectoral-fly-rear-deltoid"
      }
    ]
  },
  "eq-054": {
    "reviewId": "EQ-054",
    "name": "独立臂高位划船机",
    "englishName": "Iso-Lateral High Row",
    "aliases": [
      "高位划船机"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "向后下方拉",
    "recognition": "左右独立装片摆臂，坐姿有胸垫，起始握把在前上方",
    "guide": "调座让胸贴垫，从轻片开始，两侧分别停稳",
    "difference": "区别于垂直下拉的正上方牵引和低位水平拉",
    "primaryLabel": "背阔肌、斜方肌中部、菱形肌",
    "secondaryLabel": "三角肌后束、屈肘肌",
    "supported": "向后下方拉，单臂或双臂高位划船",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded iso lateral high row",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-high-row"
      }
    ]
  },
  "eq-055": {
    "reviewId": "EQ-055",
    "name": "T 杠划船器",
    "englishName": "T-Bar Row",
    "aliases": [
      "支点划船器"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "俯身 T 杠划船",
    "recognition": "一端绕支点旋转，另一端装片并带握把，配踏板",
    "guide": "双脚踏稳，髋折叠后握把，落到底托再离开",
    "difference": "查有无胸垫；胸托型减轻躯干悬空支撑需求",
    "primaryLabel": "背阔肌、肩胛后缩肌",
    "secondaryLabel": "肱二头肌、竖脊肌（稳躯干）",
    "supported": "俯身 T 杠划船",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · hammer strength plate loaded t bar row",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hammer-strength-plate-loaded-t-bar-row"
      }
    ]
  },
  "eq-056": {
    "reviewId": "EQ-056",
    "name": "杠杆直臂下拉机",
    "englishName": "Plate Loaded Pullover",
    "aliases": [
      "器械上拉机"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "器械上拉",
    "recognition": "坐姿座椅、上方绕轴摆动的杠杆及肘部接触面",
    "guide": "按机身说明进出起始位，不强拉到肩后",
    "difference": "高位下拉依靠明显屈肘，此机以肩伸带动摆臂",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "大圆肌、躯干稳定肌",
    "supported": "器械上拉，肩从上举位向躯干靠近",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded pullover",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-pullover"
      }
    ]
  },
  "eq-057": {
    "reviewId": "EQ-057",
    "name": "站姿多方向飞鸟机",
    "englishName": "Standing Multi Flight",
    "aliases": [
      "多功能肩部飞鸟机"
    ],
    "category": "machine",
    "reviewedCategory": "肩部固定力量",
    "description": "按模式做肩部飞鸟或平举",
    "recognition": "独立可调摆臂及手柄，改变臂位使用",
    "guide": "空载选模式，锁定摆臂，先试活动范围",
    "difference": "换摆臂角度可改变训练方向，固定侧平举机轨迹较单一",
    "primaryLabel": "三角肌（随模式改变）",
    "secondaryLabel": "肩袖、肩胛稳定肌",
    "supported": "按模式做肩部飞鸟或平举",
    "sources": [
      {
        "name": "Standing multi flight | Panatta Sport〔直连受限〕",
        "url": "https://www.panattasport.com/en/fit-evo/standing-multi-flight/"
      }
    ]
  },
  "eq-058": {
    "reviewId": "EQ-058",
    "name": "二头弯举机",
    "englishName": "Biceps Curl Machine",
    "aliases": [
      "坐姿器械弯举机"
    ],
    "category": "machine",
    "reviewedCategory": "手臂固定力量",
    "description": "器械支撑弯举",
    "recognition": "固定座椅、上臂支撑垫与连接阻力的握把",
    "guide": "调座使肘与转轴大致对齐，缓慢伸肘",
    "difference": "牧师凳仅支撑上臂，本机自带阻力臂",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂握持肌",
    "supported": "器械支撑弯举",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "eq-059": {
    "reviewId": "EQ-059",
    "name": "坐姿三头伸展机",
    "englishName": "Triceps Extension Machine",
    "aliases": [
      "器械伸肘机"
    ],
    "category": "machine",
    "reviewedCategory": "手臂固定力量",
    "description": "坐姿器械伸肘",
    "recognition": "坐姿肘部支撑、绕轴握把",
    "guide": "肘对轴，上臂保持支撑，回程不让配重撞击",
    "difference": "与已有坐姿双杠下压的肩肘复合推不同",
    "primaryLabel": "肱三头肌",
    "secondaryLabel": "前臂握持肌",
    "supported": "坐姿器械伸肘",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "eq-060": {
    "reviewId": "EQ-060",
    "name": "二头三头双功能机",
    "englishName": "Cam Series Biceps & Triceps",
    "aliases": [
      "综合手臂机"
    ],
    "category": "machine",
    "reviewedCategory": "手臂固定力量",
    "description": "切换弯举与伸肘",
    "recognition": "支臂垫、装片杆、可调凸轮和起始位",
    "guide": "先放稳负荷，按图切换凸轮并锁止，再用轻片试做",
    "difference": "同一座位可切换相反阻力方向",
    "primaryLabel": "弯举为肱二头肌与肱肌，伸肘为肱三头肌",
    "secondaryLabel": "前臂稳定肌",
    "supported": "切换弯举与伸肘",
    "sources": [
      {
        "name": "GCBT38",
        "url": "https://bodysolid.com/content/GCBT380B_PDS.pdf#page=1"
      }
    ]
  },
  "eq-061": {
    "reviewId": "EQ-061",
    "name": "斜轨装片腿举机",
    "englishName": "Linear Leg Press",
    "aliases": [
      "45 度腿举机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "斜轨腿举；说明书允许时可提踵",
    "recognition": "靠背和斜轨分离，脚推装片滑车，带安全钩",
    "guide": "先练解锁和复锁，最低位置仍保持骨盆贴垫",
    "difference": "滑车沿斜轨移动，空车已有自重；角度依型号",
    "primaryLabel": "腿举为股四头肌、臀大肌",
    "secondaryLabel": "内收大肌、腘绳肌协同",
    "supported": "斜轨腿举；说明书允许时可提踵",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded linear leg press",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-linear-leg-press"
      }
    ]
  },
  "eq-062": {
    "reviewId": "EQ-062",
    "name": "V 型深蹲机",
    "englishName": "V-Squat",
    "aliases": [
      "杠杆深蹲机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "背靠肩垫的杠杆深蹲",
    "recognition": "肩垫连摆臂，站立平台固定",
    "guide": "进入肩垫后站稳试解锁，结束挂回保险",
    "difference": "绕轴弧线与直线哈克滑轨不同",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收大肌、小腿稳定肌",
    "supported": "背靠肩垫的杠杆深蹲",
    "sources": [
      {
        "name": "Plate-Loaded V-Squat | Facility & Home Gym Equipment | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-v-squat"
      }
    ]
  },
  "eq-063": {
    "reviewId": "EQ-063",
    "name": "反向 V 型深蹲机",
    "englishName": "Reverse V-Squat",
    "aliases": [
      "面向肩垫杠杆深蹲机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "面向器械做杠杆深蹲",
    "recognition": "按面向支撑垫站立设计的杠杆肩架与踏板",
    "guide": "依本机踏板、握把和安全钩定位，结束复锁",
    "difference": "与斜轨式反向哈克需分别辨认传动形式",
    "primaryLabel": "臀大肌、股四头肌",
    "secondaryLabel": "内收大肌、躯干稳定肌",
    "supported": "面向器械做杠杆深蹲",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · reverse v squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/reverse-v-squat"
      }
    ]
  },
  "eq-064": {
    "reviewId": "EQ-064",
    "name": "钟摆深蹲机",
    "englishName": "Pendulum Squat",
    "aliases": [
      "摆锤深蹲机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "钟摆深蹲",
    "recognition": "长摆臂连接肩背承托，底部固定踏板",
    "guide": "空载试摆幅和限位，再决定蹲深",
    "difference": "转轴位置和肩架弧线区别于 V 蹲，阻力曲线依型号",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收大肌",
    "supported": "钟摆深蹲",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · pendulum x squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/pendulum-x-squat"
      }
    ]
  },
  "eq-065": {
    "reviewId": "EQ-065",
    "name": "腰带深蹲机",
    "englishName": "Belt Squat",
    "aliases": [
      "腰带负重深蹲机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "腰带深蹲",
    "recognition": "站于平台，由髋带接下方负重臂",
    "guide": "站稳后连接腰带，确认锁止装置，结束先放稳配重",
    "difference": "重量由髋带传入，肩部无杠或肩垫",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收大肌、小腿肌群",
    "supported": "腰带深蹲",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · hammer strength plate loaded belt squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hammer-strength-plate-loaded-belt-squat"
      }
    ]
  },
  "eq-066": {
    "reviewId": "EQ-066",
    "name": "跪姿单腿弯举机",
    "englishName": "Iso-Lateral Kneeling Leg Curl",
    "aliases": [
      "跪式腿弯举机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "跪姿单侧屈膝",
    "recognition": "单膝及躯干支撑，另一小腿抵滚垫",
    "guide": "膝对轴，垫放小腿后侧，保持髋不过度前顶",
    "difference": "支撑姿势与坐姿、双腿俯卧型不同",
    "primaryLabel": "腘绳肌群",
    "secondaryLabel": "腓肠肌",
    "supported": "跪姿单侧屈膝",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded iso lateral kneeling leg curl〔直连受限〕",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-kneeling-leg-curl"
      }
    ]
  },
  "eq-067": {
    "reviewId": "EQ-067",
    "name": "辅助北欧腿弯举机",
    "englishName": "Assisted Nordic Ham",
    "aliases": [
      "辅助北欧挺降机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "辅助北欧腿弯举或离心下放",
    "recognition": "跪垫、脚踝限位与辅助机构",
    "guide": "先依说明调足辅助，保持髋伸直并预留手部支撑",
    "difference": "小腿固定、身体移动，普通腿弯举机小腿移动",
    "primaryLabel": "腘绳肌群",
    "secondaryLabel": "臀肌与躯干肌等长稳定",
    "supported": "辅助北欧腿弯举或离心下放",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · assisted nordic ham",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/assisted-nordic-ham"
      }
    ]
  },
  "eq-068": {
    "reviewId": "EQ-068",
    "name": "臀腿挺身与反向挺身组合机",
    "englishName": "Glute Ham / Reverse Hyper Combo",
    "aliases": [
      "GHD 反向挺身组合机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "固定脚做臀腿挺身；固定躯干做反向伸髋",
    "recognition": "髋垫、脚部固定架与可供腿摆动的装置",
    "guide": "转换模式时先卸载，固定支撑后以小幅度试做",
    "difference": "反向伸髋时腿移动，罗马椅挺身时躯干移动",
    "primaryLabel": "腘绳肌、臀大肌（按模式）",
    "secondaryLabel": "竖脊肌",
    "supported": "固定脚做臀腿挺身；固定躯干做反向伸髋",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · glute ham reverse hyper combo",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/glute-ham-reverse-hyper-combo"
      }
    ]
  },
  "eq-069": {
    "reviewId": "EQ-069",
    "name": "胫骨前肌背屈机",
    "englishName": "Tibia Dorsi Flexion",
    "aliases": [
      "勾脚训练机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "负重踝背屈",
    "recognition": "脚背抵负重杆或垫，脚跟支撑",
    "guide": "让脚背接触垫，缓慢勾起及还原，不甩动",
    "difference": "提踵向下蹬，本机抬前脚掌",
    "primaryLabel": "胫骨前肌",
    "secondaryLabel": "趾长伸肌、拇长伸肌",
    "supported": "负重踝背屈",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded tibia dorsi flexion",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-tibia-dorsi-flexion"
      }
    ]
  },
  "eq-070": {
    "reviewId": "EQ-070",
    "name": "水平蹬式提踵机",
    "englishName": "Horizontal Calf",
    "aliases": [
      "水平小腿训练机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "近伸膝位水平蹬式提踵",
    "recognition": "坐姿靠背、前脚掌承力的踏板及独立负重机构",
    "guide": "脚掌前部踩实，膝保留余量，小幅试做",
    "difference": "水平推踏板，无需站姿肩部承重",
    "primaryLabel": "腓肠肌、比目鱼肌",
    "secondaryLabel": "足踝稳定肌",
    "supported": "近伸膝位水平蹬式提踵",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  "eq-071": {
    "reviewId": "EQ-071",
    "name": "奥式平板卧推架",
    "englishName": "Olympic Flat Bench",
    "aliases": [
      "一体平卧推架"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "杠铃平板卧推",
    "recognition": "平凳与双侧杠铃挂架固定成一体",
    "guide": "确认两侧挂位和保护，回架时看杠两端入钩",
    "difference": "平板训练凳自身没有承杠挂钩",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "肱三头肌、三角肌前束",
    "supported": "杠铃平板卧推",
    "sources": [
      {
        "name": "Olympic Flat Bench | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/olympic-flat-bench"
      }
    ]
  },
  "eq-072": {
    "reviewId": "EQ-072",
    "name": "奥式上斜卧推架",
    "englishName": "Olympic Incline Bench",
    "aliases": [
      "一体上斜卧推架"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "上斜杠铃卧推",
    "recognition": "倾斜背垫与后上方杠铃钩固定组合",
    "guide": "调座高，避免取杠时双肩离垫，请同伴保护",
    "difference": "角度和出杠位置与平推架不同",
    "primaryLabel": "胸大肌，锁骨部参与",
    "secondaryLabel": "三角肌前束、肱三头肌",
    "supported": "上斜杠铃卧推",
    "sources": [
      {
        "name": "Olympic Incline Bench | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/olympic-incline-bench"
      }
    ]
  },
  "eq-073": {
    "reviewId": "EQ-073",
    "name": "奥式下斜卧推架",
    "englishName": "Olympic Decline Bench",
    "aliases": [
      "一体下斜卧推架"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "下斜杠铃卧推",
    "recognition": "头低脚高的凳面、腿部固定垫和储杠钩",
    "guide": "先固定腿，确认能安全出入杠，安排保护",
    "difference": "有止滑腿垫和专用挂位，与普通可调凳不同",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "肱三头肌、三角肌前束",
    "supported": "下斜杠铃卧推",
    "sources": [
      {
        "name": "Olympic Decline Bench | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/olympic-decline-bench"
      }
    ]
  },
  "eq-074": {
    "reviewId": "EQ-074",
    "name": "开放式深蹲架",
    "englishName": "Squat Stand",
    "aliases": [
      "双立柱深蹲架"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "杠铃深蹲、前蹲、推举",
    "recognition": "开放立柱带可调挂钩，有的可另装保护臂",
    "guide": "按型号配置保护臂和固定底座，不依赖未配备的保护件",
    "difference": "区分力量笼内部横跨式保护杆与开放架外挂臂",
    "primaryLabel": "随动作；前蹲为股四头肌、臀大肌",
    "secondaryLabel": "内收肌及躯干稳定肌（前蹲）",
    "supported": "杠铃深蹲、前蹲、推举",
    "sources": [
      {
        "name": "Infinity Series Squat Stands | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-rigs-racks/squat-stands/rogue-infinity-series-squat-stands"
      }
    ]
  },
  "eq-075": {
    "reviewId": "EQ-075",
    "name": "多工位组合拉力站",
    "englishName": "Multi-Jungle",
    "aliases": [
      "多站综合训练器"
    ],
    "category": "rack",
    "reviewedCategory": "综合训练架",
    "description": "按配置下拉、低位划船、下压",
    "recognition": "中心框架向多侧布置不同滑轮、座位和配重塔",
    "guide": "先识别本工位配重塔，注意邻位人员和钢索行程",
    "difference": "多工位可分别操作，区别于同一人双手操作的龙门架",
    "primaryLabel": "依工位，分别为背阔肌、肩胛后缩肌、肱三头肌等",
    "secondaryLabel": "随动作；划船有屈肘肌参与",
    "supported": "按配置下拉、低位划船、下压",
    "sources": [
      {
        "name": "Signature Series Multi-Jungle MJ4 | Life Fitness",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/cable-machines-functional-trainers/signature-series-multi-jungle-mj4"
      }
    ]
  },
  "eq-076": {
    "reviewId": "EQ-076",
    "name": "罗马椅背伸凳",
    "englishName": "Back Extension Bench",
    "aliases": [
      "挺身凳"
    ],
    "category": "support",
    "reviewedCategory": "训练辅助凳",
    "description": "髋主导背伸凳挺身",
    "recognition": "脚部固定，斜置髋垫，躯干悬空",
    "guide": "髋折线在垫缘外，结束不把腰反弓",
    "difference": "坐姿背伸机有阻力靠垫，此凳用身体重力",
    "primaryLabel": "臀大肌、竖脊肌（稳定）",
    "secondaryLabel": "腘绳肌",
    "supported": "髋主导背伸凳挺身",
    "sources": [
      {
        "name": "Life Fitness Back Extension | Life Fitness",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/life-fitness-back-extension"
      }
    ]
  },
  "eq-077": {
    "reviewId": "EQ-077",
    "name": "杠铃片",
    "englishName": "Weight Plate / Bumper Plate",
    "aliases": [
      "配重片"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "调负荷；也可捏片静持",
    "recognition": "中心孔套入杠铃套筒，材质、孔径、外径依型号",
    "guide": "核对套筒直径，两侧均衡装片，勿将脚置于片下",
    "difference": "包胶奥片是配重片的一种；并非所有片都可摔",
    "primaryLabel": "装片无独立靶肌；捏片为指屈肌",
    "secondaryLabel": "捏握时拇指对掌肌群",
    "supported": "调负荷；也可捏片静持",
    "sources": [
      {
        "name": "# Eleiko XF Bumper Plate",
        "url": "https://media.eleiko.com/admin/download-product-sheet.aspx?articlecode=3085125-05&language=en-us&view=true#page=1"
      }
    ]
  },
  "eq-078": {
    "reviewId": "EQ-078",
    "name": "地雷管旋转底座",
    "englishName": "Landmine Attachment",
    "aliases": [
      "杠铃炮筒"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "配杠端斜推、划船和深蹲",
    "recognition": "短套管套住杠尾，底部铰接",
    "guide": "按型号固定底座，套入杠并试摆，不靠墙角卡杠",
    "difference": "底座只提供支点，需要适配杠铃",
    "primaryLabel": "斜推为三角肌前束",
    "secondaryLabel": "胸大肌、肱三头肌（斜推）",
    "supported": "配杠端斜推、划船和深蹲",
    "sources": [
      {
        "name": "Landmines | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strength-equipment/strength-training/landmines"
      }
    ]
  },
  "eq-079": {
    "reviewId": "EQ-079",
    "name": "悬挂训练带",
    "englishName": "Suspension Trainer",
    "aliases": [
      "TRX 训练带"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "悬挂划船、辅助深蹲、悬挂屈膝",
    "recognition": "锚点下垂两条可调织带，末端有握把与脚环",
    "guide": "仅用获准锚点，先垂直试拉，两带等长",
    "difference": "带长可调，负荷取决于身体角度，不靠弹性提供阻力",
    "primaryLabel": "依动作；划船为背阔肌、肩胛后缩肌",
    "secondaryLabel": "屈肘肌、核心稳定肌",
    "supported": "悬挂划船、辅助深蹲、悬挂屈膝",
    "sources": [
      {
        "name": "TRX® Suspension Trainers",
        "url": "https://www.trxtraining.com/collections/suspension-trainers"
      }
    ]
  },
  "eq-080": {
    "reviewId": "EQ-080",
    "name": "闭环弹力带",
    "englishName": "Loop Resistance Band",
    "aliases": [
      "环形阻力带"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "侧步、髋外展、肩内外旋、辅助引体（长带）",
    "recognition": "弹性闭环，长度与阻力随型号变化",
    "guide": "检查裂纹与锚点，避免回弹方向朝脸",
    "difference": "短环适合套腿，长环适合锚定或辅助引体，详核尺寸",
    "primaryLabel": "随动作；侧步为髋外展肌群",
    "secondaryLabel": "躯干稳定肌",
    "supported": "侧步、髋外展、肩内外旋、辅助引体（长带）",
    "sources": [
      {
        "name": "Resistance Bands - Strength Equipment Accessories | Rogue Fitness UK〔直连受限〕",
        "url": "https://www.roguefitness.com/gb/strength-equipment/kits-accessories/bands"
      }
    ]
  },
  "eq-081": {
    "reviewId": "EQ-081",
    "name": "战绳",
    "englishName": "Battle Rope",
    "aliases": [
      "体能训练绳"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "交替打浪、双臂落绳",
    "recognition": "长粗绳中点绕固定点，双手分别持端",
    "guide": "锚点固定、场地留空；先练低幅绳波",
    "difference": "用于传递绳波，与悬挂承重带及滑轮绳把不同",
    "primaryLabel": "肩臂肌群，随波形改变",
    "secondaryLabel": "躯干稳定肌和下肢",
    "supported": "交替打浪、双臂落绳",
    "sources": [
      {
        "name": "Rogue Conditioning Rope- 50' Power rope | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/conditioning-rope"
      }
    ]
  },
  "eq-082": {
    "reviewId": "EQ-082",
    "name": "反弹药球",
    "englishName": "Rubber Medicine Ball",
    "aliases": [
      "橡胶训练药球"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "胸前传球、向墙推球",
    "recognition": "有重量、可回弹的橡胶球",
    "guide": "只对允许投掷的墙面，先用轻球测试反弹",
    "difference": "回弹适合传接，砸地球要求不同",
    "primaryLabel": "胸大肌、三角肌前束（胸前推）",
    "secondaryLabel": "肱三头肌",
    "supported": "胸前传球、向墙推球",
    "sources": [
      {
        "name": "Rogue Rubber Medicine Ball - Black | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-rubber-medicine-ball"
      }
    ]
  },
  "eq-083": {
    "reviewId": "EQ-083",
    "name": "低反弹砸地球",
    "englishName": "Slam Ball",
    "aliases": [
      "砸球"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "过顶下砸",
    "recognition": "低回弹填充球，外壳适合重复砸地",
    "guide": "确认地面允许，等球停稳后拾取",
    "difference": "与弹性传球用药球分别识别",
    "primaryLabel": "背阔肌、腹肌群",
    "secondaryLabel": "臀腿及肩部肌群",
    "supported": "过顶下砸",
    "sources": [
      {
        "name": "Rogue Echo Slam Balls | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-echo-slam-balls?sku=IP0212-10"
      }
    ]
  },
  "eq-084": {
    "reviewId": "EQ-084",
    "name": "跳箱",
    "englishName": "Plyometric Box",
    "aliases": [
      "训练跳箱"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "跳箱、台阶踏上",
    "recognition": "箱体有宽平台，部分可翻转改变高度",
    "guide": "放稳后核对高度，双脚全掌落箱，初练走下",
    "difference": "训练凳着重支撑身体，不一定可承受跳落冲击",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "小腿肌群、躯干稳定肌",
    "supported": "跳箱、台阶踏上",
    "sources": [
      {
        "name": "Rogue Games Box - 3 in 1 Wood Plyo Box | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-games-box"
      }
    ]
  },
  "eq-085": {
    "reviewId": "EQ-085",
    "name": "健腹轮",
    "englishName": "Ab Wheel",
    "aliases": [
      "腹肌轮"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "跪姿前滚、限程前滚",
    "recognition": "中央轮轴两端有手柄",
    "guide": "先设墙面限位，腰无法保持即缩短距离",
    "difference": "与球上卷腹相比支撑面更窄，前滚力臂变长",
    "primaryLabel": "腹直肌（抗伸展）",
    "secondaryLabel": "腹斜肌、肩周稳定肌",
    "supported": "跪姿前滚、限程前滚",
    "sources": [
      {
        "name": "Black Ab Roller Wheel | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-ab-wheel"
      }
    ]
  },
  "eq-086": {
    "reviewId": "EQ-086",
    "name": "大号健身球",
    "englishName": "Exercise Ball",
    "aliases": [
      "瑞士球",
      "平衡球"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "球上屈膝、球上卷腹",
    "recognition": "大直径充气弹性球，身体或脚部可支撑其上",
    "guide": "按厂商直径、充气和承重要求使用，地面防滑",
    "difference": "区别于小而重的实心药球",
    "primaryLabel": "屈膝为腘绳肌；卷腹为腹直肌",
    "secondaryLabel": "臀大肌或腹斜肌，依动作",
    "supported": "球上屈膝、球上卷腹",
    "sources": [
      {
        "name": "Products – Page 3 – THERABAND Shop",
        "url": "https://theraband.com/collections/all?page=3"
      }
    ]
  },
  "eq-087": {
    "reviewId": "EQ-087",
    "name": "泡沫轴",
    "englishName": "Foam Roller",
    "aliases": [
      "滚筒"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "借体重滚压大腿或小腿肌腹",
    "recognition": "圆柱形泡棉，表面可光滑或有纹理",
    "guide": "先低压短行程，避开骨突与疼痛处",
    "difference": "作为滚压辅助，不列增肌动作",
    "primaryLabel": "无抗阻主肌；接触区为所滚压肌腹",
    "secondaryLabel": "支撑身体的肩臂或对侧腿",
    "supported": "借体重滚压大腿或小腿肌腹",
    "sources": [
      {
        "name": "Rogue High Density Foam Rollers | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-high-density-foam-roller"
      }
    ]
  },
  "eq-088": {
    "reviewId": "EQ-088",
    "name": "推拉雪橇",
    "englishName": "Weight Sled",
    "aliases": [
      "阻力雪橇"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "雪橇推行、向后拖行",
    "recognition": "接地滑板、推杆、配重柱，部分有拖带点",
    "guide": "核对允许地面、推杆插到底，先空载试摩擦",
    "difference": "水平阻力受负重和地面摩擦共同影响",
    "primaryLabel": "推行为股四头肌、臀大肌",
    "secondaryLabel": "小腿与躯干肌群",
    "supported": "雪橇推行、向后拖行",
    "sources": [
      {
        "name": "Rogue Dog Sled - Push/Pull Weight Training | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/dog-sled?sku=RF0554-P"
      }
    ]
  },
  "eq-089": {
    "reviewId": "EQ-089",
    "name": "卷腕器",
    "englishName": "Wrist Roller",
    "aliases": [
      "腕力卷轴"
    ],
    "category": "functional",
    "reviewedCategory": "功能训练工具",
    "description": "卷绳收重、缓慢放绳",
    "recognition": "短轴连长绳，绳端连接负荷",
    "guide": "绳头锁紧，重物下方留空，逐圈放回",
    "difference": "与哑铃屈腕相比需连续交替转轴",
    "primaryLabel": "前臂屈伸肌群，随卷绕方向改变",
    "secondaryLabel": "手指屈肌及肩部稳定肌",
    "supported": "卷绳收重、缓慢放绳",
    "sources": [
      {
        "name": "Rogue Wrist Roller - Grip Strength | Rogue Fitness UK〔直连受限〕",
        "url": "https://www.roguefitness.com/gb/rogue-wrist-roller-eu?ref_cid=5001"
      }
    ]
  },
  "eq-090": {
    "reviewId": "EQ-090",
    "name": "滑雪测功仪",
    "englishName": "SkiErg",
    "aliases": [
      "滑雪机"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "双杖式下拉、连续滑雪拉动",
    "recognition": "两条伸缩拉索接风阻飞轮，可上墙或固定底座",
    "guide": "先核对底座稳定，从小阻力熟悉回绳",
    "difference": "站立下拉，无划船机滑座和蹬腿踏板",
    "primaryLabel": "背阔肌、肱三头肌与躯干肌群",
    "secondaryLabel": "臀腿参与屈伸，依技术而变",
    "supported": "双杖式下拉、连续滑雪拉动",
    "sources": [
      {
        "name": "Concept2 SkiErg Cross-Country Ski Trainer",
        "url": "https://www.concept2.com/ergs/skierg"
      }
    ]
  },
  "eq-091": {
    "reviewId": "EQ-091",
    "name": "垂直攀爬机",
    "englishName": "VersaClimber",
    "aliases": [
      "手脚联动登山机"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "手脚交替攀爬",
    "recognition": "手柄与脚踏沿立柱上下往复",
    "guide": "握稳后踩上，先短步慢速，再逐步加幅",
    "difference": "循环楼梯机有运行的梯级，本机脚踏往复",
    "primaryLabel": "腿臀与背肩动态参与",
    "secondaryLabel": "前臂和躯干稳定肌",
    "supported": "手脚交替攀爬",
    "sources": [
      {
        "name": "VersaClimber · SRM 手册",
        "url": "https://versaclimber.com/wp-content/uploads/2023/11/SRM-Manual_2023.pdf#page=24"
      }
    ]
  },
  "eq-092": {
    "reviewId": "EQ-092",
    "name": "固定把风阻单车",
    "englishName": "BikeErg",
    "aliases": [
      "风阻骑行测功仪"
    ],
    "category": "cardio",
    "reviewedCategory": "有氧设备",
    "description": "坐姿风阻骑行",
    "recognition": "脚踏驱动风扇，车把固定",
    "guide": "调座高和把位，先轻踏，停稳再下车",
    "difference": "现有风阻单车把手可推拉，本款无手臂联动",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "小腿、腘绳肌",
    "supported": "坐姿风阻骑行",
    "sources": [
      {
        "name": "Concept2 BikeErg - Exercise Bike",
        "url": "https://www.concept2.com/ergs/bikeerg"
      }
    ]
  },
  "eq-093": {
    "reviewId": "EQ-093",
    "name": "独立臂下斜推胸机",
    "englishName": "Iso-Lateral Decline Chest Press",
    "aliases": [
      "下斜器械推胸机"
    ],
    "category": "machine",
    "reviewedCategory": "胸部固定力量",
    "description": "器械下斜推胸、单侧推胸",
    "recognition": "靠垫配分侧装片摇臂，把手沿相对躯干前下方移动",
    "guide": "调座使起始把位与机身图一致，先试空臂，握稳再缓推缓回",
    "difference": "与卧推架自由杠路径不同，左右负荷可独立",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "三角肌前束、肱三头肌",
    "supported": "器械下斜推胸、单侧推胸",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · iso lateral decline chest press",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/iso-lateral-decline-chest-press"
      }
    ]
  },
  "eq-094": {
    "reviewId": "EQ-094",
    "name": "专用后束飞鸟机",
    "englishName": "Back Deltoids",
    "aliases": [
      "后肩机"
    ],
    "category": "machine",
    "reviewedCategory": "肩部固定力量",
    "description": "器械反向飞鸟",
    "recognition": "胸前支撑配独立杠杆，肩部水平展开",
    "guide": "调座使肩与握把高度相宜，贴垫展开再缓回",
    "difference": "单功能后肩结构，与可换起点的夹胸后肩双模式分辨",
    "primaryLabel": "三角肌后束",
    "secondaryLabel": "菱形肌、斜方肌中部",
    "supported": "器械反向飞鸟",
    "sources": [
      {
        "name": "Back Deltoids | Rear deltoid training | Panatta〔直连受限〕",
        "url": "https://www.panattasport.com/en/free-weight-special/back-deltoids/"
      }
    ]
  },
  "eq-095": {
    "reviewId": "EQ-095",
    "name": "独立臂胸托划船机",
    "englishName": "Iso-Lateral Row",
    "aliases": [
      "分动式划船机"
    ],
    "category": "machine",
    "reviewedCategory": "背部固定力量",
    "description": "单侧或双侧胸托划船",
    "recognition": "左右负重臂可分别装片及运动，胸部受垫支撑",
    "guide": "胸贴垫后握把，使用单臂时保持躯干朝前",
    "difference": "是已有胸托划船机的结构子型；分别识别左右臂是否联动",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中部",
    "secondaryLabel": "肱二头肌、三角肌后束",
    "supported": "单侧或双侧胸托划船",
    "sources": [
      {
        "name": "Plate Loaded Iso-Lateral Row | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-row"
      }
    ]
  },
  "eq-096": {
    "reviewId": "EQ-096",
    "name": "安全深蹲杠",
    "englishName": "Safety Squat Bar",
    "aliases": [
      "安全杠",
      "SSB"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "安全杠深蹲",
    "recognition": "中央有肩垫和前握把，负重套筒相对肩部偏置",
    "guide": "核对架宽和挂点，先空杠试重心；肩垫不压颈部",
    "difference": "握把位置和偏置负重区别于标准直杠",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收大肌、躯干伸肌",
    "supported": "安全杠深蹲",
    "sources": [
      {
        "name": "SB-1 - Rogue Safety Squat Bar - 70LB | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/sb-1-rogue-safety-squat-bar"
      }
    ]
  },
  "eq-097": {
    "reviewId": "EQ-097",
    "name": "多握位框形卧推杠",
    "englishName": "Multi-Grip Bar",
    "aliases": [
      "瑞士杠",
      "橄榄球杠"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "中立握卧推、划船",
    "recognition": "矩形框内布置多个平行或倾斜把手",
    "guide": "先测试空杠出架空间，对称选把并使用保护",
    "difference": "两手握在框中，不像六角硬拉杠由人站入框内",
    "primaryLabel": "卧推为胸大肌；划船为背阔肌与肩胛后缩肌",
    "secondaryLabel": "卧推有肱三头肌，划船有屈肘肌",
    "supported": "中立握卧推、划船",
    "sources": [
      {
        "name": "Multi Grip Barbells | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/weightlifting-bars-plates/barbells/specialty-barbells/multi-grip-barbells"
      }
    ]
  },
  "eq-098": {
    "reviewId": "EQ-098",
    "name": "负重训练沙袋",
    "englishName": "Strongman Sandbag",
    "aliases": [
      "大力士沙袋"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "抱袋起立、胸前抱袋行走",
    "recognition": "柔性外袋内填沙，整体作为自由负重移动",
    "guide": "检查封口，先轻袋练习从地面抱起，勿超装",
    "difference": "无固定握杆；无把款需环抱",
    "primaryLabel": "起立时股四头肌、臀大肌",
    "secondaryLabel": "上背、屈肘与躯干稳定肌",
    "supported": "抱袋起立、胸前抱袋行走",
    "sources": [
      {
        "name": "Strongman Sandbags | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strongman/sandbags-stone-molds/strongman-sandbags"
      }
    ]
  },
  "eq-099": {
    "reviewId": "EQ-099",
    "name": "农夫行走把",
    "englishName": "Farmer’s Walk Handles",
    "aliases": [
      "农夫杠"
    ],
    "category": "free-weight",
    "reviewedCategory": "自由重量",
    "description": "双侧负重行走",
    "recognition": "左右分离的长形负重架，各有单手提握点",
    "guide": "左右装片对称，预留转身及放下器材的空间",
    "difference": "杠在两侧可各自摇摆，区别于单框六角杠",
    "primaryLabel": "握持肌、斜方肌、步行中的臀肌",
    "secondaryLabel": "腹斜肌、股四头肌及小腿",
    "supported": "双侧负重行走",
    "sources": [
      {
        "name": "Rogue Farmers Walk Handles Options - Hybrid Athletics | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strongman/logs-axles-handles/farmers-walk"
      }
    ]
  },
  "eq-100": {
    "reviewId": "EQ-100",
    "name": "杠铃锁扣",
    "englishName": "Barbell Collar",
    "aliases": [
      "卡箍",
      "杠铃卡"
    ],
    "category": "attachment",
    "reviewedCategory": "器械附件",
    "description": "固定配重",
    "recognition": "套在配重片外侧的锁紧环",
    "guide": "配合套筒规格，锁紧后轻拉确认，卸片前再解锁",
    "difference": "只固定配重片，不能承托杠铃或替代训练架保护杆",
    "primaryLabel": "无独立训练靶肌",
    "secondaryLabel": "无独立辅助肌",
    "supported": "固定配重，配合深蹲、硬拉等",
    "sources": [
      {
        "name": "Rogue HG Collars - Lock-On Barbell Collars | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/weightlifting-bars-plates/collars/hg-collars"
      }
    ]
  },
  "eq-101": {
    "reviewId": "EQ-101",
    "name": "双向斜轨哈克深蹲机",
    "englishName": "Hack / Reverse Hack Squat",
    "aliases": [
      "反向哈克深蹲机"
    ],
    "category": "machine",
    "reviewedCategory": "腿臀固定力量",
    "description": "依原厂图做哈克深蹲、反向哈克深蹲",
    "recognition": "斜向直线滑车、肩垫、大踏板；标明支持正反两种位置",
    "guide": "先按机身图确认面向、踏板档和脱钩方向，取空载可控行程；锁止后离机",
    "difference": "与绕支点运动的反向 V 型机区分；普通哈克机能否反向使用要查型号",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收大肌、躯干稳定肌",
    "supported": "依原厂图做哈克深蹲、反向哈克深蹲",
    "sources": [
      {
        "name": "Sport Aretusa · Beta",
        "url": "https://sportaretusa.it/en/equipment/lower-part/hack-squat-reverse-squat-machine-beta"
      }
    ]
  }
};
