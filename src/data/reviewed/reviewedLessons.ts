import type { ReviewedLesson } from './types';

// 由 scripts/reviewed-catalog/import.py 按已确认编号生成。
export const reviewedLessons: ReviewedLesson[] = [
  {
    "id": "ex-070",
    "reviewId": "EX-070",
    "classification": "胸部 · 水平推",
    "name": "杠铃平板卧推",
    "aliases": [
      "Bench Press",
      "平板卧推"
    ],
    "group": "chest",
    "options": [
      [
        "eq-071"
      ],
      [
        "olympic-bar",
        "eq-097"
      ]
    ],
    "required": "平卧推架、杠铃",
    "primaryLabel": "胸大肌、三角肌前束",
    "secondaryLabel": "肱三头肌",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "delt-anterior",
      "pec-abdominal"
    ],
    "secondary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "水平推，肩水平内收、肘伸",
    "start": "仰卧，双脚踩稳，肩胛贴凳，眼在杠下",
    "steps": [
      "握稳后移杠至肩上",
      "降向胸骨附近，再沿可控路线推起",
      "移回双钩并确认挂稳"
    ],
    "safety": "设置保护杆或安排保护者",
    "mistake": "杠弹胸、臀部离凳",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · bench press",
        "url": "https://www.strengthlog.com/bench-press/"
      },
      {
        "name": "The National Strength and Conditioning Association’s (NSCA)〔直连受限〕",
        "url": "https://www.nsca.com/contentassets/116c55d64e1343d2b264e05aaf158a91/basics_of_strength_and_conditioning_manual.pdf#page=55"
      }
    ]
  },
  {
    "id": "ex-071",
    "reviewId": "EX-071",
    "classification": "胸部 · 闭链水平推",
    "name": "标准俯卧撑",
    "aliases": [
      "Push Up",
      "掌上压"
    ],
    "group": "chest",
    "options": [],
    "required": "自重、地面",
    "primaryLabel": "胸大肌、三角肌前束",
    "secondaryLabel": "肱三头肌、腹肌（躯干稳定）",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "delt-anterior",
      "pec-abdominal"
    ],
    "secondary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "闭链水平推，肘屈伸",
    "start": "双手略宽于肩，脚尖撑地，头至脚跟一线",
    "steps": [
      "屈肘让胸和髋同步下降",
      "手掌推地回到直臂支撑"
    ],
    "safety": "撑不稳可垫高手部降低难度",
    "mistake": "头先探、腰下沉",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · push up",
        "url": "https://www.strengthlog.com/push-up/"
      },
      {
        "name": "Push-Ups | Exercise Library | ACE〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/41/push-up/"
      }
    ]
  },
  {
    "id": "ex-072",
    "reviewId": "EX-072",
    "classification": "胸部 · 水平推",
    "name": "哑铃地板卧推",
    "aliases": [
      "Dumbbell Floor Press",
      "哑铃地推"
    ],
    "group": "chest",
    "options": [
      [
        "dumbbells",
        "adjustable-dumbbells"
      ],
      [
        "exercise-mat"
      ]
    ],
    "required": "哑铃、地垫",
    "primaryLabel": "胸大肌、三角肌前束",
    "secondaryLabel": "肱三头肌",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "delt-anterior",
      "pec-abdominal"
    ],
    "secondary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "水平推，地面限制肩伸幅度",
    "start": "仰卧屈膝，哑铃置于胸两侧上方",
    "steps": [
      "屈肘至上臂轻触地",
      "停稳后推回肩上",
      "结束时收拢哑铃坐起"
    ],
    "safety": "用可安全带入和放下的重量",
    "mistake": "肘撞地、腕向后折",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · dumbbell floor press",
        "url": "https://www.strengthlog.com/dumbbell-floor-press/"
      }
    ]
  },
  {
    "id": "ex-073",
    "reviewId": "EX-073",
    "classification": "胸部 · 下斜水平推",
    "name": "杠铃下斜卧推",
    "aliases": [
      "Decline Bench Press",
      "下斜杠铃推胸"
    ],
    "group": "chest",
    "options": [
      [
        "eq-073"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "带固定腿垫的下斜卧推架、杠铃",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "肱三头肌、三角肌前束；胸肋部与其他区域的相对贡献待核实",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "pec-abdominal"
    ],
    "secondary": [
      "delt-anterior",
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "下斜水平推，肩水平内收、肘伸",
    "start": "固定腿部、上背贴垫，请同伴协助出杠",
    "steps": [
      "降向胸下部舒适位置",
      "推回肩上",
      "确认杠已挂稳再解开腿部固定"
    ],
    "safety": "先确认腿垫和挂钩位置，全程有人保护",
    "mistake": "滑向头端、杠向颈部漂移",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · decline bench press",
        "url": "https://www.strengthlog.com/decline-bench-press/"
      }
    ]
  },
  {
    "id": "ex-074",
    "reviewId": "EX-074",
    "classification": "胸部 · 水平推",
    "name": "站姿双绳索推胸",
    "aliases": [
      "Cable Chest Press",
      "滑轮胸推"
    ],
    "group": "chest",
    "options": [
      [
        "cable-station"
      ],
      [
        "eq-051"
      ]
    ],
    "required": "龙门架、两个单手把",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "三角肌前束、肱三头肌",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "pec-abdominal"
    ],
    "secondary": [
      "delt-anterior",
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "水平推，伴明显伸肘",
    "start": "双手握把向前迈步，分腿站稳，屈肘",
    "steps": [
      "从胸侧向前推至双手接近",
      "慢慢收肘回到胸侧",
      "退回放稳配重"
    ],
    "safety": "先确认两侧扣具和站位",
    "mistake": "做成直臂夹胸、后脚打滑",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · cable chest press",
        "url": "https://www.strengthlog.com/cable-chest-press/"
      }
    ]
  },
  {
    "id": "ex-075",
    "reviewId": "EX-075",
    "classification": "背部 · 水平拉",
    "name": "俯身杠铃划船",
    "aliases": [
      "Barbell Row",
      "杠铃划船"
    ],
    "group": "back",
    "options": [
      [
        "olympic-bar",
        "eq-097"
      ]
    ],
    "required": "可装片杠铃",
    "primaryLabel": "背阔肌、斜方肌中部、三角肌后束",
    "secondaryLabel": "屈肘肌群、前臂握持肌、竖脊肌（等长）",
    "primary": [
      "delt-posterior",
      "lats",
      "trap-middle"
    ],
    "secondary": [
      "erectors",
      "biceps",
      "brachialis",
      "wrist-flexors"
    ],
    "movement": "水平拉，肩伸、肘屈、肩胛后缩",
    "start": "握杠站立，微屈膝折髋，上身倾斜",
    "steps": [
      "保持躯干角度，拉杠向上腹",
      "伸肘缓降",
      "站起后放稳杠"
    ],
    "safety": "若躯干难以固定，减重",
    "mistake": "猛挺腰借力",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · barbell row",
        "url": "https://www.strengthlog.com/barbell-row/"
      }
    ]
  },
  {
    "id": "ex-076",
    "reviewId": "EX-076",
    "classification": "背部 · 闭链水平拉",
    "name": "固定横杆反向划船",
    "aliases": [
      "Inverted Row",
      "澳式引体"
    ],
    "group": "back",
    "options": [
      [
        "smith-machine"
      ]
    ],
    "required": "锁定横杆或固定低杠",
    "primaryLabel": "背阔肌、斜方肌中部、三角肌后束",
    "secondaryLabel": "肱二头肌、前臂握持肌、肩袖",
    "primary": [
      "delt-posterior",
      "lats",
      "trap-middle"
    ],
    "secondary": [
      "biceps",
      "wrist-flexors"
    ],
    "movement": "闭链水平拉，肩伸、肘屈",
    "start": "仰身在低杠下，双手握稳、脚跟着地",
    "steps": [
      "把胸拉向横杆",
      "在身体仍成直线时慢慢下放"
    ],
    "safety": "先检验横杆不会滚动或脱钩",
    "mistake": "髋先挺起、颈部前伸",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · inverted row",
        "url": "https://www.strengthlog.com/inverted-row/"
      }
    ]
  },
  {
    "id": "ex-077",
    "reviewId": "EX-077",
    "classification": "背部 · 水平拉",
    "name": "俯身 T 杠划船",
    "aliases": [
      "T Bar Row",
      "杠端划船"
    ],
    "group": "back",
    "options": [
      [
        "eq-055"
      ]
    ],
    "required": "有踏板的无胸托 T 杠划船器",
    "primaryLabel": "背阔肌、斜方肌中部、三角肌后束",
    "secondaryLabel": "肱二头肌、前臂屈肌、竖脊肌（无胸托时）",
    "primary": [
      "delt-posterior",
      "lats",
      "trap-middle"
    ],
    "secondary": [
      "erectors",
      "biceps",
      "wrist-flexors"
    ],
    "movement": "水平拉，肩伸、肘屈",
    "start": "跨站踏板，折髋握把，膝微屈",
    "steps": [
      "向躯干拉把",
      "保持背部位置缓降",
      "放稳杠端再下踏板"
    ],
    "safety": "胸托机型须另核踏板和下放范围",
    "mistake": "借腿弹起、下背反复屈伸",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · t bar row",
        "url": "https://www.strengthlog.com/t-bar-row/"
      }
    ]
  },
  {
    "id": "ex-078",
    "reviewId": "EX-078",
    "classification": "背部 · 肩胛下沉",
    "name": "悬垂肩胛引体",
    "aliases": [
      "Scap Pull Up",
      "直臂肩胛下拉"
    ],
    "group": "back",
    "options": [
      [
        "pullup-station"
      ]
    ],
    "required": "引体架",
    "primaryLabel": "肩胛下沉及后缩肌群；具体主肌排序待核实",
    "secondaryLabel": "肩袖与前臂握持肌；来源将二者列为主要，和肩胛运动的功能分类有别",
    "primary": [
      "rhomboids",
      "trap-middle"
    ],
    "secondary": [
      "wrist-flexors"
    ],
    "movement": "肩胛下沉，肘近伸直",
    "start": "踩台握杠后悬垂，身体稳定",
    "steps": [
      "保持肘角，使肩远离耳朵并让躯干稍抬高",
      "缓慢回到悬垂，再踩台下杠"
    ],
    "safety": "肩在悬垂位不适即停止",
    "mistake": "屈肘做成引体、摆腿",
    "breathing": "肩胛活动时持续换气，以能保持控制的节奏为准。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · scap pull up",
        "url": "https://www.strengthlog.com/scap-pull-up/"
      }
    ]
  },
  {
    "id": "ex-079",
    "reviewId": "EX-079",
    "classification": "背部 · 髋铰链",
    "name": "罗马椅髋伸展",
    "aliases": [
      "Back Extension",
      "背伸凳挺身"
    ],
    "group": "back",
    "options": [
      [
        "eq-076"
      ]
    ],
    "required": "背伸凳",
    "primaryLabel": "臀大肌、下背伸肌群（维持躯干）",
    "secondaryLabel": "腘绳肌",
    "primary": [
      "erectors",
      "glute-max"
    ],
    "secondary": [
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "movement": "髋铰链，脊柱以稳定为主",
    "start": "调整髋垫到大腿近端，双脚固定",
    "steps": [
      "由髋折叠向下",
      "伸髋到身体成直线",
      "逐次控制回落"
    ],
    "safety": "先检验脚跟固定及髋垫高度",
    "mistake": "顶端把腰折向后",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · back extension",
        "url": "https://www.strengthlog.com/back-extension/"
      }
    ]
  },
  {
    "id": "ex-080",
    "reviewId": "EX-080",
    "classification": "肩部 · 斜向推",
    "name": "单臂地雷管推举",
    "aliases": [
      "One Arm Landmine Press",
      "杠端斜推"
    ],
    "group": "shoulders",
    "options": [
      [
        "eq-078"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "地雷管底座、杠铃",
    "primaryLabel": "三角肌前束",
    "secondaryLabel": "肱三头肌、胸大肌",
    "primary": [
      "delt-anterior"
    ],
    "secondary": [
      "pec-sternocostal",
      "pec-clavicular",
      "triceps-long",
      "triceps-medial",
      "triceps-lateral",
      "pec-abdominal"
    ],
    "movement": "斜向推，肩屈、肘伸",
    "start": "将杠尾固定，单手托住杠端于同侧肩前",
    "steps": [
      "沿杠端弧线推向前上方",
      "慢慢收回至肩前，换侧"
    ],
    "safety": "确认底座锚定且前方无人",
    "mistake": "转腰甩杠",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · one arm landmine press",
        "url": "https://www.strengthlog.com/one-arm-landmine-press/"
      }
    ]
  },
  {
    "id": "ex-081",
    "reviewId": "EX-081",
    "classification": "肩部 · 盂肱关节外旋",
    "name": "侧卧哑铃肩外旋",
    "aliases": [
      "Lying Dumbbell External Shoulder Rotation",
      "侧卧外旋"
    ],
    "group": "shoulders",
    "options": [
      [
        "dumbbells",
        "adjustable-dumbbells"
      ],
      [
        "exercise-mat"
      ]
    ],
    "required": "轻哑铃、垫",
    "primaryLabel": "肩袖外旋肌，主要为冈下肌和小圆肌",
    "secondaryLabel": "三角肌后束可协同；相对贡献随臂位变化",
    "primary": [
      "cuff-external"
    ],
    "secondary": [
      "delt-posterior"
    ],
    "movement": "盂肱关节外旋",
    "start": "侧卧，上侧肘屈约直角并贴身",
    "steps": [
      "上臂不动，前臂向上转",
      "在肩舒适范围停住，再慢慢转回"
    ],
    "safety": "极轻负荷起步，不追求垂直高度",
    "mistake": "肘离身、躯干后滚",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · lying dumbbell external shoulder rotation",
        "url": "https://www.strengthlog.com/lying-dumbbell-external-shoulder-rotation/"
      },
      {
        "name": "AAOS — American Academy of Orthopaedic Surgeons",
        "url": "https://www.orthoinfo.org/globalassets/pdfs/rotator-cuff-and-shoulder-conditioning-program-2026.pdf#page=10"
      }
    ]
  },
  {
    "id": "ex-082",
    "reviewId": "EX-082",
    "classification": "肩部 · 盂肱关节内旋",
    "name": "弹力带肩内旋",
    "aliases": [
      "Band Internal Shoulder Rotation",
      "抗阻内旋"
    ],
    "group": "shoulders",
    "options": [
      [
        "eq-080"
      ]
    ],
    "required": "弹力带、固定点",
    "primaryLabel": "肩胛下肌（肩袖内旋）",
    "secondaryLabel": "胸大肌、背阔肌等内旋协同肌；贡献次序待核实",
    "primary": [
      "subscapularis"
    ],
    "secondary": [
      "pec-sternocostal",
      "pec-clavicular",
      "lats",
      "pec-abdominal"
    ],
    "movement": "盂肱关节内旋",
    "start": "侧对肘高固定点，近侧手握带，肘屈曲贴身",
    "steps": [
      "前臂转向腹前",
      "保持肘位置慢慢回转"
    ],
    "safety": "检查固定点和带面",
    "mistake": "整个身体转向固定点",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · band internal shoulder rotation",
        "url": "https://www.strengthlog.com/band-internal-shoulder-rotation/"
      }
    ]
  },
  {
    "id": "ex-083",
    "reviewId": "EX-083",
    "classification": "肩部 · 肩水平外展",
    "name": "交叉绳索反向飞鸟",
    "aliases": [
      "Reverse Cable Fly",
      "滑轮后束飞鸟"
    ],
    "group": "shoulders",
    "options": [
      [
        "cable-station"
      ],
      [
        "eq-051"
      ]
    ],
    "required": "龙门架、双把",
    "primaryLabel": "三角肌后束、肩袖后侧肌群",
    "secondaryLabel": "斜方肌中部、菱形肌参与肩胛控制",
    "primary": [
      "delt-posterior",
      "cuff-external"
    ],
    "secondary": [
      "rhomboids",
      "trap-middle"
    ],
    "movement": "肩水平外展",
    "start": "两手交叉握对侧高位把手，肘微弯",
    "steps": [
      "双臂从身前向外展开",
      "减速并回到起点"
    ],
    "safety": "从小配重开始，防止交叉钢索磨蹭",
    "mistake": "拉成屈肘划船",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · reverse cable fly",
        "url": "https://www.strengthlog.com/reverse-cable-fly/"
      }
    ]
  },
  {
    "id": "ex-084",
    "reviewId": "EX-084",
    "classification": "肩部 · 肩屈曲",
    "name": "哑铃前平举",
    "aliases": [
      "Dumbbell Front Raise",
      "哑铃前举"
    ],
    "group": "shoulders",
    "options": [
      [
        "dumbbells",
        "adjustable-dumbbells"
      ]
    ],
    "required": "哑铃",
    "primaryLabel": "三角肌前束",
    "secondaryLabel": "三角肌中束",
    "primary": [
      "delt-anterior"
    ],
    "secondary": [
      "delt-middle"
    ],
    "movement": "肩屈曲",
    "start": "站稳，哑铃置于大腿前，肘微屈",
    "steps": [
      "向前抬至肩高附近，再缓慢下降"
    ],
    "safety": "肩有挤压感时缩小幅度",
    "mistake": "身体后仰、耸肩",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · dumbbell front raise",
        "url": "https://www.strengthlog.com/dumbbell-front-raise/"
      }
    ]
  },
  {
    "id": "ex-085",
    "reviewId": "EX-085",
    "classification": "手臂 · 支撑屈肘",
    "name": "坐姿集中弯举",
    "aliases": [
      "Concentration Curl",
      "集中弯举"
    ],
    "group": "biceps",
    "options": [
      [
        "dumbbells",
        "adjustable-dumbbells"
      ],
      [
        "flat-bench"
      ]
    ],
    "required": "哑铃、平凳",
    "primaryLabel": "肱二头肌",
    "secondaryLabel": "肱肌、前臂握持肌",
    "primary": [
      "biceps"
    ],
    "secondary": [
      "brachialis",
      "wrist-flexors"
    ],
    "movement": "支撑屈肘",
    "start": "坐稳，一侧上臂靠大腿内侧",
    "steps": [
      "从近伸肘位置弯举",
      "上臂保持接触",
      "缓降再换手"
    ],
    "safety": "避免肘尖直接顶压大腿",
    "mistake": "扭腰提铃",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · concentration curl",
        "url": "https://www.strengthlog.com/concentration-curl/"
      }
    ]
  },
  {
    "id": "ex-086",
    "reviewId": "EX-086",
    "classification": "手臂 · 肩略伸位屈肘",
    "name": "上斜凳哑铃弯举",
    "aliases": [
      "Incline Dumbbell Curl",
      "斜板哑铃弯举"
    ],
    "group": "biceps",
    "options": [
      [
        "adjustable-bench"
      ],
      [
        "dumbbells",
        "adjustable-dumbbells"
      ]
    ],
    "required": "可调凳、哑铃",
    "primaryLabel": "肱二头肌",
    "secondaryLabel": "肱肌、前臂屈肌群",
    "primary": [
      "biceps"
    ],
    "secondary": [
      "brachialis",
      "wrist-flexors"
    ],
    "movement": "肩略伸位屈肘",
    "start": "靠背锁住，仰靠，双臂自然下垂",
    "steps": [
      "屈肘抬铃",
      "上臂不前摆，缓慢伸肘"
    ],
    "safety": "肩前不适时减小靠背后倾",
    "mistake": "肩膀前卷、身体滑动",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · incline dumbbell curl",
        "url": "https://www.strengthlog.com/incline-dumbbell-curl/"
      }
    ]
  },
  {
    "id": "ex-087",
    "reviewId": "EX-087",
    "classification": "手臂 · 上臂抬起位伸肘",
    "name": "仰卧杠铃臂屈伸",
    "aliases": [
      "Barbell Lying Triceps Extension",
      "卧式臂屈伸"
    ],
    "group": "triceps",
    "options": [
      [
        "flat-bench"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "平凳、杠铃",
    "primaryLabel": "肱三头肌三头共同伸肘",
    "secondaryLabel": "前臂握持肌及肩部稳定肌；长头相对贡献待核实",
    "primary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "secondary": [
      "wrist-flexors"
    ],
    "movement": "上臂抬起位伸肘",
    "start": "躺稳持轻杠于肩上方",
    "steps": [
      "屈肘让杠移近头后",
      "保持肘间距，再伸肘复位"
    ],
    "safety": "开始先请人递接杠，留足头后空间",
    "mistake": "杠落向面部、肘外翻",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · barbell lying triceps extension",
        "url": "https://www.strengthlog.com/barbell-lying-triceps-extension/"
      }
    ]
  },
  {
    "id": "ex-088",
    "reviewId": "EX-088",
    "classification": "手臂 · 前臂旋前位屈肘",
    "name": "正握反向杠铃弯举",
    "aliases": [
      "Reverse Barbell Curl",
      "反握弯举（掌心向下）"
    ],
    "group": "forearms",
    "options": [
      [
        "fixed-barbell",
        "olympic-bar"
      ]
    ],
    "required": "直杠",
    "primaryLabel": "屈肘肌群（肱肌、肱二头肌、肱桡肌）",
    "secondaryLabel": "前臂肌群稳定腕关节；旋前握的主次排序待核实",
    "primary": [
      "biceps",
      "brachialis",
      "brachioradialis"
    ],
    "secondary": [],
    "movement": "前臂旋前位屈肘",
    "start": "掌心向下握杠，腕中立",
    "steps": [
      "上臂靠近身体，弯肘提杠",
      "缓降至起点"
    ],
    "safety": "握力受限时先用轻杠",
    "mistake": "伸腕甩杠",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · reverse barbell curl",
        "url": "https://www.strengthlog.com/reverse-barbell-curl/"
      }
    ]
  },
  {
    "id": "ex-089",
    "reviewId": "EX-089",
    "classification": "手臂 · 拇指对指、手指屈曲等长",
    "name": "杠铃片捏握",
    "aliases": [
      "Plate Pinch",
      "捏片静持"
    ],
    "group": "forearms",
    "options": [
      [
        "eq-077"
      ]
    ],
    "required": "杠铃片",
    "primaryLabel": "前臂指屈肌群、拇指捏握肌群",
    "secondaryLabel": "腕部稳定肌",
    "primary": [
      "wrist-flexors"
    ],
    "secondary": [],
    "movement": "拇指对指、手指屈曲等长",
    "start": "站稳，以拇指与其余手指夹住片缘",
    "steps": [
      "轻提离开支撑面，保持片稳定",
      "可控放下再松手"
    ],
    "safety": "重片下方远离脚趾",
    "mistake": "把手指勾入孔内",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · plate pinch",
        "url": "https://www.strengthlog.com/plate-pinch/"
      }
    ]
  },
  {
    "id": "ex-090",
    "reviewId": "EX-090",
    "classification": "手臂 · 交替屈伸腕及握持",
    "name": "卷腕器收绳",
    "aliases": [
      "Wrist Roller",
      "腕力卷轴"
    ],
    "group": "forearms",
    "options": [
      [
        "eq-089"
      ],
      [
        "eq-077"
      ]
    ],
    "required": "卷腕器、悬挂配重",
    "primaryLabel": "前臂屈肌与伸肌群（随卷绕方向）",
    "secondaryLabel": "指屈肌、肩部静力支撑肌",
    "primary": [
      "wrist-flexors",
      "wrist-extensors"
    ],
    "secondary": [],
    "movement": "交替屈伸腕及握持",
    "start": "双手持水平轴，负重绳自然下垂",
    "steps": [
      "交替转腕卷起重物",
      "反向逐圈放回"
    ],
    "safety": "从很轻的配重开始，脚避开重物",
    "mistake": "靠摆臂抬配重、松手放绳",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · wrist roller",
        "url": "https://www.strengthlog.com/wrist-roller/"
      }
    ]
  },
  {
    "id": "ex-091",
    "reviewId": "EX-091",
    "classification": "腹部与核心 · 脊柱屈曲",
    "name": "跪姿绳索卷腹",
    "aliases": [
      "Cable Crunch",
      "高位滑轮卷腹"
    ],
    "group": "core",
    "options": [
      [
        "cable-column",
        "cable-station"
      ],
      [
        "eq-050"
      ],
      [
        "exercise-mat"
      ]
    ],
    "required": "高滑轮、绳把、跪垫",
    "primaryLabel": "腹直肌",
    "secondaryLabel": "腹内、外斜肌",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "internal-oblique",
      "external-oblique"
    ],
    "movement": "脊柱屈曲",
    "start": "面向滑轮跪稳，绳端置于头两侧",
    "steps": [
      "让肋骨向骨盆靠近，卷曲躯干",
      "控制伸展回起点"
    ],
    "safety": "绳端不压颈",
    "mistake": "坐向脚跟、用手拉头",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · cable crunch",
        "url": "https://www.strengthlog.com/cable-crunch/"
      }
    ]
  },
  {
    "id": "ex-092",
    "reviewId": "EX-092",
    "classification": "腹部与核心 · 屈髋、骨盆后倾",
    "name": "悬垂屈膝举腿",
    "aliases": [
      "Hanging Knee Raise",
      "悬垂举膝"
    ],
    "group": "core",
    "options": [
      [
        "pullup-station"
      ]
    ],
    "required": "引体架",
    "primaryLabel": "腹直肌、髋屈肌群",
    "secondaryLabel": "腹斜肌；骨盆后倾幅度影响腹肌作用",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "external-oblique",
      "internal-oblique"
    ],
    "movement": "屈髋、骨盆后倾",
    "start": "踏台握杠，悬垂后先止摆",
    "steps": [
      "弯膝向前上方抬起并轻卷骨盆",
      "慢放至垂直后再重复"
    ],
    "safety": "握不牢时踩回台面",
    "mistake": "摆荡借力、只有甩腿",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · hanging knee raise",
        "url": "https://www.strengthlog.com/hanging-knee-raise/"
      }
    ]
  },
  {
    "id": "ex-093",
    "reviewId": "EX-093",
    "classification": "腹部与核心 · 抗腰椎伸展",
    "name": "跪姿健腹轮前滚",
    "aliases": [
      "Kneeling Ab Wheel Roll Out",
      "跪姿滚轮"
    ],
    "group": "core",
    "options": [
      [
        "eq-085"
      ],
      [
        "exercise-mat"
      ]
    ],
    "required": "健腹轮、跪垫",
    "primaryLabel": "腹直肌（等长抗伸展）",
    "secondaryLabel": "腹斜肌、肩周稳定肌",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "external-oblique",
      "internal-oblique"
    ],
    "movement": "抗腰椎伸展，肩屈伸",
    "start": "双膝跪稳，握住轮轴，轮在肩下",
    "steps": [
      "慢慢向前滚至仍能稳住腰的位置",
      "拉回膝前"
    ],
    "safety": "先用近墙限位缩短行程",
    "mistake": "塌腰、用力猛拉",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · kneeling ab wheel roll out",
        "url": "https://www.strengthlog.com/kneeling-ab-wheel-roll-out/"
      }
    ]
  },
  {
    "id": "ex-094",
    "reviewId": "EX-094",
    "classification": "腹部与核心 · 水平旋转",
    "name": "站姿水平绳索转体",
    "aliases": [
      "Horizontal Wood Chop With Cable",
      "水平伐木"
    ],
    "group": "core",
    "options": [
      [
        "cable-column",
        "cable-station"
      ],
      [
        "eq-051"
      ]
    ],
    "required": "滑轮、单手把",
    "primaryLabel": "腹外斜肌、对侧腹内斜肌（随方向互换）",
    "secondaryLabel": "臀肌和肩周稳定肌；腹横肌的相对贡献待核实",
    "primary": [
      "external-oblique",
      "internal-oblique"
    ],
    "secondary": [],
    "movement": "水平旋转，髋与胸椎协调",
    "start": "侧向肩高固定点，两手握把于近侧",
    "steps": [
      "在稳定站姿中转向另一侧",
      "控制回程，再换边"
    ],
    "safety": "允许脚随髋部转动",
    "mistake": "双臂甩动或固定膝盖硬拧",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · horizontal wood chop with cable",
        "url": "https://www.strengthlog.com/horizontal-wood-chop-with-cable/"
      }
    ]
  },
  {
    "id": "ex-095",
    "reviewId": "EX-095",
    "classification": "腹部与核心 · 躯干抗旋转、单手支撑",
    "name": "高位平板交替拍肩",
    "aliases": [
      "Plank With Shoulder Taps",
      "支撑触肩"
    ],
    "group": "core",
    "options": [],
    "required": "自重、地面",
    "primaryLabel": "腹直肌、腹斜肌（稳定）",
    "secondaryLabel": "前锯肌、肩袖；腹横肌参与程度待核实",
    "primary": [
      "rectus-abdominis",
      "external-oblique",
      "internal-oblique"
    ],
    "secondary": [],
    "movement": "躯干抗旋转、单手支撑",
    "start": "双手在肩下方，双脚适当分开",
    "steps": [
      "一手轻触对侧肩并放回",
      "两侧交替，保持骨盆平稳"
    ],
    "safety": "可先用高台支撑减负",
    "mistake": "髋左右摆动",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · plank with shoulder taps",
        "url": "https://www.strengthlog.com/plank-with-shoulder-taps/"
      }
    ]
  },
  {
    "id": "ex-096",
    "reviewId": "EX-096",
    "classification": "臀部 · 屈髋位髋外旋",
    "name": "侧卧蚌式开合",
    "aliases": [
      "Clamshells",
      "蚌壳式"
    ],
    "group": "glutes",
    "options": [
      [
        "exercise-mat"
      ]
    ],
    "required": "地垫，可加环带",
    "primaryLabel": "髋外旋与外展肌群，含臀中肌后部",
    "secondaryLabel": "臀大肌；臀小肌具体分区贡献待核实",
    "primary": [
      "glute-med"
    ],
    "secondary": [
      "glute-max"
    ],
    "movement": "屈髋位髋外旋",
    "start": "侧卧屈髋屈膝，双脚相叠",
    "steps": [
      "保持脚跟相接，小幅抬上膝",
      "骨盆不动，缓慢合回"
    ],
    "safety": "只用不需翻身的幅度",
    "mistake": "把上半身滚向后方",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · clamshells",
        "url": "https://www.strengthlog.com/clamshells/"
      }
    ]
  },
  {
    "id": "ex-097",
    "reviewId": "EX-097",
    "classification": "臀部 · 负重髋外展、支撑侧稳定",
    "name": "弹力带横向行走",
    "aliases": [
      "Lateral Walk With Band",
      "弹力带侧步"
    ],
    "group": "glutes",
    "options": [
      [
        "eq-080"
      ]
    ],
    "required": "闭环弹力带",
    "primaryLabel": "髋外展肌群，含臀中肌、臀小肌",
    "secondaryLabel": "臀大肌上部、阔筋膜张肌；主次受髋位影响",
    "primary": [
      "glute-med",
      "glute-min"
    ],
    "secondary": [
      "glute-max"
    ],
    "movement": "负重髋外展、支撑侧稳定",
    "start": "环带套踝部，轻屈髋膝并站稳",
    "steps": [
      "向侧方小步跨出，另一脚跟进，往返行走"
    ],
    "safety": "保持地面干燥，先用轻阻力",
    "mistake": "并脚让带弹回、膝内扣",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · lateral walk with band",
        "url": "https://www.strengthlog.com/lateral-walk-with-band/"
      }
    ]
  },
  {
    "id": "ex-098",
    "reviewId": "EX-098",
    "classification": "臀部 · 伸髋",
    "name": "杠铃臀推",
    "aliases": [
      "Hip Thrust",
      "平凳杠铃臀冲"
    ],
    "group": "glutes",
    "options": [
      [
        "olympic-bar"
      ],
      [
        "flat-bench"
      ]
    ],
    "required": "杠铃、稳定训练凳、护垫",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "内收大肌、股四头肌等协同",
    "primary": [
      "glute-max"
    ],
    "secondary": [
      "adductors",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "movement": "伸髋",
    "start": "上背靠凳缘，杠置于有软垫的髋褶处，脚踩实",
    "steps": [
      "伸髋抬起负重，到躯干与大腿接近一线再下降",
      "落稳后移开杠"
    ],
    "safety": "先固定凳脚，预留进出空间",
    "mistake": "腰过伸、凳子滑动",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · hip thrust",
        "url": "https://www.strengthlog.com/hip-thrust/"
      }
    ]
  },
  {
    "id": "ex-099",
    "reviewId": "EX-099",
    "classification": "臀部 · 髋铰链",
    "name": "绳索胯下拉",
    "aliases": [
      "Cable Pull Through",
      "绳索拉穿"
    ],
    "group": "glutes",
    "options": [
      [
        "cable-station",
        "cable-column"
      ],
      [
        "eq-050"
      ]
    ],
    "required": "低滑轮、绳把",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "腘绳肌、内收大肌、竖脊肌",
    "primary": [
      "glute-max"
    ],
    "secondary": [
      "erectors",
      "adductors",
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "movement": "髋铰链",
    "start": "背向滑轮，双手从腿间握绳，向前走至绳索张紧",
    "steps": [
      "臀向后坐，让手随绳退到腿间",
      "伸髋站直再折髋"
    ],
    "safety": "配重不应把人拖向后方",
    "mistake": "屈肘拉绳、蹲得太低",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · cable pull through",
        "url": "https://www.strengthlog.com/cable-pull-through/"
      }
    ]
  },
  {
    "id": "ex-100",
    "reviewId": "EX-100",
    "classification": "臀部 · 单侧髋铰链、抗骨盆旋转",
    "name": "单腿杠铃罗马尼亚硬拉",
    "aliases": [
      "Single Leg Romanian Deadlift",
      "单腿罗马尼亚硬拉"
    ],
    "group": "glutes",
    "options": [
      [
        "olympic-bar"
      ]
    ],
    "required": "轻杠铃",
    "primaryLabel": "臀大肌、腘绳肌、竖脊肌（稳定）",
    "secondaryLabel": "内收肌群、前臂握持肌、支撑侧髋外展肌",
    "primary": [
      "erectors",
      "glute-max",
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "secondary": [
      "wrist-flexors",
      "adductors"
    ],
    "movement": "单侧髋铰链、抗骨盆旋转",
    "start": "持杠站稳，支撑膝微屈，另一足离地",
    "steps": [
      "髋向后，后腿顺势抬起，杠贴近支撑腿",
      "伸髋站回，再换边"
    ],
    "safety": "先空手学会平衡，再持轻杠",
    "mistake": "骨盆向侧面打开",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · single leg romanian deadlift",
        "url": "https://www.strengthlog.com/single-leg-romanian-deadlift/"
      }
    ]
  },
  {
    "id": "ex-101",
    "reviewId": "EX-101",
    "classification": "腿部 · 伸膝、伸髋",
    "name": "杠铃前蹲",
    "aliases": [
      "Front Squat",
      "颈前深蹲"
    ],
    "group": "quads",
    "options": [
      [
        "power-cage",
        "eq-074"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "力量笼、杠铃",
    "primaryLabel": "股四头肌、臀大肌、内收肌群",
    "secondaryLabel": "小腿肌群；竖脊肌维持前架躯干",
    "primary": [
      "glute-max",
      "adductors",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [
      "erectors"
    ],
    "movement": "伸膝、伸髋",
    "start": "杠置肩前，肘抬起，调好保护杆再出架",
    "steps": [
      "双脚站稳后屈髋膝",
      "到能控制的深度后蹬地站起",
      "回架"
    ],
    "safety": "无法维持前架姿势时先练空杠",
    "mistake": "肘掉下使杠滚向前",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · front squat",
        "url": "https://www.strengthlog.com/front-squat/"
      },
      {
        "name": "The National Strength and Conditioning Association’s (NSCA)〔直连受限〕",
        "url": "https://www.nsca.com/contentassets/116c55d64e1343d2b264e05aaf158a91/basics_of_strength_and_conditioning_manual.pdf#page=51"
      }
    ]
  },
  {
    "id": "ex-102",
    "reviewId": "EX-102",
    "classification": "腿部 · 前腿主导伸膝伸髋",
    "name": "后脚抬高分腿蹲",
    "aliases": [
      "Bulgarian Split Squat",
      "保加利亚分腿蹲"
    ],
    "group": "quads",
    "options": [
      [
        "flat-bench"
      ]
    ],
    "required": "稳定矮凳",
    "primaryLabel": "股四头肌、臀大肌、内收肌群",
    "secondaryLabel": "支撑侧髋外展肌群",
    "primary": [
      "glute-max",
      "adductors",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [],
    "movement": "前腿主导伸膝伸髋",
    "start": "背向矮凳，一脚脚背置凳，前脚踩稳",
    "steps": [
      "向下屈膝屈髋",
      "前腿推地站起",
      "做完再换侧"
    ],
    "safety": "先扶固定物熟悉站距",
    "mistake": "前脚踩成一条直线而晃动",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · bulgarian split squat",
        "url": "https://www.strengthlog.com/bulgarian-split-squat/"
      }
    ]
  },
  {
    "id": "ex-103",
    "reviewId": "EX-103",
    "classification": "腿部 · 单侧伸膝伸髋",
    "name": "自重反向弓步",
    "aliases": [
      "Reverse Bodyweight Lunges",
      "后撤弓步"
    ],
    "group": "quads",
    "options": [],
    "required": "自重",
    "primaryLabel": "股四头肌、臀大肌、内收肌群",
    "secondaryLabel": "小腿和髋外展肌群稳定",
    "primary": [
      "glute-max",
      "adductors",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [],
    "movement": "单侧伸膝伸髋",
    "start": "直立，双脚髋宽",
    "steps": [
      "后迈一步后屈双膝",
      "前足推地回站",
      "换侧"
    ],
    "safety": "留足向后跨步空间",
    "mistake": "前足脚跟抬起、后膝砸地",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · reverse body weight lunges",
        "url": "https://www.strengthlog.com/reverse-body-weight-lunges/"
      }
    ]
  },
  {
    "id": "ex-104",
    "reviewId": "EX-104",
    "classification": "腿部 · 侧向移重、髋膝屈伸",
    "name": "自重侧弓步",
    "aliases": [
      "Side Lunges Bodyweight",
      "侧向弓步"
    ],
    "group": "quads",
    "options": [],
    "required": "自重",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "primary": [
      "glute-max",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [
      "adductors"
    ],
    "movement": "侧向移重、髋膝屈伸",
    "start": "站直，脚边留空",
    "steps": [
      "横跨一步，把臀移向跨步腿并屈膝",
      "另一腿延长",
      "推地返回"
    ],
    "safety": "先缩短跨距",
    "mistake": "脚尖与屈膝方向不一致",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · side lunges bodyweight",
        "url": "https://www.strengthlog.com/side-lunges-bodyweight/"
      }
    ]
  },
  {
    "id": "ex-105",
    "reviewId": "EX-105",
    "classification": "腿部 · 屈膝、等长伸髋",
    "name": "健身球仰卧腿弯举",
    "aliases": [
      "Leg Curl On Ball",
      "瑞士球腿弯举"
    ],
    "group": "hamstrings",
    "options": [
      [
        "eq-086"
      ],
      [
        "exercise-mat"
      ]
    ],
    "required": "健身球、地垫",
    "primaryLabel": "腘绳肌群（股二头肌、半腱肌、半膜肌）",
    "secondaryLabel": "臀大肌",
    "primary": [
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "secondary": [
      "glute-max"
    ],
    "movement": "屈膝、等长伸髋",
    "start": "仰卧，双脚跟放球上，双臂触地",
    "steps": [
      "抬髋并用脚跟将球滚近",
      "慢慢伸膝推远，再放髋"
    ],
    "safety": "先试双脚压球的稳定性",
    "mistake": "腰塌、球向侧方滚走",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · leg curl on ball",
        "url": "https://www.strengthlog.com/leg-curl-on-ball/"
      },
      {
        "name": "Stability Ball Hamstring Curl | Exercise Library | ACE〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/59/stability-ball-hamstring-curl/"
      }
    ]
  },
  {
    "id": "ex-106",
    "reviewId": "EX-106",
    "classification": "腿部 · 膝伸过程由屈膝肌离心制动",
    "name": "北欧腿弯举离心下放",
    "aliases": [
      "Nordic Hamstring Eccentric",
      "北欧挺降"
    ],
    "group": "hamstrings",
    "options": [
      [
        "eq-067"
      ]
    ],
    "required": "牢固的脚踝固定器、厚跪垫",
    "primaryLabel": "腘绳肌群（离心制动）",
    "secondaryLabel": "臀大肌、腹肌等长稳定",
    "primary": [
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "secondary": [
      "glute-max"
    ],
    "movement": "膝伸过程由屈膝肌离心制动",
    "start": "双膝跪垫，踝部固定，髋伸直",
    "steps": [
      "膝以上整体向前倾",
      "可控范围内缓降，用双手撑住",
      "借双手辅助回起点"
    ],
    "safety": "进阶动作，先用辅助和小幅度",
    "mistake": "折髋逃避负荷、失控扑地",
    "breathing": "缓慢下放中保持呼吸，双手辅助回到跪姿时换气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · nordic hamstring eccentric",
        "url": "https://www.strengthlog.com/nordic-hamstring-eccentric/"
      }
    ]
  },
  {
    "id": "ex-107",
    "reviewId": "EX-107",
    "classification": "腿部 · 单腿伸髋伸膝",
    "name": "台阶踏上",
    "aliases": [
      "Step Up",
      "登台阶"
    ],
    "group": "quads",
    "options": [
      [
        "eq-084"
      ]
    ],
    "required": "稳固踏台",
    "primaryLabel": "股四头肌、臀大肌、内收肌群",
    "secondaryLabel": "腘绳肌",
    "primary": [
      "glute-max",
      "adductors",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "movement": "单腿伸髋伸膝",
    "start": "面向低台，一脚全脚掌踩稳",
    "steps": [
      "前脚发力登上，平衡后缓慢原路下台",
      "换侧"
    ],
    "safety": "台高以不用蹬跳为准",
    "mistake": "用后腿弹跳、只踩台边",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · step up",
        "url": "https://www.strengthlog.com/step-up/"
      },
      {
        "name": "Step-Up | Exercise Library | ACE〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/28/step-up/"
      }
    ]
  },
  {
    "id": "ex-108",
    "reviewId": "EX-108",
    "classification": "腿部 · 髋内收等长、躯干抗侧屈",
    "name": "哥本哈根侧桥",
    "aliases": [
      "Copenhagen Plank",
      "内收肌侧桥"
    ],
    "group": "inner-thigh",
    "options": [
      [
        "flat-bench"
      ],
      [
        "exercise-mat"
      ]
    ],
    "required": "平凳、地垫",
    "primaryLabel": "上侧腿内收肌群",
    "secondaryLabel": "腹斜肌、腹直肌及髋外展肌群",
    "primary": [
      "adductors"
    ],
    "secondary": [
      "rectus-abdominis",
      "external-oblique",
      "internal-oblique"
    ],
    "movement": "髋内收等长、躯干抗侧屈",
    "start": "侧卧前臂撑地，上侧腿支撑在稳固凳面",
    "steps": [
      "抬髋使身体成线，保持后落髋再换侧"
    ],
    "safety": "长杠杆难度高，先用膝部支撑的短杠杆",
    "mistake": "髋部后折、肩塌陷",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · copenhagen plank",
        "url": "https://www.strengthlog.com/copenhagen-plank/"
      }
    ]
  },
  {
    "id": "ex-109",
    "reviewId": "EX-109",
    "classification": "腿部 · 踝跖屈",
    "name": "扶物自重提踵",
    "aliases": [
      "Heel Raise",
      "站姿自重提踵"
    ],
    "group": "calves",
    "options": [],
    "required": "稳固扶手",
    "primaryLabel": "腓肠肌、比目鱼肌",
    "secondaryLabel": "足踝稳定肌",
    "primary": [
      "soleus",
      "gastroc-medial",
      "gastroc-lateral"
    ],
    "secondary": [],
    "movement": "踝跖屈",
    "start": "双脚踩平地，手轻扶固定物",
    "steps": [
      "抬脚跟并稍停",
      "慢慢落回，保持足跟路径稳定"
    ],
    "safety": "先从平地双脚开始",
    "mistake": "踝向外翻、反弹借力",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "StrengthLog · heel raise",
        "url": "https://www.strengthlog.com/heel-raise/"
      }
    ]
  },
  {
    "id": "ex-110",
    "reviewId": "EX-110",
    "classification": "全身综合 · 地面起拉",
    "name": "传统杠铃硬拉",
    "aliases": [
      "Deadlift",
      "传统硬拉"
    ],
    "group": "glutes",
    "options": [
      [
        "olympic-bar"
      ]
    ],
    "required": "可装片杠铃",
    "primaryLabel": "臀大肌、竖脊肌（稳定躯干）",
    "secondaryLabel": "股四头肌、腘绳肌、内收大肌、斜方肌、握持肌",
    "primary": [
      "erectors",
      "glute-max"
    ],
    "secondary": [
      "wrist-flexors",
      "adductors",
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "movement": "地面起拉，伸髋伸膝",
    "start": "杠在足中部上方，折髋屈膝握杠",
    "steps": [
      "收紧躯干后蹬地，让杠贴腿站直",
      "髋向后，再屈膝把杠放稳"
    ],
    "safety": "小直径片需调节起杠高度",
    "mistake": "杠向前飘、突然猛拽",
    "breathing": "轻至中等负荷下，主动克服阻力时呼气，控制回程时吸气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · deadlift",
        "url": "https://www.strengthlog.com/deadlift/"
      },
      {
        "name": "The Deadlift and Its Application to Overall Performance〔直连受限〕",
        "url": "https://www.nsca.com/education/articles/tsac-report/the-deadlift-and-its-application-to-overall-performance/"
      }
    ]
  },
  {
    "id": "ex-111",
    "reviewId": "EX-111",
    "classification": "全身综合 · 负重步行、抗侧屈及握持",
    "name": "双侧农夫行走",
    "aliases": [
      "Farmers Walk",
      "负重行走"
    ],
    "group": "forearms",
    "options": [
      [
        "eq-099",
        "dumbbells",
        "adjustable-dumbbells"
      ]
    ],
    "required": "一对农夫把或哑铃",
    "primaryLabel": "前臂指屈肌群、腹斜肌、臀肌、斜方肌",
    "secondaryLabel": "股四头肌、小腿、腹直肌、下背伸肌",
    "primary": [
      "wrist-flexors",
      "external-oblique",
      "internal-oblique",
      "glute-max",
      "trap-upper"
    ],
    "secondary": [
      "erectors",
      "rectus-abdominis",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "movement": "负重步行、抗侧屈及握持",
    "start": "两侧负重相等，屈髋膝握稳",
    "steps": [
      "起身后用短步前行，平稳减速",
      "屈髋膝放下"
    ],
    "safety": "先清空行走和转弯区域",
    "mistake": "负重打腿、躯干摇摆",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · farmers walk",
        "url": "https://www.strengthlog.com/farmers-walk/"
      },
      {
        "name": "Increase Hip and Trunk Stability with Loaded Carries for Injury Prevention, Rehabilitation, and Performance〔直连受限〕",
        "url": "https://www.nsca.com/education/articles/nsca-coach/increase-hip-and-trunk-stability-with-loaded-carries/"
      }
    ]
  },
  {
    "id": "ex-112",
    "reviewId": "EX-112",
    "classification": "全身综合 · 爆发伸髋",
    "name": "双手壶铃摆动",
    "aliases": [
      "Kettlebell Swing",
      "俄式壶铃摇摆"
    ],
    "group": "glutes",
    "options": [
      [
        "kettlebell"
      ]
    ],
    "required": "壶铃",
    "primaryLabel": "臀大肌、下背伸肌（稳定）",
    "secondaryLabel": "腘绳肌、内收大肌、握持肌",
    "primary": [
      "erectors",
      "glute-max"
    ],
    "secondary": [
      "wrist-flexors",
      "adductors",
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "movement": "爆发伸髋",
    "start": "铃在身前，折髋握把，脚站稳",
    "steps": [
      "将铃回摆至腿间",
      "快速伸髋使铃浮起到胸前附近",
      "随回摆折髋，末次停铃于地面"
    ],
    "safety": "先掌握髋铰链并清空前方",
    "mistake": "用手臂前举、蹲起代替折髋",
    "breathing": "回摆时吸气，伸髋摆起时短促呼气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · kettlebell swing",
        "url": "https://www.strengthlog.com/kettlebell-swing/"
      },
      {
        "name": "Full Body/Integrated Exercises | Swing〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/391/swing/"
      }
    ]
  },
  {
    "id": "ex-113",
    "reviewId": "EX-113",
    "classification": "全身综合 · 短屈膝后蹬伸、肩屈和伸肘",
    "name": "杠铃借力推举",
    "aliases": [
      "Push Press",
      "杠铃推举（借腿力）"
    ],
    "group": "shoulders",
    "options": [
      [
        "olympic-bar"
      ],
      [
        "power-cage",
        "eq-074"
      ]
    ],
    "required": "杠铃、训练架",
    "primaryLabel": "三角肌前束、下肢蹬伸肌群（按阶段）",
    "secondaryLabel": "肱三头肌、斜方肌、躯干稳定肌",
    "primary": [
      "delt-anterior"
    ],
    "secondary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "短屈膝后蹬伸、肩屈和伸肘",
    "start": "前架持杠，脚踩稳，肘略向前",
    "steps": [
      "垂直小幅下沉",
      "蹬地伸腿后向头顶推杠",
      "受控回肩再回架"
    ],
    "safety": "先学会接回轻杠，头顶净空",
    "mistake": "向前俯冲、过度挺腰",
    "breathing": "准备时吸气稳住躯干，快速发力时呼气，每次站稳后重新换气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · push press",
        "url": "https://www.strengthlog.com/push-press/"
      }
    ]
  },
  {
    "id": "ex-114",
    "reviewId": "EX-114",
    "classification": "全身综合 · 髋膝踝蹬伸、落地缓冲",
    "name": "双脚跳箱",
    "aliases": [
      "Box Jump",
      "跳上箱"
    ],
    "group": "quads",
    "options": [
      [
        "eq-084"
      ]
    ],
    "required": "防滑跳箱",
    "primaryLabel": "股四头肌、臀大肌；抬腿阶段髋屈肌参与",
    "secondaryLabel": "小腿三头肌、内收肌群",
    "primary": [
      "glute-max",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [
      "adductors",
      "gastroc-medial",
      "gastroc-lateral",
      "soleus"
    ],
    "movement": "髋膝踝蹬伸、落地缓冲",
    "start": "面向低箱，双脚适度分开",
    "steps": [
      "小幅预蹲摆臂，双脚起跳",
      "全脚掌落箱屈髋膝减速",
      "站稳后走下"
    ],
    "safety": "从低箱开始，不连续向下跳",
    "mistake": "只用脚尖挂住箱沿",
    "breathing": "准备时吸气稳住躯干，快速发力时呼气，每次站稳后重新换气。",
    "difficulty": "advanced",
    "sources": [
      {
        "name": "StrengthLog · box jump",
        "url": "https://www.strengthlog.com/box-jump/"
      }
    ]
  },
  {
    "id": "ex-115",
    "reviewId": "EX-115",
    "classification": "全身综合 · 负阻交替蹬伸",
    "name": "负重雪橇推行",
    "aliases": [
      "Sled Push",
      "推雪橇"
    ],
    "group": "quads",
    "options": [
      [
        "eq-088"
      ],
      [
        "eq-077"
      ]
    ],
    "required": "推拉雪橇、配重片",
    "primaryLabel": "股四头肌、臀大肌、小腿三头肌、内收肌群",
    "secondaryLabel": "腹肌、三角肌前束",
    "primary": [
      "glute-max",
      "adductors",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis",
      "gastroc-medial",
      "gastroc-lateral",
      "soleus"
    ],
    "secondary": [
      "delt-anterior"
    ],
    "movement": "负阻交替蹬伸",
    "start": "双手扶推杆，躯干倾向雪橇",
    "steps": [
      "交替迈小步推动",
      "到终点逐步停下，确认雪橇静止再松手"
    ],
    "safety": "确认跑道摩擦和终点余量",
    "mistake": "负荷太大致脚下打滑",
    "breathing": "维持姿势或行进时持续自然呼吸，勿全程屏气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · sled push",
        "url": "https://www.strengthlog.com/sled-push/"
      }
    ]
  },
  {
    "id": "ex-116",
    "reviewId": "EX-116",
    "classification": "全身综合 · 爆发水平推",
    "name": "药球胸前向墙传球",
    "aliases": [
      "Medicine Ball Chest Pass",
      "药球胸前推掷"
    ],
    "group": "chest",
    "options": [
      [
        "eq-082"
      ]
    ],
    "required": "可反弹药球、获准使用的墙面",
    "primaryLabel": "胸大肌、三角肌前束",
    "secondaryLabel": "肱三头肌",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "delt-anterior",
      "pec-abdominal"
    ],
    "secondary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "爆发水平推，肘伸",
    "start": "面对墙，持球于胸前，屈膝站稳",
    "steps": [
      "双手迅速推球向墙",
      "让球回弹后柔和接住，重新站稳"
    ],
    "safety": "先用轻球测试回弹，清空两侧",
    "mistake": "接球时肘伸直、离墙太近",
    "breathing": "准备时吸气稳住躯干，快速发力时呼气，每次站稳后重新换气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · medicine ball chest pass",
        "url": "https://www.strengthlog.com/medicine-ball-chest-pass/"
      }
    ]
  },
  {
    "id": "ex-117",
    "reviewId": "EX-117",
    "classification": "全身综合 · 全身伸展后肩伸、屈髋",
    "name": "砸地球过顶下砸",
    "aliases": [
      "Ball Slams",
      "过顶砸球"
    ],
    "group": "core",
    "options": [
      [
        "eq-083"
      ]
    ],
    "required": "低反弹砸地球",
    "primaryLabel": "背阔肌、腹直肌与腹斜肌",
    "secondaryLabel": "臀大肌、三角肌前束",
    "primary": [
      "lats",
      "rectus-abdominis",
      "external-oblique",
      "internal-oblique"
    ],
    "secondary": [
      "delt-anterior",
      "glute-max"
    ],
    "movement": "全身伸展后肩伸、屈髋",
    "start": "双手抱球于胸前，双脚站稳",
    "steps": [
      "站高举球",
      "向身前空地用力下砸",
      "等球停稳，屈髋膝拾回"
    ],
    "safety": "只用允许下砸的球和地面",
    "mistake": "用高反弹球、低头迎向反弹路径",
    "breathing": "准备时吸气稳住躯干，快速发力时呼气，每次站稳后重新换气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "StrengthLog · ball slams",
        "url": "https://www.strengthlog.com/ball-slams/"
      }
    ]
  },
  {
    "id": "ex-118",
    "reviewId": "EX-118",
    "classification": "背部 · 肩屈、肩胛上旋及稳定",
    "name": "俯卧 Y 字抬臂",
    "aliases": [
      "Prone Y Raise",
      "俯卧 Y 举"
    ],
    "group": "back",
    "options": [
      [
        "exercise-mat"
      ]
    ],
    "required": "自重、训练垫",
    "primaryLabel": "斜方肌下部（动作强调）",
    "secondaryLabel": "斜方肌中部、肩袖及肩胛上旋肌",
    "primary": [
      "trap-lower"
    ],
    "secondary": [
      "trap-middle"
    ],
    "movement": "肩屈、肩胛上旋及稳定",
    "start": "俯卧，额头轻垫，双臂向头前两侧展开成 Y",
    "steps": [
      "拇指向上，肩胛带动双臂小幅离地",
      "短停后缓放"
    ],
    "safety": "先空手，保持颈部舒适",
    "mistake": "抬头挺腰来凑高度",
    "breathing": "克服阻力时呼气，受控回程时吸气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "Prone Scapular (Shoulder) Stabilization Exercises | Exercise Library | ACE〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/"
      },
      {
        "name": "Surface electromyographic analysis of exercises for the trapezius and serratus anterior muscles.〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12774999/"
      }
    ]
  },
  {
    "id": "ex-119",
    "reviewId": "EX-119",
    "classification": "腹部与核心 · 对侧肩屈、髋伸",
    "name": "四点支撑对侧伸展",
    "aliases": [
      "Bird Dog",
      "鸟狗式"
    ],
    "group": "core",
    "options": [
      [
        "exercise-mat"
      ]
    ],
    "required": "地垫",
    "primaryLabel": "躯干稳定肌群（含竖脊肌、腹壁肌）",
    "secondaryLabel": "臀大肌、三角肌前束",
    "primary": [
      "erectors"
    ],
    "secondary": [
      "delt-anterior",
      "glute-max"
    ],
    "movement": "对侧肩屈、髋伸，躯干抗旋转",
    "start": "四点跪姿，手在肩下、膝在髋下",
    "steps": [
      "伸出对侧手脚",
      "维持骨盆水平后收回",
      "换边"
    ],
    "safety": "先单独伸一肢，再尝试对侧组合",
    "mistake": "追求抬腿高度导致腰椎过伸",
    "breathing": "保持躯干稳定并持续换气。",
    "difficulty": "beginner-friendly",
    "sources": [
      {
        "name": "Bird Dog | Exercise Library | ACE〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/14/bird-dog/"
      }
    ]
  },
  {
    "id": "ex-120",
    "reviewId": "EX-120",
    "classification": "胸部 · 斜向推",
    "name": "下斜器械推胸",
    "aliases": [
      "Machine Decline Press",
      "下斜机推"
    ],
    "group": "chest",
    "options": [
      [
        "eq-093"
      ]
    ],
    "required": "独立臂下斜推胸机",
    "primaryLabel": "胸大肌",
    "secondaryLabel": "三角肌前束、肱三头肌",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular",
      "pec-abdominal"
    ],
    "secondary": [
      "delt-anterior",
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "movement": "斜向推，肩水平内收及伸肘",
    "start": "调座，靠稳背垫，两手握稳胸侧把手",
    "steps": [
      "沿摆臂向前下方推起",
      "肘近伸直时减速",
      "慢慢回到舒适起点"
    ],
    "safety": "先试空臂，确认座高和起始角度",
    "mistake": "把胸抬离靠垫、上臂过度后伸",
    "breathing": "克服阻力时呼气，受控回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · iso lateral decline chest press",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/iso-lateral-decline-chest-press"
      }
    ]
  },
  {
    "id": "ex-121",
    "reviewId": "EX-121",
    "classification": "背部 · 向后下方拉",
    "name": "独立臂高位划船",
    "aliases": [
      "Iso-Lateral High Row",
      "高位器械划船"
    ],
    "group": "back",
    "options": [
      [
        "eq-054"
      ]
    ],
    "required": "独立臂高位划船机",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中部",
    "secondaryLabel": "三角肌后束、屈肘肌",
    "primary": [
      "lats",
      "rhomboids",
      "trap-middle"
    ],
    "secondary": [
      "delt-posterior",
      "biceps",
      "brachialis"
    ],
    "movement": "向后下方拉，肩伸、肩胛后缩及屈肘",
    "start": "胸贴垫，握住前上方手柄，脚踩稳",
    "steps": [
      "肘向躯干后下方拉",
      "停在胸仍贴垫的位置",
      "两侧缓慢回位"
    ],
    "safety": "不要用另一只手触碰运动的摆臂",
    "mistake": "仰身下拽、耸肩",
    "breathing": "克服阻力时呼气，受控回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded iso lateral high row",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-high-row"
      }
    ]
  },
  {
    "id": "ex-122",
    "reviewId": "EX-122",
    "classification": "腿部 · 闭链伸膝伸髋",
    "name": "腰带深蹲",
    "aliases": [
      "Belt Squat",
      "髋带深蹲"
    ],
    "group": "quads",
    "options": [
      [
        "eq-065"
      ]
    ],
    "required": "腰带深蹲机",
    "primaryLabel": "股四头肌、臀大肌",
    "secondaryLabel": "内收大肌、躯干稳定肌",
    "primary": [
      "glute-max",
      "rectus-femoris",
      "vastus-lateralis",
      "vastus-medialis"
    ],
    "secondary": [
      "adductors"
    ],
    "movement": "闭链伸膝伸髋",
    "start": "站平台中央，腰带扣于厂家标明的受力点",
    "steps": [
      "起身解锁，髋膝一起屈曲下蹲",
      "蹬地站起",
      "锁稳后解带"
    ],
    "safety": "先练会启动和复锁再加片",
    "mistake": "靠手臂拉起身体、腰带滑到腹部",
    "breathing": "克服阻力时呼气，受控回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · hammer strength plate loaded belt squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hammer-strength-plate-loaded-belt-squat"
      }
    ]
  },
  {
    "id": "ex-123",
    "reviewId": "EX-123",
    "classification": "腿部 · 单侧屈膝",
    "name": "跪姿器械单腿弯举",
    "aliases": [
      "Kneeling Machine Leg Curl",
      "跪式单腿弯举"
    ],
    "group": "hamstrings",
    "options": [
      [
        "eq-066"
      ]
    ],
    "required": "跪姿腿弯举机",
    "primaryLabel": "腘绳肌（股二头肌、半腱肌、半膜肌）",
    "secondaryLabel": "腓肠肌",
    "primary": [
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus"
    ],
    "secondary": [
      "gastroc-medial",
      "gastroc-lateral"
    ],
    "movement": "单侧屈膝",
    "start": "支撑膝跪垫，另一腿对准转轴，小腿后侧抵滚垫",
    "steps": [
      "弯膝带动滚垫",
      "髋保持稳定",
      "控制伸膝并换侧"
    ],
    "safety": "滚垫避免压在跟腱，先试小阻力",
    "mistake": "抬髋或拱腰代替屈膝",
    "breathing": "克服阻力时呼气，受控回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded iso lateral kneeling leg curl〔直连受限〕",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-kneeling-leg-curl"
      }
    ]
  },
  {
    "id": "ex-124",
    "reviewId": "EX-124",
    "classification": "全身综合 · 肩与肘交替屈伸",
    "name": "战绳交替波浪",
    "aliases": [
      "Alternating Battle Rope Waves",
      "战绳交替打浪"
    ],
    "group": "shoulders",
    "options": [
      [
        "eq-081"
      ]
    ],
    "required": "战绳、锚点",
    "primaryLabel": "肩部屈伸肌群",
    "secondaryLabel": "肘部肌群、腹壁与腿部稳定肌",
    "primary": [
      "delt-anterior",
      "delt-posterior"
    ],
    "secondary": [],
    "movement": "肩与肘交替屈伸，躯干稳定",
    "start": "两端各握一手，绳中段稳固，微屈髋膝",
    "steps": [
      "左右手交替上下移动形成绳波",
      "逐渐减幅至停稳再放绳"
    ],
    "safety": "先清空锚点及绳路，短时低幅试做",
    "mistake": "绳拉得过紧、耸肩甩头",
    "breathing": "保持躯干稳定并持续换气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Rogue Conditioning Rope- 50' Power rope | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/conditioning-rope"
      },
      {
        "name": "Full Body/Integrated Exercises | Asynchronous Waves〔直连受限〕",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/376/asynchronous-waves/"
      }
    ]
  },
  {
    "id": "ex-125",
    "reviewId": "EX-125",
    "classification": "背部 · 水平拉",
    "name": "悬挂带低位划船",
    "aliases": [
      "Suspension Low Row",
      "TRX 划船"
    ],
    "group": "back",
    "options": [
      [
        "eq-079"
      ]
    ],
    "required": "悬挂训练带、合格锚点",
    "primaryLabel": "背阔肌、肩胛后缩肌群",
    "secondaryLabel": "肱二头肌、前臂握持肌及躯干稳定肌",
    "primary": [
      "lats",
      "rhomboids",
      "trap-middle"
    ],
    "secondary": [
      "biceps",
      "wrist-flexors"
    ],
    "movement": "水平拉，肩伸与肘屈",
    "start": "面对锚点抓稳把手，后倾至两带拉紧",
    "steps": [
      "脚掌不滑动，拉胸靠近握把",
      "伸肘控制后倾回起点"
    ],
    "safety": "起步用较直立的身体角度，先检查锚点",
    "mistake": "折髋或把肩耸起",
    "breathing": "克服阻力时呼气，受控回程时吸气。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Quick Start - Suspension Trainer",
        "url": "https://www.trxtraining.com/pages/quickstart-suspension-trainer"
      }
    ]
  },
  {
    "id": "eq-056-lesson-1",
    "reviewId": "EQ-056",
    "classification": "背部固定力量 · 肩伸",
    "name": "器械上拉",
    "aliases": [],
    "group": "back",
    "options": [
      [
        "eq-056"
      ]
    ],
    "required": "杠杆直臂下拉机",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "大圆肌",
    "primary": [
      "lats"
    ],
    "secondary": [
      "teres-major"
    ],
    "movement": "肩伸",
    "start": "背靠座垫，上臂抵稳摆臂，握住把手",
    "steps": [
      "沿弧线把上臂向躯干拉近，再控制摆臂返回"
    ],
    "safety": "按机身说明进出起始位，不强拉到肩后",
    "mistake": "不要用屈肘和挺腰拖动摆臂",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded pullover",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-pullover"
      }
    ]
  },
  {
    "id": "eq-058-lesson-1",
    "reviewId": "EQ-058",
    "classification": "手臂固定力量 · 屈肘",
    "name": "器械支撑弯举",
    "aliases": [],
    "group": "biceps",
    "options": [
      [
        "eq-058",
        "eq-060"
      ]
    ],
    "required": "二头弯举机或二头三头双功能机",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌",
    "primary": [
      "biceps",
      "brachialis"
    ],
    "secondary": [
      "brachioradialis"
    ],
    "movement": "屈肘",
    "start": "选弯举模式，调座使肘对准转轴，上臂贴垫",
    "steps": [
      "屈肘提起握把，缓慢伸肘回起点"
    ],
    "safety": "调座使肘与转轴大致对齐，缓慢伸肘",
    "mistake": "不要抬肘或借背部摆动",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  {
    "id": "eq-059-lesson-1",
    "reviewId": "EQ-059",
    "classification": "手臂固定力量 · 伸肘",
    "name": "坐姿器械伸肘",
    "aliases": [],
    "group": "triceps",
    "options": [
      [
        "eq-059",
        "eq-060"
      ]
    ],
    "required": "坐姿三头伸展机或二头三头双功能机",
    "primaryLabel": "肱三头肌长头、肱三头肌内侧头、肱三头肌外侧头",
    "secondaryLabel": "前臂屈肌群",
    "primary": [
      "triceps-long",
      "triceps-medial",
      "triceps-lateral"
    ],
    "secondary": [
      "wrist-flexors"
    ],
    "movement": "伸肘",
    "start": "选伸肘模式，上臂稳定受托，双手握稳",
    "steps": [
      "保持肩部稳定，伸肘推把，再缓慢还原"
    ],
    "safety": "肘对轴，上臂保持支撑，回程不让配重撞击",
    "mistake": "不要让肘尖离开支撑位置",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  {
    "id": "eq-061-lesson-1",
    "reviewId": "EQ-061",
    "classification": "腿臀固定力量 · 伸膝伸髋",
    "name": "斜轨腿举",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-061"
      ]
    ],
    "required": "斜轨装片腿举机",
    "primaryLabel": "股内侧肌、股外侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis",
      "rectus-femoris",
      "glute-max"
    ],
    "secondary": [
      "adductors"
    ],
    "movement": "伸膝伸髋",
    "start": "背臀贴靠垫，全脚掌踩滑车踏板，试好保险位",
    "steps": [
      "推稳滑车并解锁，屈髋膝至骨盆仍贴垫；蹬伸后重新挂稳"
    ],
    "safety": "先练解锁和复锁，最低位置仍保持骨盆贴垫",
    "mistake": "避免在底部抬臀或顶端猛烈锁膝",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded linear leg press",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-linear-leg-press"
      }
    ]
  },
  {
    "id": "eq-062-lesson-1",
    "reviewId": "EQ-062",
    "classification": "腿臀固定力量 · 伸膝伸髋",
    "name": "背靠肩垫的杠杆深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-062"
      ]
    ],
    "required": "V 型深蹲机",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis",
      "glute-max"
    ],
    "secondary": [
      "adductors"
    ],
    "movement": "伸膝伸髋",
    "start": "背靠护垫、双肩入垫，双脚踩实",
    "steps": [
      "承重后解锁，沿摆臂弧线屈膝下蹲，再平稳蹬起并复锁"
    ],
    "safety": "进入肩垫后站稳试解锁，结束挂回保险",
    "mistake": "不要用脚尖承重",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Plate-Loaded V-Squat | Facility & Home Gym Equipment | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-v-squat"
      }
    ]
  },
  {
    "id": "eq-063-lesson-1",
    "reviewId": "EQ-063",
    "classification": "腿臀固定力量 · 杠杆深蹲",
    "name": "面向器械做杠杆深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-063"
      ]
    ],
    "required": "反向 V 型深蹲机",
    "primaryLabel": "臀大肌、股内侧肌、股外侧肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "primary": [
      "glute-max",
      "vastus-medialis",
      "vastus-lateralis"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ],
    "movement": "杠杆深蹲",
    "start": "按反向模式面向垫，握稳扶把，肩部承托负荷",
    "steps": [
      "按机身图解除限位，屈髋膝下降，再蹬地站起挂稳"
    ],
    "safety": "依本机踏板、握把和安全钩定位，结束复锁",
    "mistake": "不要在未标注反向模式的器械上照做",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · reverse v squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/reverse-v-squat"
      }
    ]
  },
  {
    "id": "eq-064-lesson-1",
    "reviewId": "EQ-064",
    "classification": "腿臀固定力量 · 伸膝伸髋",
    "name": "钟摆深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-064"
      ]
    ],
    "required": "钟摆深蹲机",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis",
      "glute-max"
    ],
    "secondary": [
      "adductors"
    ],
    "movement": "伸膝伸髋",
    "start": "背肩靠垫，站稳踏板并确认安全挂点",
    "steps": [
      "承托摆臂后下蹲，在可控深度蹬起，确认摆臂落回挂点"
    ],
    "safety": "空载试摆幅和限位，再决定蹲深",
    "mistake": "避免在最低点反弹",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · pendulum x squat",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/pendulum-x-squat"
      }
    ]
  },
  {
    "id": "eq-068-lesson-1",
    "reviewId": "EQ-068",
    "classification": "腿臀固定力量 · 屈膝及伸髋",
    "name": "臀腿挺身",
    "aliases": [],
    "group": "hamstrings",
    "options": [
      [
        "eq-068"
      ]
    ],
    "required": "臀腿挺身与反向挺身组合机",
    "primaryLabel": "股二头肌、半腱肌、半膜肌、臀大肌",
    "secondaryLabel": "竖脊肌",
    "primary": [
      "biceps-femoris",
      "semitendinosus",
      "semimembranosus",
      "glute-max"
    ],
    "secondary": [
      "erectors"
    ],
    "movement": "屈膝及伸髋",
    "start": "固定双脚，调节膝和大腿支撑位置，双手收在胸前",
    "steps": [
      "从屈膝支撑位慢慢伸膝降低躯干，再屈膝收回，保持髋部可控"
    ],
    "safety": "转换模式时先卸载，固定支撑后以小幅度试做",
    "mistake": "不要折腰猛甩躯干",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · glute ham reverse hyper combo",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/glute-ham-reverse-hyper-combo"
      }
    ]
  },
  {
    "id": "eq-068-lesson-2",
    "reviewId": "EQ-068",
    "classification": "腿臀固定力量 · 伸髋",
    "name": "反向伸髋",
    "aliases": [],
    "group": "glutes",
    "options": [
      [
        "eq-068"
      ]
    ],
    "required": "臀腿挺身与反向挺身组合机",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "竖脊肌、股二头肌",
    "primary": [
      "glute-max"
    ],
    "secondary": [
      "erectors",
      "biceps-femoris"
    ],
    "movement": "伸髋",
    "start": "腹部和骨盆在平台上受支撑，握把，双腿自然垂下",
    "steps": [
      "由髋部带动腿向后抬至身体连成一线，再慢慢下降"
    ],
    "safety": "转换模式时先卸载，固定支撑后以小幅度试做",
    "mistake": "不要把腿甩到身体上方",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · glute ham reverse hyper combo",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/glute-ham-reverse-hyper-combo"
      }
    ]
  },
  {
    "id": "eq-069-lesson-1",
    "reviewId": "EQ-069",
    "classification": "腿臀固定力量 · 踝背屈",
    "name": "负重踝背屈",
    "aliases": [],
    "group": "calves",
    "options": [
      [
        "eq-069"
      ]
    ],
    "required": "胫骨前肌背屈机",
    "primaryLabel": "胫骨前肌",
    "secondaryLabel": "趾长伸肌、拇长伸肌",
    "primary": [
      "tibialis"
    ],
    "secondary": [],
    "movement": "踝背屈",
    "start": "足跟支稳，让前脚背接触轻阻力杆",
    "steps": [
      "足跟留在支撑上，向上勾起前脚掌，再慢慢放下"
    ],
    "safety": "让脚背接触垫，缓慢勾起及还原，不甩动",
    "mistake": "避免甩膝带动重物",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength / Life Fitness · plate loaded tibia dorsi flexion",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/plate-loaded-tibia-dorsi-flexion"
      }
    ]
  },
  {
    "id": "eq-070-lesson-1",
    "reviewId": "EQ-070",
    "classification": "腿臀固定力量 · 踝跖屈",
    "name": "近伸膝位水平蹬式提踵",
    "aliases": [],
    "group": "calves",
    "options": [
      [
        "eq-070"
      ]
    ],
    "required": "水平蹬式提踵机",
    "primaryLabel": "腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "secondaryLabel": "足踝稳定肌",
    "primary": [
      "gastroc-medial",
      "gastroc-lateral",
      "soleus"
    ],
    "secondary": [],
    "movement": "踝跖屈",
    "start": "坐稳靠垫，前脚掌抵踏面，膝保留余量",
    "steps": [
      "前脚掌向前蹬，把足跟推高，再受控让足跟回到起点"
    ],
    "safety": "脚掌前部踩实，膝保留余量，小幅试做",
    "mistake": "不要用屈伸膝盖推整个平台",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Hammer Strength Hammer Select Owner's Manual – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/30288253394327-Hammer-Strength-Hammer-Select-Owner-s-Manual"
      }
    ]
  },
  {
    "id": "eq-072-lesson-1",
    "reviewId": "EQ-072",
    "classification": "综合训练架 · 上斜推",
    "name": "上斜杠铃卧推",
    "aliases": [],
    "group": "chest",
    "options": [
      [
        "eq-072"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "奥式上斜卧推架 ＋ 可装片直杠铃",
    "primaryLabel": "胸大肌锁骨部",
    "secondaryLabel": "三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "primary": [
      "pec-clavicular"
    ],
    "secondary": [
      "delt-anterior",
      "triceps-long",
      "triceps-lateral",
      "triceps-medial"
    ],
    "movement": "上斜推",
    "start": "上背贴斜垫，脚踩实，请保护者辅助出杠",
    "steps": [
      "缓降到上胸舒适位置，稳稳推回，再确认杠铃落入两侧挂钩"
    ],
    "safety": "调座高，避免取杠时双肩离垫，请同伴保护",
    "mistake": "避免取杠时双肩离垫",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Olympic Incline Bench | Hammer Strength",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/benches/olympic-incline-bench"
      }
    ]
  },
  {
    "id": "eq-087-lesson-1",
    "reviewId": "EQ-087",
    "classification": "功能训练工具 · 滚压辅助",
    "name": "借体重滚压大腿或小腿肌腹",
    "aliases": [],
    "group": "calves",
    "options": [
      [
        "eq-087"
      ]
    ],
    "required": "泡沫轴",
    "primaryLabel": "无抗阻主肌；接触区为所滚压肌腹",
    "secondaryLabel": "支撑身体的肩臂或对侧腿",
    "primary": [],
    "secondary": [],
    "movement": "滚压辅助",
    "start": "坐在垫上用双手支撑，将泡沫轴放在小腿肌腹下",
    "steps": [
      "移动身体使滚筒缓慢滚过肌腹，随时用手脚减压，再换侧"
    ],
    "safety": "先低压短行程，避开骨突与疼痛处",
    "mistake": "避开骨突、关节和疼痛点",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Rogue High Density Foam Rollers | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/rogue-high-density-foam-roller"
      }
    ]
  },
  {
    "id": "eq-090-lesson-1",
    "reviewId": "EQ-090",
    "classification": "有氧设备 · 滑雪拉动",
    "name": "双杖式下拉",
    "aliases": [],
    "group": "back",
    "options": [
      [
        "eq-090"
      ]
    ],
    "required": "滑雪测功仪",
    "primaryLabel": "背阔肌、肱三头肌长头、腹直肌",
    "secondaryLabel": "臀大肌",
    "primary": [
      "lats",
      "triceps-long",
      "rectus-abdominis"
    ],
    "secondary": [
      "glute-max"
    ],
    "movement": "滑雪拉动",
    "start": "面对滑雪机，双手握把，双脚踩实，手抬至舒适高位",
    "steps": [
      "略屈膝并折髋，两手向髋旁拉下，再随回绳站起抬手"
    ],
    "safety": "先核对底座稳定，从小阻力熟悉回绳",
    "mistake": "不要失控放绳或后仰",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Concept2 SkiErg Cross-Country Ski Trainer",
        "url": "https://www.concept2.com/ergs/skierg"
      }
    ]
  },
  {
    "id": "eq-091-lesson-1",
    "reviewId": "EQ-091",
    "classification": "有氧设备 · 交替攀爬",
    "name": "手脚交替攀爬",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-091"
      ]
    ],
    "required": "垂直攀爬机",
    "primaryLabel": "股外侧肌、股内侧肌、臀大肌",
    "secondaryLabel": "背阔肌、前臂屈肌群",
    "primary": [
      "vastus-lateralis",
      "vastus-medialis",
      "glute-max"
    ],
    "secondary": [
      "lats",
      "wrist-flexors"
    ],
    "movement": "交替攀爬",
    "start": "握稳把手，双足踏实，躯干靠近立柱",
    "steps": [
      "交替向下踩踏并随动上下移把，先小步，再逐渐减速停稳"
    ],
    "safety": "握稳后踩上，先短步慢速，再逐步加幅",
    "mistake": "不要在踏板移动时跳下",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "VersaClimber · SRM 手册",
        "url": "https://versaclimber.com/wp-content/uploads/2023/11/SRM-Manual_2023.pdf#page=24"
      }
    ]
  },
  {
    "id": "eq-096-lesson-1",
    "reviewId": "EQ-096",
    "classification": "自由重量 · 下蹲与起立",
    "name": "安全杠深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-096"
      ],
      [
        "power-cage"
      ]
    ],
    "required": "安全深蹲杠 ＋ 力量训练笼",
    "primaryLabel": "股外侧肌、股内侧肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "primary": [
      "vastus-lateralis",
      "vastus-medialis",
      "glute-max"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ],
    "movement": "下蹲与起立",
    "start": "肩垫靠稳上背，双手握前把，在设好保护杆的架内出杠",
    "steps": [
      "脚掌踩实后屈膝下蹲；在可控深度站起，走回挂钩"
    ],
    "safety": "核对架宽和挂点，先空杠试重心；肩垫不压颈部",
    "mistake": "不要把前把向下硬拉或让垫压颈",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "SB-1 - Rogue Safety Squat Bar - 70LB | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/sb-1-rogue-safety-squat-bar"
      }
    ]
  },
  {
    "id": "eq-098-lesson-1",
    "reviewId": "EQ-098",
    "classification": "自由重量 · 伸髋伸膝",
    "name": "抱袋起立",
    "aliases": [],
    "group": "glutes",
    "options": [
      [
        "eq-098"
      ]
    ],
    "required": "负重训练沙袋",
    "primaryLabel": "臀大肌、股内侧肌、股外侧肌",
    "secondaryLabel": "竖脊肌、肱二头肌",
    "primary": [
      "glute-max",
      "vastus-medialis",
      "vastus-lateralis"
    ],
    "secondary": [
      "erectors",
      "biceps"
    ],
    "movement": "伸髋伸膝",
    "start": "把轻沙袋贴近身体，屈髋膝双臂抱牢",
    "steps": [
      "蹬地站起，袋贴在胸腹前；屈髋膝缓慢放下"
    ],
    "safety": "检查封口，先轻袋练习从地面抱起，勿超装",
    "mistake": "避免圆背猛拽或将袋抛向脸部",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Strongman Sandbags | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strongman/sandbags-stone-molds/strongman-sandbags"
      }
    ]
  },
  {
    "id": "eq-098-lesson-2",
    "reviewId": "EQ-098",
    "classification": "自由重量 · 负重步行",
    "name": "胸前抱袋行走",
    "aliases": [],
    "group": "glutes",
    "options": [
      [
        "eq-098"
      ]
    ],
    "required": "负重训练沙袋",
    "primaryLabel": "臀大肌、股内侧肌、股外侧肌",
    "secondaryLabel": "竖脊肌、肱二头肌",
    "primary": [
      "glute-max",
      "vastus-medialis",
      "vastus-lateralis"
    ],
    "secondary": [
      "erectors",
      "biceps"
    ],
    "movement": "负重步行",
    "start": "站稳后在胸腹前抱住轻袋，保持视线清楚",
    "steps": [
      "迈短步平稳前行，停稳后屈髋膝把袋放在地面"
    ],
    "safety": "检查封口，先轻袋练习从地面抱起，勿超装",
    "mistake": "不要让沙袋遮住视野",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Strongman Sandbags | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strongman/sandbags-stone-molds/strongman-sandbags"
      }
    ]
  },
  {
    "id": "eq-101-lesson-1",
    "reviewId": "EQ-101",
    "classification": "腿臀固定力量 · 斜轨蹲起",
    "name": "反向哈克深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-101"
      ]
    ],
    "required": "双向斜轨哈克深蹲机",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis",
      "glute-max"
    ],
    "secondary": [
      "adductors",
      "erectors"
    ],
    "movement": "斜轨蹲起",
    "start": "按双向机型指引面向肩架，双足踏稳，肩部承托",
    "steps": [
      "解锁滑车，屈髋膝缓降；蹬起后两侧复锁再离开"
    ],
    "safety": "先按机身图确认面向、踏板档和脱钩方向，取空载可控行程；锁止后离机",
    "mistake": "不要套用普通单向哈克机的挂钩操作",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Sport Aretusa · Beta",
        "url": "https://sportaretusa.it/en/equipment/lower-part/hack-squat-reverse-squat-machine-beta"
      }
    ]
  },
  {
    "id": "eq-052-lesson-1",
    "reviewId": "EQ-052",
    "classification": "器械附件 · 髋外展",
    "name": "绳索髋外展",
    "aliases": [],
    "group": "glutes",
    "options": [
      [
        "eq-052"
      ],
      [
        "cable-column",
        "cable-station"
      ]
    ],
    "required": "脚踝绑带 ＋ 单柱滑轮训练器或龙门架",
    "primaryLabel": "臀中肌、臀小肌",
    "secondaryLabel": "腹外斜肌",
    "primary": [
      "glute-med",
      "glute-min"
    ],
    "secondary": [
      "external-oblique"
    ],
    "movement": "髋外展",
    "start": "绑带扣好，身体侧对低滑轮，站稳近侧腿并扶稳",
    "steps": [
      "让远侧腿向侧面移开，在身体仍直立时停住并慢慢收回"
    ],
    "safety": "放稳配重再连接，检查扣合。绕在脚踝上方扣牢，用低位滑轮做后踢；先轻拉检查扣点。",
    "mistake": "不要转腰或把脚向前踢",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Premium Cable Attachments for Functional Trainers and Cable Machines | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/theindex/gear-how-tos/premium-cable-attachments-for-functional-trainers-and-cable-machines"
      }
    ]
  },
  {
    "id": "eq-078-lesson-1",
    "reviewId": "EQ-078",
    "classification": "器械附件 · 伸膝伸髋",
    "name": "地雷管深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-078"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "地雷管旋转底座 ＋ 可装片直杠铃",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis",
      "glute-max"
    ],
    "secondary": [
      "adductors"
    ],
    "movement": "伸膝伸髋",
    "start": "双手托住固定杠的活动端，置于胸前并站稳",
    "steps": [
      "抱稳杠端蹲下，沿杠端弧线起立，稳住再放回"
    ],
    "safety": "按型号固定底座，套入杠并试摆，不靠墙角卡杠",
    "mistake": "避免杠端压在喉部",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Landmines | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strength-equipment/strength-training/landmines"
      }
    ]
  },
  {
    "id": "eq-079-lesson-1",
    "reviewId": "EQ-079",
    "classification": "功能训练工具 · 辅助蹲起",
    "name": "悬挂辅助深蹲",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-079"
      ]
    ],
    "required": "悬挂训练带",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "前臂屈肌群",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis",
      "glute-max"
    ],
    "secondary": [
      "wrist-flexors"
    ],
    "movement": "辅助蹲起",
    "start": "面对固定点，双手握把站稳，两带等长",
    "steps": [
      "屈髋膝下蹲，双腿发力站起，双手仅辅助平衡"
    ],
    "safety": "仅用获准锚点，先垂直试拉，两带等长",
    "mistake": "不要后倒并让全身体重突然拉紧带子",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "TRX® Suspension Trainers",
        "url": "https://www.trxtraining.com/collections/suspension-trainers"
      }
    ]
  },
  {
    "id": "eq-079-lesson-2",
    "reviewId": "EQ-079",
    "classification": "功能训练工具 · 支撑收膝",
    "name": "悬挂屈膝",
    "aliases": [],
    "group": "core",
    "options": [
      [
        "eq-079"
      ]
    ],
    "required": "悬挂训练带",
    "primaryLabel": "腹直肌",
    "secondaryLabel": "腹外斜肌",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "external-oblique"
    ],
    "movement": "支撑收膝",
    "start": "双脚进入低位脚环，双手撑地，肩在腕上",
    "steps": [
      "保持躯干可控，把双膝收向胸腹下方，缓慢伸腿"
    ],
    "safety": "仅用获准锚点，先垂直试拉，两带等长",
    "mistake": "不要塌腰或靠带子来回摆荡",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "TRX® Suspension Trainers",
        "url": "https://www.trxtraining.com/collections/suspension-trainers"
      }
    ]
  },
  {
    "id": "eq-086-lesson-1",
    "reviewId": "EQ-086",
    "classification": "功能训练工具 · 躯干屈曲",
    "name": "球上卷腹",
    "aliases": [],
    "group": "core",
    "options": [
      [
        "eq-086"
      ]
    ],
    "required": "大号健身球",
    "primaryLabel": "腹直肌",
    "secondaryLabel": "腹外斜肌、腹内斜肌",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "external-oblique",
      "internal-oblique"
    ],
    "movement": "躯干屈曲",
    "start": "腰背受球面支撑，双足踩稳，双手交叉胸前",
    "steps": [
      "肋骨朝骨盆靠近，把肩胛微微抬离球面，然后缓慢回落"
    ],
    "safety": "按厂商直径、充气和承重要求使用，地面防滑",
    "mistake": "不要猛拉颈部或让球从身下滚走",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Products – Page 3 – THERABAND Shop",
        "url": "https://theraband.com/collections/all?page=3"
      }
    ]
  },
  {
    "id": "eq-088-lesson-1",
    "reviewId": "EQ-088",
    "classification": "功能训练工具 · 负阻后退步行",
    "name": "向后拖行",
    "aliases": [],
    "group": "quads",
    "options": [
      [
        "eq-088"
      ]
    ],
    "required": "推拉雪橇",
    "primaryLabel": "股内侧肌、股外侧肌",
    "secondaryLabel": "臀大肌、比目鱼肌",
    "primary": [
      "vastus-medialis",
      "vastus-lateralis"
    ],
    "secondary": [
      "glute-max",
      "soleus"
    ],
    "movement": "负阻后退步行",
    "start": "面对装好拖带的雪橇，握紧并后移至带张紧",
    "steps": [
      "观察身后净空，小步交替向后走，逐步减速后放松牵引"
    ],
    "safety": "核对允许地面、推杆插到底，先空载试摩擦",
    "mistake": "倒走前清空跑道，避免绳索绊脚",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Rogue Dog Sled - Push/Pull Weight Training | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/dog-sled?sku=RF0554-P"
      }
    ]
  },
  {
    "id": "eq-057-lesson-1",
    "reviewId": "EQ-057",
    "classification": "肩部固定力量 · 肩外展",
    "name": "站姿器械平举",
    "aliases": [],
    "group": "shoulders",
    "options": [
      [
        "eq-057"
      ]
    ],
    "required": "站姿多方向飞鸟机",
    "primaryLabel": "三角肌中束",
    "secondaryLabel": "斜方肌上束",
    "primary": [
      "delt-middle"
    ],
    "secondary": [
      "trap-upper"
    ],
    "movement": "肩外展",
    "start": "按平举模式固定摆臂，站稳，两手握把，肩放松",
    "steps": [
      "两侧上臂向外抬至舒适高度，停稳后缓慢放下"
    ],
    "safety": "空载选模式，锁定摆臂，先试活动范围",
    "mistake": "不要晃动躯干甩起把手",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Standing multi flight | Panatta Sport〔直连受限〕",
        "url": "https://www.panattasport.com/en/fit-evo/standing-multi-flight/"
      }
    ]
  },
  {
    "id": "eq-051-lesson-1",
    "reviewId": "EQ-051",
    "classification": "器械附件 · 水平推",
    "name": "单臂推胸",
    "aliases": [],
    "group": "chest",
    "options": [
      [
        "eq-051"
      ],
      [
        "cable-column",
        "cable-station"
      ]
    ],
    "required": "单手把手 ＋ 单柱滑轮训练器或龙门架",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部",
    "secondaryLabel": "肱三头肌长头、三角肌前束",
    "primary": [
      "pec-sternocostal",
      "pec-clavicular"
    ],
    "secondary": [
      "triceps-long",
      "delt-anterior"
    ],
    "movement": "水平推",
    "start": "背向滑轮，分腿站稳，一手握胸旁把手",
    "steps": [
      "向前推至肘部接近伸直，身体保持朝前，缓慢回收后换手"
    ],
    "safety": "放稳配重再连接，检查扣合。手掌穿过把环握住手柄，用于单侧侧平举等动作。",
    "mistake": "不要转腰追握把",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Cable Attachments | Life Fitness Shop",
        "url": "https://shop-uk.lifefitness.com/products/cable-attachments"
      }
    ]
  },
  {
    "id": "eq-078-lesson-2",
    "reviewId": "EQ-078",
    "classification": "器械附件 · 水平拉",
    "name": "地雷管划船",
    "aliases": [],
    "group": "back",
    "options": [
      [
        "eq-078"
      ],
      [
        "olympic-bar"
      ]
    ],
    "required": "地雷管旋转底座 ＋ 可装片直杠铃",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中束",
    "secondaryLabel": "肱二头肌、竖脊肌",
    "primary": [
      "lats",
      "rhomboids",
      "trap-middle"
    ],
    "secondary": [
      "biceps",
      "erectors"
    ],
    "movement": "水平拉",
    "start": "确认杠尾锁在底座，跨站杠上，髋后移并握稳杠端握位",
    "steps": [
      "肘向后拉，使活动端靠近上腹，保持背部位置缓慢下放"
    ],
    "safety": "按型号固定底座，套入杠并试摆，不靠墙角卡杠",
    "mistake": "避免用腰部弹起杠铃",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Landmines | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/strength-equipment/strength-training/landmines"
      }
    ]
  },
  {
    "id": "eq-080-lesson-1",
    "reviewId": "EQ-080",
    "classification": "功能训练工具 · 垂直拉",
    "name": "弹力带辅助引体",
    "aliases": [],
    "group": "back",
    "options": [
      [
        "eq-080"
      ],
      [
        "pullup-station"
      ]
    ],
    "required": "闭环弹力带 ＋ 引体向上架",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "肱二头肌、肱肌",
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "brachialis"
    ],
    "movement": "垂直拉",
    "start": "确认使用支持辅助引体的长带，借踏台按说明连接横杆并固定膝部",
    "steps": [
      "握稳横杆，屈肘拉起躯干，再缓慢下放；结束时先回到踏台"
    ],
    "safety": "检查裂纹与锚点，避免回弹方向朝脸",
    "mistake": "防止长带从支撑点滑脱回弹",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Resistance Bands - Strength Equipment Accessories | Rogue Fitness UK〔直连受限〕",
        "url": "https://www.roguefitness.com/gb/strength-equipment/kits-accessories/bands"
      }
    ]
  },
  {
    "id": "eq-080-lesson-2",
    "reviewId": "EQ-080",
    "classification": "功能训练工具 · 肩外旋",
    "name": "弹力带肩外旋",
    "aliases": [],
    "group": "shoulders",
    "options": [
      [
        "eq-080"
      ]
    ],
    "required": "闭环弹力带",
    "primaryLabel": "肩袖外旋肌群",
    "secondaryLabel": "三角肌后束",
    "primary": [
      "cuff-external"
    ],
    "secondary": [
      "delt-posterior"
    ],
    "movement": "肩外旋",
    "start": "屈肘贴身，工作手在远离固定点的一侧握带",
    "steps": [
      "让前臂从腹前向外转动，肘保持原位，再控制带子回到起点"
    ],
    "safety": "检查裂纹与锚点，避免回弹方向朝脸",
    "mistake": "不要转动整个躯干",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Resistance Bands - Strength Equipment Accessories | Rogue Fitness UK〔直连受限〕",
        "url": "https://www.roguefitness.com/gb/strength-equipment/kits-accessories/bands"
      }
    ]
  },
  {
    "id": "eq-080-lesson-3",
    "reviewId": "EQ-080",
    "classification": "功能训练工具 · 髋外展",
    "name": "弹力带髋外展",
    "aliases": [],
    "group": "glutes",
    "options": [
      [
        "eq-080"
      ]
    ],
    "required": "闭环弹力带",
    "primaryLabel": "臀中肌、臀小肌",
    "secondaryLabel": "腹外斜肌",
    "primary": [
      "glute-med",
      "glute-min"
    ],
    "secondary": [
      "external-oblique"
    ],
    "movement": "髋外展",
    "start": "将环带套在双踝上方，一手扶稳，双脚平行",
    "steps": [
      "让一腿向外侧移动，保持骨盆稳定，缓慢收回再换边"
    ],
    "safety": "检查裂纹与锚点，避免回弹方向朝脸",
    "mistake": "不要靠倾斜身体把腿甩高",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Resistance Bands - Strength Equipment Accessories | Rogue Fitness UK〔直连受限〕",
        "url": "https://www.roguefitness.com/gb/strength-equipment/kits-accessories/bands"
      }
    ]
  },
  {
    "id": "eq-081-lesson-1",
    "reviewId": "EQ-081",
    "classification": "功能训练工具 · 双臂波浪",
    "name": "双臂落绳",
    "aliases": [],
    "group": "shoulders",
    "options": [
      [
        "eq-081"
      ]
    ],
    "required": "战绳",
    "primaryLabel": "三角肌前束、背阔肌",
    "secondaryLabel": "腹直肌、臀大肌",
    "primary": [
      "delt-anterior",
      "lats"
    ],
    "secondary": [
      "rectus-abdominis",
      "glute-max"
    ],
    "movement": "双臂波浪",
    "start": "两手握住固定好的绳端，髋膝微屈站稳",
    "steps": [
      "双手同时举起，再同步向下带动绳端，减幅停稳"
    ],
    "safety": "锚点固定、场地留空；先练低幅绳波",
    "mistake": "不要在地面湿滑或锚点松动时进行",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Rogue Conditioning Rope- 50' Power rope | Rogue Fitness〔直连受限〕",
        "url": "https://www.roguefitness.com/conditioning-rope"
      }
    ]
  },
  {
    "id": "eq-057-lesson-2",
    "reviewId": "EQ-057",
    "classification": "肩部固定力量 · 肩水平外展",
    "name": "站姿器械后束飞鸟",
    "aliases": [],
    "group": "shoulders",
    "options": [
      [
        "eq-057"
      ]
    ],
    "required": "站姿多方向飞鸟机",
    "primaryLabel": "三角肌后束",
    "secondaryLabel": "菱形肌、斜方肌中束、肩袖外旋肌群",
    "primary": [
      "delt-posterior"
    ],
    "secondary": [
      "rhomboids",
      "trap-middle",
      "cuff-external"
    ],
    "movement": "肩水平外展",
    "start": "仅选机身图示的后束飞鸟模式。空载调起始角度，双脚踩稳，按图俯身，保持躯干有支撑，双手握住两侧手柄",
    "steps": [
      "肘微屈并维持角度，向两侧打开上臂至舒适位置；不耸肩，控制手柄慢慢合回，等配重落稳再离开"
    ],
    "safety": "空载选模式，锁定摆臂，先试活动范围",
    "mistake": "不要借腰摆动拉开手柄；若机型没有该模式，请勿反向套用其他模式",
    "breathing": "保持自然呼吸，能持续控制动作后再增加负荷。",
    "difficulty": "beginner",
    "sources": [
      {
        "name": "Standing multi flight | Panatta Sport〔直连受限〕",
        "url": "https://www.panattasport.com/en/fit-evo/standing-multi-flight/"
      },
      {
        "name": "Panatta · Standing Multi Flight 肩部模式",
        "url": "https://www.panattasport.com/en/monolith/standing-multi-flight-2/"
      }
    ]
  }
];
