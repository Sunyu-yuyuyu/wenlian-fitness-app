import type { ExistingReview } from './types';

// 由 scripts/reviewed-catalog/import.py 按已确认编号生成。
export const existingReviews: Record<string, ExistingReview> = {
  "seated-machine-chest-press": {
    "reviewId": "EX-001",
    "classification": "胸部 · 水平推",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部",
    "secondaryLabel": "三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "start": "背贴靠垫，双脚踩实，握把在胸中段两侧，手腕与前臂对齐。",
    "sources": [
      {
        "name": "NASM 坐姿器械推胸",
        "url": "https://www.nasm.org/resource-center/exercise-library/chest-press-machine"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/machine-chest-press/"
      }
    ]
  },
  "incline-machine-chest-press": {
    "reviewId": "EX-002",
    "classification": "胸部 · 上斜推",
    "primaryLabel": "胸大肌锁骨部",
    "secondaryLabel": "胸大肌胸肋部、胸大肌腹部、三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "start": "身体靠稳上斜背垫，双手握在上胸两侧，双脚踩实。",
    "sources": [
      {
        "name": "Hammer Strength MTS 使用手册，上斜推胸",
        "url": "https://www.lifefitness.com.au/sb-assets/292045577297161/x/4728f48ac8/mts-manual-11-08a-1-354.pdf#page=12"
      }
    ]
  },
  "pec-deck-fly": {
    "reviewId": "EX-003",
    "classification": "胸部 · 肩水平内收",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部",
    "secondaryLabel": "三角肌前束",
    "start": "背贴垫，双脚踩稳，前臂或双手接触摆臂，肩部处在舒适张开位。",
    "sources": [
      {
        "name": "HOIST 蝴蝶机使用手册",
        "url": "https://hoistfitnesscom.s3.amazonaws.com/Resources/OwnerManuals/RS-1302-OM.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/pec-deck/"
      }
    ]
  },
  "dumbbell-bench-press": {
    "reviewId": "EX-004",
    "classification": "胸部 · 水平推",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部、胸大肌腹部",
    "secondaryLabel": "三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "start": "仰卧平凳，头、上背和臀受支撑，双脚踩地，双铃在胸两侧。",
    "sources": [
      {
        "name": "ACE 哑铃胸推（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/19/chest-press/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-chest-press/"
      }
    ]
  },
  "incline-dumbbell-press": {
    "reviewId": "EX-005",
    "classification": "胸部 · 上斜推",
    "primaryLabel": "胸大肌锁骨部",
    "secondaryLabel": "胸大肌胸肋部、胸大肌腹部、三角肌前束、肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "start": "靠稳已锁定的上斜凳，双脚踩地，两铃置上胸两侧。",
    "sources": [
      {
        "name": "ACE 上斜哑铃推胸（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/"
      },
      {
        "name": "不同卧推倾角与胸大肌区域参与的研究（本次直连未取到正文，待核实）",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33049982/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-incline-press/"
      }
    ]
  },
  "cable-fly": {
    "reviewId": "EX-006",
    "classification": "胸部 · 肩水平内收",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部",
    "secondaryLabel": "三角肌前束",
    "start": "双手握把，在两出绳点之间略向前迈步，分腿站稳，肘微屈。",
    "sources": [
      {
        "name": "StrengthLog 绳索动作与技术",
        "url": "https://www.strengthlog.com/best-cable-exercises/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/standing-cable-chest-fly/"
      }
    ]
  },
  "db-fly": {
    "reviewId": "EX-007",
    "classification": "胸部 · 肩水平内收",
    "primaryLabel": "胸大肌胸肋部、胸大肌锁骨部",
    "secondaryLabel": "三角肌前束",
    "start": "仰卧平凳，两只哑铃在胸前上方相对，肘微屈。",
    "sources": [
      {
        "name": "StrengthLog · 平凳哑铃飞鸟",
        "url": "https://www.strengthlog.com/dumbbell-chest-fly/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-chest-fly/"
      }
    ]
  },
  "lat-pulldown": {
    "reviewId": "EX-008",
    "classification": "背部 · 垂直拉",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "大圆肌、肱二头肌、肱肌、肱桡肌、斜方肌下束、菱形肌、前臂屈肌群",
    "start": "坐稳于压腿垫下，双手对称握杆，胸廓保持稳定。",
    "sources": [
      {
        "name": "NASM 高位下拉动作与握法",
        "url": "https://www.nasm.org/resource-center/blog/training/the-biomechanics-of-the-lat-pulldown-muscles-grip-and-form"
      },
      {
        "name": "斯特灵大学 Cybex 器械操作手册",
        "url": "https://sportsciencesafety.stir.ac.uk/wp-content/uploads/2020/09/SOPcybexResistanceMachines.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/lat-pulldown-with-pronated-grip/"
      },
      {
        "name": "StrengthLog 对握下拉动作指引",
        "url": "https://www.strengthlog.com/neutral-close-grip-lat-pulldown/"
      }
    ]
  },
  "neutral-lat-pulldown": {
    "reviewId": "EX-008",
    "classification": "背部 · 垂直拉",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "大圆肌、肱二头肌、肱肌、肱桡肌、斜方肌下束、菱形肌、前臂屈肌群",
    "start": "坐稳于压腿垫下，双手对称握杆，胸廓保持稳定。",
    "sources": [
      {
        "name": "NASM 高位下拉动作与握法",
        "url": "https://www.nasm.org/resource-center/blog/training/the-biomechanics-of-the-lat-pulldown-muscles-grip-and-form"
      },
      {
        "name": "斯特灵大学 Cybex 器械操作手册",
        "url": "https://sportsciencesafety.stir.ac.uk/wp-content/uploads/2020/09/SOPcybexResistanceMachines.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/lat-pulldown-with-pronated-grip/"
      },
      {
        "name": "StrengthLog 对握下拉动作指引",
        "url": "https://www.strengthlog.com/neutral-close-grip-lat-pulldown/"
      }
    ]
  },
  "seated-cable-row": {
    "reviewId": "EX-009",
    "classification": "背部 · 水平拉",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中束",
    "secondaryLabel": "大圆肌、三角肌后束、肱二头肌、肱肌、肱桡肌、竖脊肌、前臂屈肌群",
    "start": "双脚抵踏板、膝微屈，握把在身前，上身稳定。",
    "sources": [
      {
        "name": "PureGym 教练示范，坐姿绳索划船（本次直连未取到正文，待核实）",
        "url": "https://www.puregym.com/exercises/back/rows/seated-cable-row/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/cable-close-grip-seated-row/"
      }
    ]
  },
  "chest-supported-machine-row": {
    "reviewId": "EX-010",
    "classification": "背部 · 水平拉",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中束",
    "secondaryLabel": "大圆肌、三角肌后束、肱二头肌、肱肌、肱桡肌",
    "start": "胸贴胸垫，双脚踩稳，双手握在身前，肩放松。",
    "sources": [
      {
        "name": "ACE 带胸垫的坐姿划船（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/168/seated-row/"
      },
      {
        "name": "Life Fitness 坐姿划船设备手册",
        "url": "https://www.lftechsupport.com/c/document_library/get_file?folderId=1625614&name=DLFE-116805.pdf&p_l_id=1691375"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/seated-machine-row/"
      }
    ]
  },
  "assisted-pull-up": {
    "reviewId": "EX-011",
    "classification": "背部 · 垂直拉",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "大圆肌、肱二头肌、肱肌、肱桡肌、斜方肌下束、前臂屈肌群",
    "start": "握牢高处把手，按图进入辅助托垫，待垫稳定再起拉。",
    "sources": [
      {
        "name": "香港大学运动中心辅助引体器械指引",
        "url": "https://www.cse.hku.hk/document/exercises-SHSC-UpperBack.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/assisted-pull-up/"
      }
    ]
  },
  "dumbbell-shrug": {
    "reviewId": "EX-012",
    "classification": "背部 · 肩胛骨上提",
    "primaryLabel": "斜方肌上束",
    "secondaryLabel": "前臂屈肌群",
    "start": "双脚踩实，双手各握哑铃垂在身体两侧，头颈自然。",
    "sources": [
      {
        "name": "PureGym 哑铃耸肩示范（本次直连未取到正文，待核实）",
        "url": "https://www.puregym.com/exercises/back/shrugs/dumbbell-shrug/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-shrug/"
      }
    ]
  },
  "seated-back-extension": {
    "reviewId": "EX-013",
    "classification": "背部 · 躯干伸展",
    "primaryLabel": "竖脊肌",
    "secondaryLabel": "项目未细分，待核实",
    "start": "坐稳并固定骨盆，上背接触阻力垫，双脚踩实。",
    "sources": [
      {
        "name": "Life Fitness 坐姿背伸机说明",
        "url": "https://shop.lifefitness.com/products/axiom-series-abdominal-back-extension"
      }
    ]
  },
  "pullup": {
    "reviewId": "EX-014",
    "classification": "背部 · 垂直拉",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "肱二头肌、肱肌、大圆肌、斜方肌下束",
    "start": "借踏台握住横杆，双足离开支撑后先停止摇摆。",
    "sources": [
      {
        "name": "StrengthLog · 正握引体向上（本次直连未取到正文，待核实）",
        "url": "https://www.strengthlog.com/pull-up/"
      },
      {
        "name": "StrengthLog 同类动作技术〔直连受限〕",
        "url": "https://www.strengthlog.com/pull-up/"
      }
    ]
  },
  "straight-pulldown": {
    "reviewId": "EX-015",
    "classification": "背部 · 肩伸展",
    "primaryLabel": "背阔肌、大圆肌",
    "secondaryLabel": "肱三头肌长头、腹直肌",
    "start": "面对高滑轮，髋略向后，两手握杆、肘保留小弯度。",
    "sources": [
      {
        "name": "StrengthLog 绳索动作与技术",
        "url": "https://www.strengthlog.com/best-cable-exercises/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/straight-arm-lat-pulldown/"
      }
    ]
  },
  "db-row": {
    "reviewId": "EX-016",
    "classification": "背部 · 肩伸展与屈肘",
    "primaryLabel": "背阔肌、菱形肌、斜方肌中束",
    "secondaryLabel": "肱二头肌、三角肌后束",
    "start": "一手撑稳凳面，髋后移，另一手持铃自然垂下。",
    "sources": [
      {
        "name": "StrengthLog · 支撑单臂哑铃划船",
        "url": "https://www.strengthlog.com/dumbbell-row/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-row/"
      }
    ]
  },
  "kneeling-pulldown": {
    "reviewId": "EX-017",
    "classification": "背部 · 垂直拉",
    "primaryLabel": "背阔肌",
    "secondaryLabel": "肱二头肌、肱肌、大圆肌",
    "start": "面向高滑轮跪稳，握把在上方，保持肋骨和骨盆相对稳定。",
    "sources": [
      {
        "name": "StrengthLog 绳索动作与技术",
        "url": "https://www.strengthlog.com/best-cable-exercises/"
      }
    ]
  },
  "machine-shoulder-press": {
    "reviewId": "EX-018",
    "classification": "肩部 · 垂直推",
    "primaryLabel": "三角肌前束、三角肌中束",
    "secondaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、斜方肌上束、斜方肌下束",
    "start": "背靠座垫，握把在双肩两侧，脚掌踩稳。",
    "sources": [
      {
        "name": "Life Fitness Axiom 肩推器械手册",
        "url": "https://www.lftechsupport.com/c/document_library/get_file?folderId=11253354&name=DLFE-121420.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/machine-shoulder-press/"
      }
    ]
  },
  "seated-dumbbell-shoulder-press": {
    "reviewId": "EX-019",
    "classification": "肩部 · 垂直推",
    "primaryLabel": "三角肌前束、三角肌中束",
    "secondaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头、斜方肌上束、斜方肌下束",
    "start": "坐稳并靠好凳背，双手持铃于肩旁，前臂接近竖直。",
    "sources": [
      {
        "name": "ACE 坐姿哑铃肩推（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/45/seated-overhead-press/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/seated-dumbbell-shoulder-press/"
      }
    ]
  },
  "machine-lateral-raise": {
    "reviewId": "EX-020",
    "classification": "肩部 · 肩外展",
    "primaryLabel": "三角肌中束",
    "secondaryLabel": "斜方肌上束、斜方肌下束",
    "start": "坐稳，两侧上臂抵垫或握好把手，肩放松。",
    "sources": [
      {
        "name": "Matrix Aura 侧平举机设置与示范（本次直连未取到正文，待核实）",
        "url": "https://www.youtube.com/watch?v=sEhjeYuf--Q"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/machine-lateral-raise/"
      }
    ]
  },
  "cable-lateral-raise": {
    "reviewId": "EX-021",
    "classification": "肩部 · 肩外展",
    "primaryLabel": "三角肌中束",
    "secondaryLabel": "斜方肌上束、斜方肌下束",
    "start": "侧身站在低滑轮旁，训练侧握把，躯干稳定，肘略屈。",
    "sources": [
      {
        "name": "PureGym 教练示范，绳索侧平举（本次直连未取到正文，待核实）",
        "url": "https://www.puregym.com/exercises/arms-and-shoulders/lateral-raises/cable-lateral-raise/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/cable-lateral-raise/"
      }
    ]
  },
  "machine-reverse-fly": {
    "reviewId": "EX-022",
    "classification": "肩部 · 肩水平外展",
    "primaryLabel": "三角肌后束",
    "secondaryLabel": "菱形肌、斜方肌中束",
    "start": "按后肩模式面向胸垫坐稳，双手握前方把手，肘略屈。",
    "sources": [
      {
        "name": "Life Fitness 双用蝴蝶机与后肩模式",
        "url": "https://shop.lifefitness.com/products/axiom-series-pectoral-fly-rear-deltoid"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/reverse-machine-fly/"
      }
    ]
  },
  "face-pull": {
    "reviewId": "EX-023",
    "classification": "肩部 · 肩水平外展与外旋",
    "primaryLabel": "三角肌后束、斜方肌中束、菱形肌",
    "secondaryLabel": "肱二头肌、斜方肌下束",
    "start": "面对高滑轮握绳端，后退至绳索张紧，双脚踩稳。",
    "sources": [
      {
        "name": "StrengthLog 绳索动作与技术",
        "url": "https://www.strengthlog.com/best-cable-exercises/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/face-pull/"
      }
    ]
  },
  "db-lateral": {
    "reviewId": "EX-024",
    "classification": "肩部 · 肩外展",
    "primaryLabel": "三角肌中束",
    "secondaryLabel": "斜方肌上束、斜方肌下束",
    "start": "直立持铃在身体两侧，肘微弯，肩自然下沉。",
    "sources": [
      {
        "name": "StrengthLog · 站姿哑铃侧平举",
        "url": "https://www.strengthlog.com/dumbbell-lateral-raise/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-lateral-raise/"
      }
    ]
  },
  "dumbbell-curl": {
    "reviewId": "EX-025",
    "classification": "手臂 · 屈肘",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群",
    "start": "持轻哑铃，躯干稳定，上臂靠近身体两侧。",
    "sources": [
      {
        "name": "ACE 坐姿哑铃弯举（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/44/seated-biceps-curl/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-curl/"
      }
    ]
  },
  "cable-curl": {
    "reviewId": "EX-026",
    "classification": "手臂 · 屈肘",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群",
    "start": "面向低滑轮，持把站稳，两肘靠近身侧。",
    "sources": [
      {
        "name": "ACE 弯举与绳索变化动作（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/pros/expert-articles/9033/building-better-biceps-evidence-based-exercises-for-strength-and-function/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/cable-curl-with-bar/"
      }
    ]
  },
  "preacher-curl": {
    "reviewId": "EX-027",
    "classification": "手臂 · 支撑屈肘",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌",
    "start": "坐稳牧师凳，上臂贴斜垫，单手持铃，肘留少许弯度。",
    "sources": [
      {
        "name": "Catalyst Athletics 教练示范，单手哑铃牧师凳弯举",
        "url": "https://www.catalystathletics.com/exercise/889/Single-Arm-Dumbbell-Preacher-Curl/"
      }
    ]
  },
  "barbell-curl": {
    "reviewId": "EX-028",
    "classification": "手臂 · 屈肘",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群",
    "start": "站立，掌心向前握杠于大腿前，肘在身侧。",
    "sources": [
      {
        "name": "ACE 杠铃弯举（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/70/bicep-curl/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/barbell-curl/"
      },
      {
        "name": "StrengthLog · 站姿 EZ 杠弯举",
        "url": "https://www.strengthlog.com/barbell-curl/"
      }
    ]
  },
  "ez-curl": {
    "reviewId": "EX-028",
    "classification": "手臂 · 屈肘",
    "primaryLabel": "肱二头肌、肱肌",
    "secondaryLabel": "肱桡肌、前臂屈肌群",
    "start": "站立，掌心向前握杠于大腿前，肘在身侧。",
    "sources": [
      {
        "name": "ACE 杠铃弯举（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/70/bicep-curl/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/barbell-curl/"
      },
      {
        "name": "StrengthLog · 站姿 EZ 杠弯举",
        "url": "https://www.strengthlog.com/barbell-curl/"
      }
    ]
  },
  "rope-pushdown": {
    "reviewId": "EX-029",
    "classification": "手臂 · 伸肘",
    "primaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "secondaryLabel": "前臂屈肌群",
    "start": "面向高滑轮，握绳两端，屈肘贴近身侧，肩放松。",
    "sources": [
      {
        "name": "ACE 绳索下压（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/tricep-pushdown-with-rope/"
      }
    ]
  },
  "cable-overhead-extension": {
    "reviewId": "EX-030",
    "classification": "手臂 · 过顶伸肘",
    "primaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "secondaryLabel": "腹直肌",
    "start": "背向滑轮站稳，上臂举过头，双手握住头后绳端。",
    "sources": [
      {
        "name": "PureGym 教练示范，过顶臂屈伸（本次直连未取到正文，待核实）",
        "url": "https://www.puregym.com/exercises/arms-and-shoulders/tricep-extension/overhead-tricep-extension/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/overhead-cable-triceps-extension/"
      },
      {
        "name": "肱三头肌训练干预研究〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35819335/"
      }
    ]
  },
  "seated-dip": {
    "reviewId": "EX-031",
    "classification": "手臂 · 下压推",
    "primaryLabel": "肱三头肌长头、肱三头肌外侧头、肱三头肌内侧头",
    "secondaryLabel": "胸大肌胸肋部、胸大肌腹部、三角肌前束、胸小肌",
    "start": "坐稳并贴靠垫，双手握住身旁把手，保持手腕中立。",
    "sources": [
      {
        "name": "Technogym 坐姿双杠下压机（本次直连未取到正文，待核实）",
        "url": "https://www.technogym.com/en-US/product/pure-strength-seated-dip_MG55.html"
      },
      {
        "name": "Life Fitness Plate Loaded Seated Dip | Life Fitness",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/life-fitness-seated-dip"
      }
    ]
  },
  "parallel-dip": {
    "reviewId": "EX-032",
    "classification": "手臂 · 撑体屈伸肘",
    "primaryLabel": "肱三头肌长头、肱三头肌内侧头、肱三头肌外侧头、胸大肌胸肋部",
    "secondaryLabel": "三角肌前束",
    "start": "借踏台撑上双杠，肩远离耳朵，待身体稳定后开始下降。",
    "sources": [
      {
        "name": "StrengthLog · 自重双杠臂屈伸",
        "url": "https://www.strengthlog.com/bar-dip/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/bar-dip/"
      }
    ]
  },
  "assist-dip": {
    "reviewId": "EX-033",
    "classification": "手臂 · 辅助撑体推",
    "primaryLabel": "肱三头肌长头、肱三头肌内侧头、肱三头肌外侧头、胸大肌胸肋部",
    "secondaryLabel": "三角肌前束",
    "start": "先握稳双杠，再按机身图进入辅助托垫，身体居中。",
    "sources": [
      {
        "name": "StrengthLog · 辅助双杠臂屈伸",
        "url": "https://www.strengthlog.com/assisted-dips/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/assisted-dips/"
      }
    ]
  },
  "machine-crunch": {
    "reviewId": "EX-034",
    "classification": "腹部与核心 · 躯干屈曲",
    "primaryLabel": "腹直肌",
    "secondaryLabel": "腹外斜肌、腹内斜肌",
    "start": "坐稳，脚按标示支撑，胸前垫或肩部垫贴好。",
    "sources": [
      {
        "name": "Life Fitness Circuit 器械卷腹使用手册",
        "url": "https://www.lftechsupport.com/c/document_library/get_file?folderId=1625614&name=DLFE-116805.pdf&p_l_id=1691375"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/machine-crunch/"
      }
    ]
  },
  "dead-bug": {
    "reviewId": "EX-035",
    "classification": "腹部与核心 · 躯干抗伸展",
    "primaryLabel": "腹直肌、腹外斜肌、腹内斜肌",
    "secondaryLabel": "腹横肌",
    "start": "仰卧，双臂伸向上方，抬腿屈髋屈膝，躯干稳定。",
    "sources": [
      {
        "name": "NASM 死虫式",
        "url": "https://www.nasm.org/resource-center/exercise-library/dead-bug"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dead-bugs/"
      }
    ]
  },
  "forearm-plank": {
    "reviewId": "EX-036",
    "classification": "腹部与核心 · 躯干抗伸展",
    "primaryLabel": "腹直肌、腹外斜肌、腹内斜肌",
    "secondaryLabel": "腹横肌、臀大肌",
    "start": "双肘置肩下、前臂撑垫，双脚向后伸，头髋足成线。",
    "sources": [
      {
        "name": "ACE 前臂平板支撑（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/32/front-plank/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/plank/"
      }
    ]
  },
  "pallof-press": {
    "reviewId": "EX-037",
    "classification": "腹部与核心 · 躯干抗旋转",
    "primaryLabel": "腹外斜肌、腹内斜肌",
    "secondaryLabel": "腹直肌、腹横肌",
    "start": "侧对滑轮站稳，双手把把手收在胸前，绳索张紧。",
    "sources": [
      {
        "name": "ACE 抗旋转动作教学（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/pros/expert-articles/5625/7-exercises-to-create-an-anti-rotation-progression-sequence/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/pallof-press/"
      }
    ]
  },
  "knee-side-plank": {
    "reviewId": "EX-038",
    "classification": "腹部与核心 · 躯干抗侧屈",
    "primaryLabel": "腹外斜肌、腹内斜肌、腰方肌",
    "secondaryLabel": "腹横肌、臀中肌",
    "start": "侧卧屈膝，前臂撑垫，肘在肩下，上下膝相叠。",
    "sources": [
      {
        "name": "ACE 屈膝侧桥（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/blog/5131/core-strengthening-exercises-that-help-with-back-injury-rehab/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/kneeling-side-plank/"
      }
    ]
  },
  "glute-bridge": {
    "reviewId": "EX-039",
    "classification": "臀部 · 伸髋",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "股二头肌、半腱肌、半膜肌、竖脊肌",
    "start": "仰卧屈膝，双脚踩地与髋约同宽，手臂放身旁。",
    "sources": [
      {
        "name": "ACE 臀桥（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/glute-bridge/"
      }
    ]
  },
  "machine-hip-thrust": {
    "reviewId": "EX-040",
    "classification": "臀部 · 伸髋",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "股二头肌、半腱肌、半膜肌、内收肌群",
    "start": "上背受支撑，按说明扣好髋前阻力垫或绑带，双脚踩稳。",
    "sources": [
      {
        "name": "Nautilus Glute Drive 厂商器械说明",
        "url": "https://www.corehandf.com/products/nautilus-plate-loaded-glute-drive"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/hip-thrust-machine/"
      }
    ]
  },
  "hip-abduction": {
    "reviewId": "EX-041",
    "classification": "臀部 · 髋外展",
    "primaryLabel": "臀中肌、臀小肌",
    "secondaryLabel": "臀大肌",
    "start": "坐稳靠垫，大腿外侧贴垫，按图设好起始角度。",
    "sources": [
      {
        "name": "Life Fitness 坐姿髋外展机厂商说明",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-sit-stand-hip-abductor"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/hip-abduction-machine/"
      },
      {
        "name": "Rehabilitation Exercises for the Gluteus Minimus Muscle Segments: An Electromyography Study.〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29584533/"
      }
    ]
  },
  "cable-glute-kickback": {
    "reviewId": "EX-042",
    "classification": "臀部 · 伸髋",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "股二头肌、半腱肌、半膜肌、臀中肌",
    "start": "训练脚扣好低滑轮绑带，面对固定支撑，站稳另一腿。",
    "sources": [
      {
        "name": "PureGym 教练示范，绳索后踢腿（本次直连未取到正文，待核实）",
        "url": "https://www.puregym.com/exercises/glutes/glute-kickbacks/cable-kickbacks/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/cable-glute-kickback/"
      }
    ]
  },
  "machine-kickback": {
    "reviewId": "EX-043",
    "classification": "臀部 · 伸髋",
    "primaryLabel": "臀大肌",
    "secondaryLabel": "股二头肌、半腱肌、半膜肌",
    "start": "躯干按标示靠稳，支撑脚踩实，训练脚抵住后蹬踏板。",
    "sources": [
      {
        "name": "StrengthLog · 站姿器械后蹬腿",
        "url": "https://www.strengthlog.com/standing-glute-kickback-in-machine/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/standing-glute-kickback-in-machine/"
      }
    ]
  },
  "trap-deadlift": {
    "reviewId": "EX-044",
    "classification": "臀部 · 伸髋与伸膝",
    "primaryLabel": "臀大肌、股外侧肌、股内侧肌",
    "secondaryLabel": "竖脊肌、股二头肌、前臂屈肌群",
    "start": "站在六角杠中央，屈髋屈膝，对称握住同高的两把手。",
    "sources": [
      {
        "name": "StrengthLog · 六角杠硬拉",
        "url": "https://www.strengthlog.com/trap-bar-deadlift/"
      }
    ]
  },
  "seated-leg-press": {
    "reviewId": "EX-045",
    "classification": "腿部 · 蹬伸",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "start": "坐稳靠垫，双脚全掌踏板，膝盖朝向脚尖，骨盆贴稳。",
    "sources": [
      {
        "name": "ACE 坐姿腿举（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/154/seated-leg-press/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/leg-press/"
      }
    ]
  },
  "leg-extension": {
    "reviewId": "EX-046",
    "classification": "腿部 · 伸膝",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌",
    "secondaryLabel": "项目未细分，待核实",
    "start": "膝与机器转轴对齐，靠背支撑躯干，小腿前侧抵滚垫。",
    "sources": [
      {
        "name": "香港大学运动中心 Technogym 腿屈伸器械指引",
        "url": "https://www.cse.hku.hk/document/exercises-FHSC-GlutesQuadsHip.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/leg-extension/"
      }
    ]
  },
  "hack-squat": {
    "reviewId": "EX-047",
    "classification": "腿部 · 下蹲与起立",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群",
    "start": "背靠滑车垫、双肩入肩垫，脚掌踩稳平台，双手握把。",
    "sources": [
      {
        "name": "Hammer Strength 哈克深蹲设备说明",
        "url": "https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hack-squat"
      },
      {
        "name": "Life Fitness 哈克深蹲等设备的锁钩说明（本次直连未取到正文，待核实）",
        "url": "https://support.lifefitness.com/hc/en-us/articles/44439937512343-Cybex-Hammer-Strength-Life-Fitness-Locking-Hook-Engagement"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/hack-squat-machine/"
      }
    ]
  },
  "goblet-squat": {
    "reviewId": "EX-048",
    "classification": "腿部 · 下蹲与起立",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌、腹直肌",
    "start": "双手托住铃靠近胸口，双脚踩稳，膝盖朝向脚尖。",
    "sources": [
      {
        "name": "NASM 高脚杯深蹲",
        "url": "https://www.nasm.org/resource-center/exercise-library/goblet-squat"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/goblet-squat/"
      }
    ]
  },
  "upright-cycling": {
    "reviewId": "EX-049",
    "classification": "有氧专项 · 有氧骑行",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌",
    "secondaryLabel": "臀大肌、腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "start": "座杆锁好，坐稳持把，双脚踩踏板，最低点膝略弯。",
    "sources": [
      {
        "name": "Life Fitness 直立健身车座高调节（本次直连未取到正文，待核实）",
        "url": "https://support.lifefitness.com/hc/en-us/articles/42862231037335-How-to-Adjust-the-Seat-on-Your-Life-Fitness-Atmos-Upright-Bike"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/stationary-bike/"
      },
      {
        "name": "Integrity Lifecycle Upright Exercise Bike | Shop Life Fitness",
        "url": "https://shop.lifefitness.com/products/integrity-lifecycle-upright-exercise-bike"
      }
    ]
  },
  "smith-squat": {
    "reviewId": "EX-050",
    "classification": "腿部 · 伸髋与伸膝",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "start": "置好安全挡，杠靠上背肌肉，双脚踩稳后按本机方式脱钩。",
    "sources": [
      {
        "name": "StrengthLog · 史密斯深蹲",
        "url": "https://www.strengthlog.com/smith-machine-squat/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/smith-machine-squat/"
      }
    ]
  },
  "rack-squat": {
    "reviewId": "EX-051",
    "classification": "腿部 · 伸髋与伸膝",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌、臀大肌",
    "secondaryLabel": "内收肌群、竖脊肌",
    "start": "设保护杆，杠稳放上背，握牢出架，后退站稳。",
    "sources": [
      {
        "name": "StrengthLog · 架内杠铃深蹲",
        "url": "https://www.strengthlog.com/squat/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/squat/"
      }
    ]
  },
  "treadmill-walk": {
    "reviewId": "EX-052",
    "classification": "有氧专项 · 交替迈步与蹬地",
    "primaryLabel": "臀大肌、股内侧肌、股外侧肌、比目鱼肌",
    "secondaryLabel": "胫骨前肌、臀中肌",
    "start": "站在固定边条，夹好急停绳，从最低步行速度踏上跑带。",
    "sources": [
      {
        "name": "Schwinn 对应机型操作手册",
        "url": "https://global.schwinnfitness.com/pages/product-manuals"
      },
      {
        "name": "Hammer Strength / Life Fitness · treadmills",
        "url": "https://www.lifefitness.com/en-us/catalog/cardio/treadmills"
      }
    ]
  },
  "elliptical-stride": {
    "reviewId": "EX-053",
    "classification": "有氧专项 · 髋膝交替屈伸",
    "primaryLabel": "臀大肌、股外侧肌、股内侧肌",
    "secondaryLabel": "比目鱼肌、臀中肌",
    "start": "踩稳两侧踏板，握好把手，先小幅慢速启动。",
    "sources": [
      {
        "name": "Schwinn 对应机型操作手册",
        "url": "https://global.schwinnfitness.com/pages/product-manuals"
      },
      {
        "name": "Integrity+ Elliptical Cross-Trainer | Life Fitness",
        "url": "https://www.lifefitness.com/en-us/catalog/cardio/ellipticals/integrity-cardio-elliptical-cross-trainer"
      }
    ]
  },
  "spin-cycling": {
    "reviewId": "EX-054",
    "classification": "有氧专项 · 交替伸髋伸膝",
    "primaryLabel": "股外侧肌、股内侧肌、股直肌",
    "secondaryLabel": "臀大肌、比目鱼肌",
    "start": "坐稳调好高度的车座，固定脚部，与车把保持舒适距离。",
    "sources": [
      {
        "name": "Schwinn 对应机型操作手册",
        "url": "https://global.schwinnfitness.com/pages/product-manuals"
      },
      {
        "name": "IC7 Indoor Cycle | Life Fitness Shop",
        "url": "https://shop.lifefitness.com/products/ic7-indoor-cycle"
      }
    ]
  },
  "erg-row": {
    "reviewId": "EX-055",
    "classification": "有氧专项 · 蹬腿、伸髋与水平拉",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌、背阔肌",
    "secondaryLabel": "竖脊肌、肱二头肌、菱形肌",
    "start": "脚带扣稳，滑座向前，臂伸直、膝屈，身体自髋略前倾。",
    "sources": [
      {
        "name": "Concept2 划船技术",
        "url": "https://www.concept2.com/training/rowing-technique"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/rowing-machine/"
      },
      {
        "name": "Concept2 RowErg Rowing Machine",
        "url": "https://www.concept2.com/ergs/rowerg?xs=1"
      }
    ]
  },
  "stair-climb": {
    "reviewId": "EX-056",
    "classification": "有氧专项 · 交替伸髋与伸膝",
    "primaryLabel": "臀大肌、股内侧肌、股外侧肌",
    "secondaryLabel": "比目鱼肌、臀中肌",
    "start": "扶稳把手，准备好紧急停止，低速时逐脚踩稳梯级。",
    "sources": [
      {
        "name": "Life Fitness PowerMill 楼梯机操作手册",
        "url": "https://www.lftechsupport.com/c/document_library/get_file?folderId=4454135&name=DLFE-102707.pdf"
      },
      {
        "name": "Life Fitness PowerMill Specifications – Life Fitness Support Hub〔直连受限〕",
        "url": "https://support.lifefitness.com/hc/en-us/articles/16427781253783-Life-Fitness-PowerMill-Specifications"
      }
    ]
  },
  "fan-cycling": {
    "reviewId": "EX-057",
    "classification": "有氧专项 · 蹬踏与交替推拉",
    "primaryLabel": "股内侧肌、股外侧肌、臀大肌",
    "secondaryLabel": "背阔肌、肱三头肌外侧头、肱二头肌",
    "start": "坐稳，双手握活动把，双脚踩好踏板，从轻缓蹬踏开始。",
    "sources": [
      {
        "name": "Schwinn 对应机型操作手册",
        "url": "https://global.schwinnfitness.com/pages/product-manuals"
      },
      {
        "name": "AssaultBike Classic – Assault Fitness",
        "url": "https://assaultfitness.com/bikes/assault-bike-classic/"
      }
    ]
  },
  "seated-leg-curl": {
    "reviewId": "EX-058",
    "classification": "腿部 · 屈膝",
    "primaryLabel": "股二头肌、半腱肌、半膜肌",
    "secondaryLabel": "腓肠肌内侧头、腓肠肌外侧头",
    "start": "背靠垫，大腿压垫固定，膝与转轴对齐，小腿后侧抵滚垫。",
    "sources": [
      {
        "name": "NASM 坐姿腿弯举",
        "url": "https://www.nasm.org/workout-exercise-guidance/default?slug=seated-leg-curl"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/seated-leg-curl/"
      },
      {
        "name": "Greater Hamstrings Muscle Hypertrophy but Similar Damage Protection after Training at Long versus Short Muscle Lengths.〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33009197/"
      }
    ]
  },
  "prone-leg-curl": {
    "reviewId": "EX-059",
    "classification": "腿部 · 屈膝",
    "primaryLabel": "股二头肌、半腱肌、半膜肌",
    "secondaryLabel": "腓肠肌内侧头、腓肠肌外侧头",
    "start": "俯卧趴稳，双膝靠近转轴，小腿后侧抵垫，双手扶稳。",
    "sources": [
      {
        "name": "Technogym 俯卧腿弯举机（本次直连未取到正文，待核实）",
        "url": "https://www.technogym.com/en-GB/product/selection-900-prone-leg-curl_MNUP.html"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/lying-leg-curl/"
      },
      {
        "name": "Greater Hamstrings Muscle Hypertrophy but Similar Damage Protection after Training at Long versus Short Muscle Lengths.〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33009197/"
      }
    ]
  },
  "dumbbell-rdl": {
    "reviewId": "EX-060",
    "classification": "腿部 · 髋铰链",
    "primaryLabel": "股二头肌、半腱肌、半膜肌、臀大肌",
    "secondaryLabel": "竖脊肌、内收肌群、前臂屈肌群、前臂伸肌群",
    "start": "站立，膝微屈，双手持哑铃贴近大腿前方。",
    "sources": [
      {
        "name": "NASM 哑铃罗马尼亚硬拉",
        "url": "https://www.nasm.org/resource-center/exercise-library/dumbbell-romanian-deadlift"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-romanian-deadlift/"
      }
    ]
  },
  "standing-calf-raise": {
    "reviewId": "EX-061",
    "classification": "腿部 · 踝跖屈",
    "primaryLabel": "腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "secondaryLabel": "项目未细分，待核实",
    "start": "肩垫位置调好，双脚前掌稳踩平台，脚跟可上下移动。",
    "sources": [
      {
        "name": "Cybex 站姿提踵设备说明（本次直连未取到正文，待核实）",
        "url": "https://locator.lifefitness.com/vr1-standing-calf-raise.aspx"
      },
      {
        "name": "NASM 小腿训练",
        "url": "https://www.nasm.org/resource-center/blog/training/calf-training-how-to-program-this-stubborn-muscle-group-for-clients"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/standing-calf-raise/"
      },
      {
        "name": "Triceps surae muscle hypertrophy is greater after standing versus seated calf-raise training.〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38156065/"
      }
    ]
  },
  "seated-calf-raise": {
    "reviewId": "EX-062",
    "classification": "腿部 · 屈膝踝跖屈",
    "primaryLabel": "比目鱼肌",
    "secondaryLabel": "腓肠肌内侧头、腓肠肌外侧头",
    "start": "坐稳，前脚掌踩上平台，压垫在大腿远端，脚跟可移动。",
    "sources": [
      {
        "name": "香港大学运动中心 Hammer Strength 坐姿提踵指引",
        "url": "https://cse.hku.hk/document/exercises-SHSC-Calf.pdf"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/seated-calf-raise/"
      },
      {
        "name": "Triceps surae muscle hypertrophy is greater after standing versus seated calf-raise training.〔直连受限〕",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38156065/"
      }
    ]
  },
  "leg-press-calf-raise": {
    "reviewId": "EX-063",
    "classification": "腿部 · 踝跖屈",
    "primaryLabel": "腓肠肌内侧头、腓肠肌外侧头、比目鱼肌",
    "secondaryLabel": "项目未细分，待核实",
    "start": "仅在允许提踵的腿举机上，背臀贴垫，前脚掌踩实，膝留余量。",
    "sources": [
      {
        "name": "NASM 腿举机提踵",
        "url": "https://www.nasm.org/resource-center/exercise-library/leg-press-calf-raise"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/calf-raise-in-leg-press/"
      }
    ]
  },
  "seated-toe-raise": {
    "reviewId": "EX-064",
    "classification": "腿部 · 踝背屈",
    "primaryLabel": "胫骨前肌",
    "secondaryLabel": "项目未细分，待核实",
    "start": "坐稳屈膝，双脚平放，足跟贴地，脚尖向前。",
    "sources": [
      {
        "name": "牛津大学医院坐姿抬前脚掌",
        "url": "https://www.ouh.nhs.uk/media/i1jharcr/85296exercises.pdf"
      }
    ]
  },
  "supported-wrist-curl": {
    "reviewId": "EX-065",
    "classification": "手臂 · 屈腕",
    "primaryLabel": "前臂屈肌群",
    "secondaryLabel": "项目未细分，待核实",
    "start": "坐稳，前臂掌心向上靠在大腿上，握铃的手腕略伸出膝前。",
    "sources": [
      {
        "name": "AAOS 腕屈伸动作示范",
        "url": "https://www.orthoinfo.org/bodypart/elbow/epicondylitis-therapeutic-exercise-program/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-wrist-curl/"
      }
    ]
  },
  "supported-wrist-extension": {
    "reviewId": "EX-066",
    "classification": "手臂 · 伸腕",
    "primaryLabel": "前臂伸肌群",
    "secondaryLabel": "项目未细分，待核实",
    "start": "坐稳，前臂掌心向下靠在大腿上，握铃的手腕略伸出膝前。",
    "sources": [
      {
        "name": "AAOS 腕屈伸动作示范",
        "url": "https://www.orthoinfo.org/bodypart/elbow/epicondylitis-therapeutic-exercise-program/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/dumbbell-wrist-extension/"
      }
    ]
  },
  "hammer-curl": {
    "reviewId": "EX-067",
    "classification": "手臂 · 中立握屈肘",
    "primaryLabel": "肱二头肌、肱肌、肱桡肌",
    "secondaryLabel": "前臂屈肌群",
    "start": "站稳，两手持铃垂在身侧，掌心相对，双肘靠近躯干。",
    "sources": [
      {
        "name": "ACE 锤式弯举（本次直连未取到正文，待核实）",
        "url": "https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/hammer-curl/"
      }
    ]
  },
  "side-lying-adduction": {
    "reviewId": "EX-068",
    "classification": "腿部 · 髋内收",
    "primaryLabel": "内收肌群",
    "secondaryLabel": "项目未细分，待核实",
    "start": "侧卧，下侧腿伸直，上侧脚跨在前方支撑，骨盆朝侧方。",
    "sources": [
      {
        "name": "AAOS 髋内收示范",
        "url": "https://www.orthoinfo.org/bodypart/hip-thigh/hip-conditioning-program/"
      }
    ]
  },
  "adduction": {
    "reviewId": "EX-069",
    "classification": "腿部 · 髋内收",
    "primaryLabel": "内收肌群",
    "secondaryLabel": "项目未细分，待核实",
    "start": "坐稳靠背，两侧大腿内侧贴垫，从舒适的分腿角度开始。",
    "sources": [
      {
        "name": "StrengthLog · 坐姿器械髋内收",
        "url": "https://www.strengthlog.com/hip-adduction-machine/"
      },
      {
        "name": "StrengthLog 同类动作技术",
        "url": "https://www.strengthlog.com/hip-adduction-machine/"
      }
    ]
  }
};
