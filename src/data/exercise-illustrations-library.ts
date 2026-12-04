import type { ExerciseIllustrationSet } from './exercise-illustrations';

import { reviewedLessons } from './reviewed/reviewedLessons';
import { lessonImages, stationImages } from './reviewed/images';

function frame(source: number, label: string, aspectRatio = 1) {
  return { source, label, aspectRatio };
}

export const libraryIllustrations: Record<string, ExerciseIllustrationSet | undefined> = {
  ...Object.fromEntries(reviewedLessons.map(card => {
    const image = lessonImages[card.id];
    const setup = stationImages[card.options[0]?.[0]] ?? image.start;
    return [card.id, { side: { view: '动作示范',
      setup: frame(setup, card.required), start: frame(image.start, card.start),
      move: frame(image.move, card.movement),
    } }];
  })),
  'adduction': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/adductor-machine.jpg"), '大腿内侧接触软垫'),
      start: frame(require("../../assets/exercise-illustrations/teaching/adduction-start.jpg"), '坐稳打开双腿'),
      move: frame(require("../../assets/exercise-illustrations/teaching/adduction-move.jpg"), '双膝平稳靠近'),
    },
  },
  'machine-kickback': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/kickback-machine.jpg"), '分清站台与活动摆臂'),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-kickback-start.jpg"), '胸靠垫，支撑脚踏稳'),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-kickback-move.jpg"), '骨盆朝前，大腿向后'),
    },
  },
  'seated-back-extension': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/lumbar-machine.jpg"), '找上背横垫和固定脚托'),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-back-extension-start.jpg"), '骨盆坐稳，从微前屈起步'),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-back-extension-move.jpg"), '上背推垫，回到直立'),
    },
  },
  'trap-deadlift': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/trap-bar.jpg"), '站入六角框中间'),
      start: frame(require("../../assets/exercise-illustrations/teaching/trap-deadlift-start.jpg"), '屈髋屈膝，握住高把'),
      move: frame(require("../../assets/exercise-illustrations/teaching/trap-deadlift-move.jpg"), '脚推地，髋膝同步伸展'),
    },
  },
  'smith-squat': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/smith-machine.jpg"), '认清旋转挂钩与限位'),
      start: frame(require("../../assets/exercise-illustrations/teaching/smith-squat-start.jpg"), '上背托杠，双脚踩稳'),
      move: frame(require("../../assets/exercise-illustrations/teaching/smith-squat-move.jpg"), '髋膝屈曲，下蹲后站起'),
    },
  },
  'rack-squat': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/power-cage.jpg"), '两侧保护杆调到同高'),
      start: frame(require("../../assets/exercise-illustrations/teaching/rack-squat-start.jpg"), '上背托杠，小步离开挂点'),
      move: frame(require("../../assets/exercise-illustrations/teaching/rack-squat-move.jpg"), '膝顺脚尖，控制下蹲'),
    },
  },
  'pullup': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/pullup-station.jpg"), '确认固定横杆和上落支点'),
      start: frame(require("../../assets/exercise-illustrations/teaching/pullup-start.jpg"), '正握承重，身体安稳'),
      move: frame(require("../../assets/exercise-illustrations/teaching/pullup-move.jpg"), '双肘下拉，头颈自然'),
    },
  },
  'parallel-dip': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/dip-bars.jpg"), '借台阶握住两侧平行杠'),
      start: frame(require("../../assets/exercise-illustrations/teaching/parallel-dip-start.jpg"), '伸臂站稳支撑位'),
      move: frame(require("../../assets/exercise-illustrations/teaching/parallel-dip-move.jpg"), '屈肘下沉，控制撑起'),
    },
  },
  'ez-curl': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/ez-bar.jpg"), '找左右对称的斜握段'),
      start: frame(require("../../assets/exercise-illustrations/teaching/ez-curl-start.jpg"), '掌心斜向上握杠'),
      move: frame(require("../../assets/exercise-illustrations/teaching/ez-curl-move.jpg"), '固定上臂弯肘'),
    },
  },
  'treadmill-walk': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/treadmill.jpg"), '先找急停和两侧边条'),
      start: frame(require("../../assets/exercise-illustrations/teaching/treadmill-walk-start.jpg"), '低速踏上带面'),
      move: frame(require("../../assets/exercise-illustrations/teaching/treadmill-walk-move.jpg"), '自然迈步，保持居中'),
    },
  },
  'elliptical-stride': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/elliptical.jpg"), '辨认固定扶手和低位踏板'),
      start: frame(require("../../assets/exercise-illustrations/teaching/elliptical-stride-start.jpg"), '双脚踏稳，两肩放松'),
      move: frame(require("../../assets/exercise-illustrations/teaching/elliptical-stride-move.jpg"), '顺着踏板轨迹交替发力'),
    },
  },
  'spin-cycling': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/spin-bike.jpg"), '检查座杆锁和制动件'),
      start: frame(require("../../assets/exercise-illustrations/teaching/spin-cycling-start.jpg"), '坐稳，双脚固定在踏板上'),
      move: frame(require("../../assets/exercise-illustrations/teaching/spin-cycling-move.jpg"), '顺着飞轮连续蹬踏'),
    },
  },
  'erg-row': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/row-erg.jpg"), '检查脚带与滑座'),
      start: frame(require("../../assets/exercise-illustrations/teaching/erg-row-start.jpg"), '屈膝伸臂，准备蹬腿'),
      move: frame(require("../../assets/exercise-illustrations/teaching/erg-row-move.jpg"), '腿伸展后把手柄拉向下肋'),
    },
  },
  'stair-climb': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/stairmill.jpg"), '找到停机键和固定扶手'),
      start: frame(require("../../assets/exercise-illustrations/teaching/stair-climb-start.jpg"), '扶好，踏实一级'),
      move: frame(require("../../assets/exercise-illustrations/teaching/stair-climb-move.jpg"), '换脚上一级，身体立直'),
    },
  },
  'fan-cycling': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/air-bike.jpg"), '留出手把摆动空间'),
      start: frame(require("../../assets/exercise-illustrations/teaching/fan-cycling-start.jpg"), '坐稳握把，小幅开始'),
      move: frame(require("../../assets/exercise-illustrations/teaching/fan-cycling-move.jpg"), '手脚交替，控制风扇转速'),
    },
  },
  'cable-fly': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-side-setup.jpg"), '两侧滑轮各接一个单手把'),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-fly-start.jpg"), '前后站稳，张臂微屈肘'),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-fly-move.jpg"), '两手沿弧线靠近胸前'),
    },
  },
  'face-pull': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/cable-column.jpg"), '高位滑轮挂绳把'),
      start: frame(require("../../assets/exercise-illustrations/teaching/face-pull-start.jpg"), '面对滑轮，两手向前'),
      move: frame(require("../../assets/exercise-illustrations/teaching/face-pull-move.jpg"), '分开绳端，手靠近耳旁'),
    },
  },
  'straight-pulldown': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/cable-column.jpg"), '高位滑轮装短直杆'),
      start: frame(require("../../assets/exercise-illustrations/teaching/straight-pulldown-start.jpg"), '肘略弯，杆在前上方'),
      move: frame(require("../../assets/exercise-illustrations/teaching/straight-pulldown-move.jpg"), '上臂下压，杆靠近大腿'),
    },
  },
  'db-fly': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/exercise-illustrations/teaching/hammer-curl-side-setup.jpg"), '检查平凳和两只轻哑铃'),
      start: frame(require("../../assets/exercise-illustrations/teaching/db-fly-start.jpg"), '仰卧，双手在胸口上方'),
      move: frame(require("../../assets/exercise-illustrations/teaching/db-fly-move.jpg"), '保持肘角，控制张开'),
    },
  },
  'db-lateral': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/exercise-illustrations/teaching/hammer-curl-side-setup.jpg"), '两手各取一只轻哑铃'),
      start: frame(require("../../assets/exercise-illustrations/teaching/db-lateral-start.jpg"), '站稳，双臂垂下'),
      move: frame(require("../../assets/exercise-illustrations/teaching/db-lateral-move.jpg"), '向侧前方抬臂'),
    },
  },
  'db-row': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/exercise-illustrations/teaching/hammer-curl-side-setup.jpg"), '检查平凳和单只哑铃'),
      start: frame(require("../../assets/exercise-illustrations/teaching/db-row-start.jpg"), '一手一膝支撑，另一手持铃'),
      move: frame(require("../../assets/exercise-illustrations/teaching/db-row-move.jpg"), '肘向髋部拉，胸口朝下'),
    },
  },
  'assist-dip': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-side-setup.jpg"), '确认双杠模式与活动托垫'),
      start: frame(require("../../assets/exercise-illustrations/teaching/assist-dip-start.jpg"), '握双杠，双膝稳放在托垫上'),
      move: frame(require("../../assets/exercise-illustrations/teaching/assist-dip-move.jpg"), '双肘向后弯曲，控制下降'),
    },
  },
  'kneeling-pulldown': {
    side: {
      view: '动作示意',
      setup: frame(require("../../assets/equipment/cable-column.jpg"), '确认高位出绳端和长杆'),
      start: frame(require("../../assets/exercise-illustrations/teaching/kneeling-pulldown-start.jpg"), '面向滑轮跪稳，握住横杆'),
      move: frame(require("../../assets/exercise-illustrations/teaching/kneeling-pulldown-move.jpg"), '肘往下带，杆停在上胸前'),
    },
  },
  'seated-machine-chest-press': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-machine-chest-press-side-setup.jpg"), "找到座椅下方的调节件和胸前的两只推把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-machine-chest-press-side-start.jpg"), "坐稳握把"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-machine-chest-press-side-move.jpg"), "向前推，肘留一点弯"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-machine-chest-press-rear-setup.jpg"), "找到座椅下方的调节件和胸前的两只推把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-machine-chest-press-rear-start.jpg"), "两肩放松，两边握稳"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-machine-chest-press-rear-move.jpg"), "两边同时推，肩别耸起"),
    },
  },
  'incline-machine-chest-press': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/incline-machine-chest-press-side-setup.jpg"), "认出后倾靠背和向前上方推的摆臂"),
      start: frame(require("../../assets/exercise-illustrations/teaching/incline-machine-chest-press-side-start.jpg"), "背和臀贴住斜靠垫"),
      move: frame(require("../../assets/exercise-illustrations/teaching/incline-machine-chest-press-side-move.jpg"), "沿轨迹向前上方推"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/incline-machine-chest-press-rear-setup.jpg"), "认出后倾靠背和向前上方推的摆臂"),
      start: frame(require("../../assets/exercise-illustrations/teaching/incline-machine-chest-press-rear-start.jpg"), "两手握住对称的把位"),
      move: frame(require("../../assets/exercise-illustrations/teaching/incline-machine-chest-press-rear-move.jpg"), "两边一起推，肩别耸起"),
    },
  },
  'pec-deck-fly': {
    side: {
      view: "斜侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/pec-deck-fly-side-setup.jpg"), "找到靠背和两侧向胸前合拢的摆臂"),
      start: frame(require("../../assets/exercise-illustrations/teaching/pec-deck-fly-side-start.jpg"), "背贴靠垫，肘略弯"),
      move: frame(require("../../assets/exercise-illustrations/teaching/pec-deck-fly-side-move.jpg"), "向胸前合拢，肘弯度保持"),
    },
    rear: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/pec-deck-fly-rear-setup.jpg"), "找到靠背和两侧向胸前合拢的摆臂"),
      start: frame(require("../../assets/exercise-illustrations/teaching/pec-deck-fly-rear-start.jpg"), "两边自然打开，肩放松"),
      move: frame(require("../../assets/exercise-illustrations/teaching/pec-deck-fly-rear-move.jpg"), "双臂一起合拢，把手别相撞"),
    },
  },
  'dumbbell-bench-press': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-bench-press-side-setup.jpg"), "找一张平稳的平凳，备好一对轻哑铃"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-bench-press-side-start.jpg"), "下放时手腕在肘上方"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-bench-press-side-move.jpg"), "平稳推起，臀部留在凳上"),
    },
    rear: {
      view: "头端斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-bench-press-rear-setup.jpg"), "找一张平稳的平凳，备好一对轻哑铃"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-bench-press-rear-start.jpg"), "哑铃降到胸两侧，双手同高"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-bench-press-rear-move.jpg"), "两只哑铃同时推起，别相撞"),
    },
  },
  'lat-pulldown': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/lat-pulldown-side-setup.jpg"), "找到头顶横杆和座椅前的压腿垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/lat-pulldown-side-start.jpg"), "坐稳，握住头顶横杆"),
      move: frame(require("../../assets/exercise-illustrations/teaching/lat-pulldown-side-move.jpg"), "拉向上胸附近"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/lat-pulldown-rear-setup.jpg"), "找到头顶横杆和座椅前的压腿垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/lat-pulldown-rear-start.jpg"), "双手对称，身体居中"),
      move: frame(require("../../assets/exercise-illustrations/teaching/lat-pulldown-rear-move.jpg"), "两肘同时向下，别偏一边"),
    },
  },
  'seated-cable-row': {
    compareSideStartAndRearMove: true,
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-cable-row-side-setup.jpg"), "找到低位滑轮、短握把和两块脚板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-cable-row-side-start.jpg"), "双脚踩稳脚板，膝略弯", 780 / 628),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-cable-row-side-move.jpg"), "拉到下肋附近，上身少晃"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-cable-row-rear-setup.jpg"), "找到低位滑轮、短握把和两块脚板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-cable-row-rear-start.jpg"), "两脚受力相近，肩放松"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-cable-row-rear-move.jpg"), "拉到下肋附近，上身少晃", 780 / 628),
    },
  },
  'chest-supported-machine-row': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/chest-supported-machine-row-side-setup.jpg"), "找到座椅前的胸垫和两侧握把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/chest-supported-machine-row-side-start.jpg"), "胸贴垫，手够到握把即可"),
      move: frame(require("../../assets/exercise-illustrations/teaching/chest-supported-machine-row-side-move.jpg"), "肘往后带，胸留在垫上"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/chest-supported-machine-row-rear-setup.jpg"), "找到座椅前的胸垫和两侧握把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/chest-supported-machine-row-rear-start.jpg"), "双手用相同的握位"),
      move: frame(require("../../assets/exercise-illustrations/teaching/chest-supported-machine-row-rear-move.jpg"), "两肘一起向后，别靠耸肩"),
    },
  },
  'assisted-pull-up': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-side-setup.jpg"), "先分清固定台阶和中间的活动膝垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-side-start.jpg"), "握稳把手，膝盖贴垫"),
      move: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-side-move.jpg"), "直着向上，膝盖留在垫上"),
    },
    rear: {
      view: "背面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-rear-setup.jpg"), "先分清固定台阶和中间的活动膝垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-rear-start.jpg"), "左右手对称，双膝居中"),
      move: frame(require("../../assets/exercise-illustrations/teaching/assisted-pull-up-rear-move.jpg"), "两侧手肘一起往下拉"),
    },
  },
  'machine-shoulder-press': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-shoulder-press-side-setup.jpg"), "找到靠背和肩膀两侧的推把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-shoulder-press-side-start.jpg"), "握稳把手，背有支撑"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-shoulder-press-side-move.jpg"), "向上推，腰别往后拱"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-shoulder-press-rear-setup.jpg"), "找到靠背和肩膀两侧的推把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-shoulder-press-rear-start.jpg"), "肘在腕下，双脚踩实"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-shoulder-press-rear-move.jpg"), "两侧一起向上，别偏一边"),
    },
  },
  'seated-dumbbell-shoulder-press': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-dumbbell-shoulder-press-side-setup.jpg"), "锁好凳背，准备同重量的两只哑铃"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-dumbbell-shoulder-press-side-start.jpg"), "手腕在手肘上方"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-dumbbell-shoulder-press-side-move.jpg"), "上背留在靠垫，向上推起"),
    },
    rear: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-dumbbell-shoulder-press-rear-setup.jpg"), "锁好凳背，准备同重量的两只哑铃"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-dumbbell-shoulder-press-rear-start.jpg"), "两侧在相近高度起步"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-dumbbell-shoulder-press-rear-move.jpg"), "两只哑铃同时上升，别相撞"),
    },
  },
  'machine-lateral-raise': {
    side: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-lateral-raise-side-setup.jpg"), "找到贴在上臂外侧的两块软垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-lateral-raise-side-start.jpg"), "坐稳，轻轻握住把手"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-lateral-raise-side-move.jpg"), "肘带动摆臂，肩别耸"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-lateral-raise-rear-setup.jpg"), "找到贴在上臂外侧的两块软垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-lateral-raise-rear-start.jpg"), "两肩放松，肘保留弯度"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-lateral-raise-rear-move.jpg"), "双肘一起向两侧抬"),
    },
  },
  'cable-lateral-raise': {
    side: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-lateral-raise-side-setup.jpg"), "把单手握把扣在低位滑轮上"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-lateral-raise-side-start.jpg"), "肘略弯，身体站稳"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-lateral-raise-side-move.jpg"), "手臂往侧面稍前方抬"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-lateral-raise-rear-setup.jpg"), "把单手握把扣在低位滑轮上"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-lateral-raise-rear-start.jpg"), "用离滑轮较远的手握把"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-lateral-raise-rear-move.jpg"), "单侧抬手，躯干别跟着侧弯"),
    },
  },
  'dumbbell-curl': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-curl-side-setup.jpg"), "准备一对轻哑铃，找能坐稳的凳子"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-curl-side-start.jpg"), "上臂垂在身体两侧"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-curl-side-move.jpg"), "弯肘抬哑铃，上臂留在原位"),
    },
    rear: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-curl-rear-setup.jpg"), "准备一对轻哑铃，找能坐稳的凳子"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-curl-rear-start.jpg"), "手腕自然，左右姿势相近"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-curl-rear-move.jpg"), "抬起时肘别向外张"),
    },
  },
  'cable-curl': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-curl-side-setup.jpg"), "找到接在低位滑轮上的短杆"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-curl-side-start.jpg"), "掌心朝上，肘留在身体两侧"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-curl-side-move.jpg"), "弯肘抬杆，上身不前后摇"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-curl-rear-setup.jpg"), "找到接在低位滑轮上的短杆"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-curl-rear-start.jpg"), "两手抓在短杆对称处"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-curl-rear-move.jpg"), "两肘留在两侧，手腕不卷"),
    },
  },
  'preacher-curl': {
    side: {
      view: "工作手侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/preacher-curl-side-setup.jpg"), "找一张坐下后上臂能贴稳的斜托凳"),
      start: frame(require("../../assets/exercise-illustrations/teaching/preacher-curl-side-start.jpg"), "上臂贴垫，底部肘微弯"),
      move: frame(require("../../assets/exercise-illustrations/teaching/preacher-curl-side-move.jpg"), "只弯工作侧手肘，上臂不抬"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/preacher-curl-rear-setup.jpg"), "找一张坐下后上臂能贴稳的斜托凳"),
      start: frame(require("../../assets/exercise-illustrations/teaching/preacher-curl-rear-start.jpg"), "身体坐正，另一只手可支撑"),
      move: frame(require("../../assets/exercise-illustrations/teaching/preacher-curl-rear-move.jpg"), "单臂弯举，身体别跟着扭"),
    },
  },
  'rope-pushdown': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/rope-pushdown-side-setup.jpg"), "检查高位滑轮和绳把两端的挡头"),
      start: frame(require("../../assets/exercise-illustrations/teaching/rope-pushdown-side-start.jpg"), "弯肘，上臂留在身体旁"),
      move: frame(require("../../assets/exercise-illustrations/teaching/rope-pushdown-side-move.jpg"), "把绳向下压，身体别前扑"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/rope-pushdown-rear-setup.jpg"), "检查高位滑轮和绳把两端的挡头"),
      start: frame(require("../../assets/exercise-illustrations/teaching/rope-pushdown-rear-start.jpg"), "两侧肘的位置接近"),
      move: frame(require("../../assets/exercise-illustrations/teaching/rope-pushdown-rear-move.jpg"), "两手一起向下，上臂少动"),
    },
  },
  'cable-overhead-extension': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-overhead-extension-side-setup.jpg"), "将绳把扣在约头高的滑轮上"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-overhead-extension-side-start.jpg"), "前后脚站稳，手在头后方"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-overhead-extension-side-move.jpg"), "向斜上方伸肘，别用腰借力"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-overhead-extension-rear-setup.jpg"), "将绳把扣在约头高的滑轮上"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-overhead-extension-rear-start.jpg"), "手肘朝前，两侧保持自然"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-overhead-extension-rear-move.jpg"), "两肘别向外散，站姿稳住"),
    },
  },
  'seated-dip': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-dip-side-setup.jpg"), "找到坐垫、腿部固定件和两侧下压把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-dip-side-start.jpg"), "臀坐实，握把够得着"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-dip-side-move.jpg"), "把握把向下压，臀不离座"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-dip-rear-setup.jpg"), "找到坐垫、腿部固定件和两侧下压把"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-dip-rear-start.jpg"), "两肩放松，两脚踩稳"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-dip-rear-move.jpg"), "两边一起下压，不偏向一侧"),
    },
  },
  'machine-crunch': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-crunch-side-setup.jpg"), "找到胸前或肩部的活动垫和脚部支撑"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-crunch-side-start.jpg"), "坐直，脚有支撑"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-crunch-side-move.jpg"), "下肋靠近骨盆，小幅卷曲"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-crunch-rear-setup.jpg"), "找到胸前或肩部的活动垫和脚部支撑"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-crunch-rear-start.jpg"), "坐在器械中间"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-crunch-rear-move.jpg"), "两肩一块移动，不扭向一边"),
    },
  },
  'dead-bug': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dead-bug-side-setup.jpg"), "仰躺在垫子中间，腰背放稳"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dead-bug-side-start.jpg"), "双手向上，双腿屈曲"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dead-bug-side-move.jpg"), "对侧手脚慢慢伸，腰别拱"),
    },
    rear: {
      view: "脚端斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dead-bug-rear-setup.jpg"), "仰躺在垫子中间，腰背放稳"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dead-bug-rear-start.jpg"), "两手和两膝分开，没有歪向一侧"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dead-bug-rear-move.jpg"), "一侧手和另一侧腿伸出"),
    },
  },
  'forearm-plank': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/forearm-plank-side-setup.jpg"), "前臂贴垫，肘放在肩膀下方"),
      start: frame(require("../../assets/exercise-illustrations/teaching/forearm-plank-side-start.jpg"), "先用前臂和膝盖找到支撑"),
      move: frame(require("../../assets/exercise-illustrations/teaching/forearm-plank-side-move.jpg"), "膝离垫，头到腿大致一线"),
    },
    rear: {
      view: "脚端斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/forearm-plank-rear-setup.jpg"), "前臂贴垫，肘放在肩膀下方"),
      start: frame(require("../../assets/exercise-illustrations/teaching/forearm-plank-rear-start.jpg"), "左右手肘位置相近"),
      move: frame(require("../../assets/exercise-illustrations/teaching/forearm-plank-rear-move.jpg"), "骨盆保持平，别向一侧转"),
    },
  },
  'pallof-press': {
    side: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-side-setup.jpg"), "把滑轮调到胸高，留出侧身站立的位置"),
      start: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-side-start.jpg"), "双手在胸前握同一个把手"),
      move: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-side-move.jpg"), "往正前方推，上身不转"),
    },
    rear: {
      view: "斜侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-rear-setup.jpg"), "把滑轮调到胸高，留出侧身站立的位置"),
      start: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-rear-start.jpg"), "肩膀、髋和脚都朝正前方"),
      move: frame(require("../../assets/exercise-illustrations/teaching/pallof-press-rear-move.jpg"), "钢索向侧面拉，身体留在中间"),
    },
  },
  'glute-bridge': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/glute-bridge-side-setup.jpg"), "屈膝踩稳，准备仰躺"),
      start: frame(require("../../assets/exercise-illustrations/teaching/glute-bridge-side-start.jpg"), "先屈膝仰躺，上背留在垫上"),
      move: frame(require("../../assets/exercise-illustrations/teaching/glute-bridge-side-move.jpg"), "抬髋至肩、髋、膝接近一线"),
    },
    rear: {
      view: "脚端斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/glute-bridge-rear-setup.jpg"), "屈膝踩稳，准备仰躺"),
      start: frame(require("../../assets/exercise-illustrations/teaching/glute-bridge-rear-start.jpg"), "双膝大致朝着脚尖"),
      move: frame(require("../../assets/exercise-illustrations/teaching/glute-bridge-rear-move.jpg"), "两侧髋一起抬，双膝别内夹"),
    },
  },
  'machine-hip-thrust': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-hip-thrust-side-setup.jpg"), "找到上背支撑、髋部固定件和踏板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-hip-thrust-side-start.jpg"), "上背有支撑，双脚踩踏板"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-hip-thrust-side-move.jpg"), "抬髋到一线附近，腰别后拱"),
    },
    rear: {
      view: "脚端斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/machine-hip-thrust-rear-setup.jpg"), "找到上背支撑、髋部固定件和踏板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/machine-hip-thrust-rear-start.jpg"), "左右脚都踩实踏板"),
      move: frame(require("../../assets/exercise-illustrations/teaching/machine-hip-thrust-rear-move.jpg"), "两侧髋同步抬起"),
    },
  },
  'hip-abduction': {
    side: {
      view: "斜侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/hip-abduction-side-setup.jpg"), "确认两块软垫贴在大腿外侧"),
      start: frame(require("../../assets/exercise-illustrations/teaching/hip-abduction-side-start.jpg"), "臀坐稳，脚有支撑"),
      move: frame(require("../../assets/exercise-illustrations/teaching/hip-abduction-side-move.jpg"), "用大腿推垫，骨盆别扭动"),
    },
    rear: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/hip-abduction-rear-setup.jpg"), "确认两块软垫贴在大腿外侧"),
      start: frame(require("../../assets/exercise-illustrations/teaching/hip-abduction-rear-start.jpg"), "先找不夹紧的舒适起点"),
      move: frame(require("../../assets/exercise-illustrations/teaching/hip-abduction-rear-move.jpg"), "大腿同时打开，两边臀留在座面"),
    },
  },
  'cable-glute-kickback': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-glute-kickback-side-setup.jpg"), "把踝带扣在低位滑轮上，检查扣环"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-glute-kickback-side-start.jpg"), "扶住固定立柱，支撑腿略弯"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-glute-kickback-side-move.jpg"), "小幅向后送腿，腰别后拱"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/cable-glute-kickback-rear-setup.jpg"), "把踝带扣在低位滑轮上，检查扣环"),
      start: frame(require("../../assets/exercise-illustrations/teaching/cable-glute-kickback-rear-start.jpg"), "先稳住骨盆，再移动工作腿"),
      move: frame(require("../../assets/exercise-illustrations/teaching/cable-glute-kickback-rear-move.jpg"), "抬腿时，骨盆别旋向一边"),
    },
  },
  'seated-leg-press': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-press-side-setup.jpg"), "找到靠背和可踩稳两只脚的踏板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-press-side-start.jpg"), "膝可以舒服地弯曲，上背贴垫"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-press-side-move.jpg"), "稳推脚板，膝接近伸直就减速"),
    },
    rear: {
      view: "座椅后斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-press-rear-setup.jpg"), "找到靠背和可踩稳两只脚的踏板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-press-rear-start.jpg"), "双膝跟脚尖方向相近"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-press-rear-move.jpg"), "双脚均匀推，膝别往里夹"),
    },
  },
  'leg-extension': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/leg-extension-side-setup.jpg"), "找到膝旁转轴和脚踝上方的滚垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/leg-extension-side-start.jpg"), "臀坐稳，轻握侧把"),
      move: frame(require("../../assets/exercise-illustrations/teaching/leg-extension-side-move.jpg"), "缓慢抬小腿，别用惯性踢"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/leg-extension-rear-setup.jpg"), "找到膝旁转轴和脚踝上方的滚垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/leg-extension-rear-start.jpg"), "臀部居中，双膝同向"),
      move: frame(require("../../assets/exercise-illustrations/teaching/leg-extension-rear-move.jpg"), "两边小腿同时抬起"),
    },
  },
  'hack-squat': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/hack-squat-side-setup.jpg"), "先认出斜轨、肩垫和安全挡位"),
      start: frame(require("../../assets/exercise-illustrations/teaching/hack-squat-side-start.jpg"), "背靠垫，整个脚掌踩实"),
      move: frame(require("../../assets/exercise-illustrations/teaching/hack-squat-side-move.jpg"), "屈膝沿斜轨下降，背部有支撑"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/hack-squat-rear-setup.jpg"), "先认出斜轨、肩垫和安全挡位"),
      start: frame(require("../../assets/exercise-illustrations/teaching/hack-squat-rear-start.jpg"), "两边脚掌踩实踏板"),
      move: frame(require("../../assets/exercise-illustrations/teaching/hack-squat-rear-move.jpg"), "两膝顺脚尖方向，上身别偏"),
    },
  },
  'goblet-squat': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/goblet-squat-side-setup.jpg"), "找一只可以双手抱在胸前的轻壶铃"),
      start: frame(require("../../assets/exercise-illustrations/teaching/goblet-squat-side-start.jpg"), "握住两侧把手，脚掌贴地"),
      move: frame(require("../../assets/exercise-illustrations/teaching/goblet-squat-side-move.jpg"), "髋和膝一起弯，脚跟别抬"),
    },
    rear: {
      view: "正面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/goblet-squat-rear-setup.jpg"), "找一只可以双手抱在胸前的轻壶铃"),
      start: frame(require("../../assets/exercise-illustrations/teaching/goblet-squat-rear-start.jpg"), "体重落在两只脚上"),
      move: frame(require("../../assets/exercise-illustrations/teaching/goblet-squat-rear-move.jpg"), "双膝沿脚尖，臀部居中下降"),
    },
  },
  'seated-leg-curl': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-curl-side-setup.jpg"), "找到大腿固定垫和小腿后方的滚垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-curl-side-start.jpg"), "大腿固定垫贴合，臀留在座面"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-curl-side-move.jpg"), "弯膝把滚垫带往座椅下方"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-curl-rear-setup.jpg"), "找到大腿固定垫和小腿后方的滚垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-curl-rear-start.jpg"), "两条大腿都在固定垫下"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-leg-curl-rear-move.jpg"), "双腿同步弯曲，臀部保持平"),
    },
  },
  'prone-leg-curl': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/prone-leg-curl-side-setup.jpg"), "找到俯卧靠垫和小腿后方的滚垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/prone-leg-curl-side-start.jpg"), "握好把手，髋贴住垫"),
      move: frame(require("../../assets/exercise-illustrations/teaching/prone-leg-curl-side-move.jpg"), "屈膝让脚跟靠近臀部，髋不离垫"),
    },
    rear: {
      view: "脚端斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/prone-leg-curl-rear-setup.jpg"), "找到俯卧靠垫和小腿后方的滚垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/prone-leg-curl-rear-start.jpg"), "两腿摆正，上身保持平稳"),
      move: frame(require("../../assets/exercise-illustrations/teaching/prone-leg-curl-rear-move.jpg"), "两脚同时抬，骨盆别扭"),
    },
  },
  'dumbbell-rdl': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-rdl-side-setup.jpg"), "准备一对轻哑铃，周围留出空间"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-rdl-side-start.jpg"), "站稳，膝微弯，哑铃贴近腿"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-rdl-side-move.jpg"), "臀向后送，哑铃沿腿下滑"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-rdl-rear-setup.jpg"), "准备一对轻哑铃，周围留出空间"),
      start: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-rdl-rear-start.jpg"), "肩和髋都朝前"),
      move: frame(require("../../assets/exercise-illustrations/teaching/dumbbell-rdl-rear-move.jpg"), "两只哑铃同高，骨盆不转"),
    },
  },
  'standing-calf-raise': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/standing-calf-raise-side-setup.jpg"), "找到肩垫和支撑前脚掌的踏台"),
      start: frame(require("../../assets/exercise-illustrations/teaching/standing-calf-raise-side-start.jpg"), "肩垫调好，膝保持略松"),
      move: frame(require("../../assets/exercise-illustrations/teaching/standing-calf-raise-side-move.jpg"), "前脚掌不挪，慢慢抬脚跟"),
    },
    rear: {
      view: "背面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/standing-calf-raise-rear-setup.jpg"), "找到肩垫和支撑前脚掌的踏台"),
      start: frame(require("../../assets/exercise-illustrations/teaching/standing-calf-raise-rear-start.jpg"), "握稳把手，膝别反复弯曲"),
      move: frame(require("../../assets/exercise-illustrations/teaching/standing-calf-raise-rear-move.jpg"), "两脚跟一起抬，脚踝别外翻"),
    },
  },
  'seated-calf-raise': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-calf-raise-side-setup.jpg"), "找到大腿固定垫、踏台和安全卡扣"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-calf-raise-side-start.jpg"), "前脚掌踏稳，确认卡扣位置"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-calf-raise-side-move.jpg"), "脚跟抬高，前脚掌保持接触"),
    },
    rear: {
      view: "正面斜侧",
      setup: frame(require("../../assets/exercise-illustrations/teaching/seated-calf-raise-rear-setup.jpg"), "找到大腿固定垫、踏台和安全卡扣"),
      start: frame(require("../../assets/exercise-illustrations/teaching/seated-calf-raise-rear-start.jpg"), "两边前脚掌都踩实"),
      move: frame(require("../../assets/exercise-illustrations/teaching/seated-calf-raise-rear-move.jpg"), "两边脚跟一起起落"),
    },
  },
  'leg-press-calf-raise': {
    side: {
      view: "侧面",
      setup: frame(require("../../assets/exercise-illustrations/teaching/leg-press-calf-raise-side-setup.jpg"), "先确认机型允许提踵，找到安全限位"),
      start: frame(require("../../assets/exercise-illustrations/teaching/leg-press-calf-raise-side-start.jpg"), "前脚掌踩实，背贴垫，膝略松"),
      move: frame(require("../../assets/exercise-illustrations/teaching/leg-press-calf-raise-side-move.jpg"), "由脚踝推板，膝盖角度大致不变"),
    },
    rear: {
      view: "座椅后斜上方",
      setup: frame(require("../../assets/exercise-illustrations/teaching/leg-press-calf-raise-rear-setup.jpg"), "先确认机型允许提踵，找到安全限位"),
      start: frame(require("../../assets/exercise-illustrations/teaching/leg-press-calf-raise-rear-start.jpg"), "两边脚掌都稳才开始"),
      move: frame(require("../../assets/exercise-illustrations/teaching/leg-press-calf-raise-rear-move.jpg"), "两只脚踝一起移动，别偏向板边"),
    },
  },
  'seated-toe-raise': {
    side: {
      view: '侧面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/seated-toe-raise-side-setup.jpg'), '坐稳，双脚朝前'),
      start: frame(require('../../assets/exercise-illustrations/teaching/seated-toe-raise-side-start.jpg'), '脚跟与前脚掌都贴地'),
      move: frame(require('../../assets/exercise-illustrations/teaching/seated-toe-raise-side-move.jpg'), '脚跟留在地上，抬前脚掌'),
    },
    rear: {
      view: '正面斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/seated-toe-raise-rear-setup.jpg'), '坐稳，双脚朝前'),
      start: frame(require('../../assets/exercise-illustrations/teaching/seated-toe-raise-rear-start.jpg'), '脚跟与前脚掌都贴地'),
      move: frame(require('../../assets/exercise-illustrations/teaching/seated-toe-raise-rear-move.jpg'), '脚跟留在地上，抬前脚掌'),
    },
  },
  'supported-wrist-curl': {
    side: {
      view: '侧面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-curl-side-setup.jpg'), '把前臂放在大腿上'),
      start: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-curl-side-start.jpg'), '掌心朝上，手腕伸过膝盖'),
      move: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-curl-side-move.jpg'), '掌心缓缓抬高，前臂留在腿上'),
    },
    rear: {
      view: '正面斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-curl-rear-setup.jpg'), '把前臂放在大腿上'),
      start: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-curl-rear-start.jpg'), '掌心朝上，手腕伸过膝盖'),
      move: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-curl-rear-move.jpg'), '掌心缓缓抬高，前臂留在腿上'),
    },
  },
  'supported-wrist-extension': {
    side: {
      view: '侧面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-extension-side-setup.jpg'), '用大腿托住前臂'),
      start: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-extension-side-start.jpg'), '掌心朝下，手腕略放低'),
      move: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-extension-side-move.jpg'), '轻轻抬起手背，肘部留在原位'),
    },
    rear: {
      view: '正面斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-extension-rear-setup.jpg'), '用大腿托住前臂'),
      start: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-extension-rear-start.jpg'), '掌心朝下，手腕略放低'),
      move: frame(require('../../assets/exercise-illustrations/teaching/supported-wrist-extension-rear-move.jpg'), '轻轻抬起手背，肘部留在原位'),
    },
  },
  'side-lying-adduction': {
    side: {
      view: '身体前方',
      setup: frame(require('../../assets/exercise-illustrations/teaching/side-lying-adduction-side-setup.jpg'), '在地垫一侧坐好，准备侧躺'),
      start: frame(require('../../assets/exercise-illustrations/teaching/side-lying-adduction-side-start.jpg'), '上侧脚踩地，下侧腿伸直'),
      move: frame(require('../../assets/exercise-illustrations/teaching/side-lying-adduction-side-move.jpg'), '抬起下侧直腿，骨盆保持侧向'),
    },
    rear: {
      view: '脚端斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/side-lying-adduction-rear-setup.jpg'), '在地垫一侧坐好，准备侧躺'),
      start: frame(require('../../assets/exercise-illustrations/teaching/side-lying-adduction-rear-start.jpg'), '上侧脚踩地，下侧腿伸直'),
      move: frame(require('../../assets/exercise-illustrations/teaching/side-lying-adduction-rear-move.jpg'), '抬起下侧直腿，骨盆保持侧向'),
    },
  },
  'knee-side-plank': {
    side: {
      view: '身体前方',
      setup: frame(require('../../assets/exercise-illustrations/teaching/knee-side-plank-side-setup.jpg'), '下侧前臂和双膝贴垫'),
      start: frame(require('../../assets/exercise-illustrations/teaching/knee-side-plank-side-start.jpg'), '肘在肩下，上侧手扶髋'),
      move: frame(require('../../assets/exercise-illustrations/teaching/knee-side-plank-side-move.jpg'), '抬髋，肩髋膝大致成线'),
    },
    rear: {
      view: '背面斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/knee-side-plank-rear-setup.jpg'), '下侧前臂和双膝贴垫'),
      start: frame(require('../../assets/exercise-illustrations/teaching/knee-side-plank-rear-start.jpg'), '肘在肩下，上侧手扶髋'),
      move: frame(require('../../assets/exercise-illustrations/teaching/knee-side-plank-rear-move.jpg'), '抬髋，肩髋膝大致成线'),
    },
  },
  'machine-reverse-fly': {
    side: {
      view: '背面斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/machine-reverse-fly-side-setup.jpg'), '找到后肩模式和可调摆臂'),
      start: frame(require('../../assets/exercise-illustrations/teaching/machine-reverse-fly-side-start.jpg'), '胸贴垫，向前握好把手'),
      move: frame(require('../../assets/exercise-illustrations/teaching/machine-reverse-fly-side-move.jpg'), '上臂向两侧打开，肘保留微弯'),
    },
    rear: {
      view: '背面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/machine-reverse-fly-rear-setup.jpg'), '找到后肩模式和可调摆臂'),
      start: frame(require('../../assets/exercise-illustrations/teaching/machine-reverse-fly-rear-start.jpg'), '胸贴垫，向前握好把手'),
      move: frame(require('../../assets/exercise-illustrations/teaching/machine-reverse-fly-rear-move.jpg'), '上臂向两侧打开，肘保留微弯'),
    },
  },
  'dumbbell-shrug': {
    side: {
      view: '正面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/dumbbell-shrug-side-setup.jpg'), '选一对轻哑铃，站稳'),
      start: frame(require('../../assets/exercise-illustrations/teaching/dumbbell-shrug-side-start.jpg'), '手臂下垂，两肩放松'),
      move: frame(require('../../assets/exercise-illustrations/teaching/dumbbell-shrug-side-move.jpg'), '双肩同步抬起，手肘保持伸展'),
    },
    rear: {
      view: '背面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/dumbbell-shrug-rear-setup.jpg'), '选一对轻哑铃，站稳'),
      start: frame(require('../../assets/exercise-illustrations/teaching/dumbbell-shrug-rear-start.jpg'), '手臂下垂，两肩放松'),
      move: frame(require('../../assets/exercise-illustrations/teaching/dumbbell-shrug-rear-move.jpg'), '双肩同步抬起，手肘保持伸展'),
    },
  },
  'incline-dumbbell-press': {
    side: {
      view: '侧面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/incline-dumbbell-press-side-setup.jpg'), '调整斜靠背并确认锁稳'),
      start: frame(require('../../assets/exercise-illustrations/teaching/incline-dumbbell-press-side-start.jpg'), '头和上背贴垫，双脚着地'),
      move: frame(require('../../assets/exercise-illustrations/teaching/incline-dumbbell-press-side-move.jpg'), '沿上胸上方推起，臀部贴垫'),
    },
    rear: {
      view: '脚端斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/incline-dumbbell-press-rear-setup.jpg'), '找可调靠背凳和等重哑铃'),
      start: frame(require('../../assets/exercise-illustrations/teaching/incline-dumbbell-press-rear-start.jpg'), '哑铃停在上胸两侧'),
      move: frame(require('../../assets/exercise-illustrations/teaching/incline-dumbbell-press-rear-move.jpg'), '两手同步推起，顶部留出空隙'),
    },
  },
  'hammer-curl': {
    side: {
      view: '正面斜侧',
      setup: frame(require('../../assets/exercise-illustrations/teaching/hammer-curl-side-setup.jpg'), '取一对等重哑铃'),
      start: frame(require('../../assets/exercise-illustrations/teaching/hammer-curl-side-start.jpg'), '手臂垂下，掌心相对'),
      move: frame(require('../../assets/exercise-illustrations/teaching/hammer-curl-side-move.jpg'), '两肘留在身侧，两手同时抬起'),
    },
    rear: {
      view: '侧面',
      setup: frame(require('../../assets/exercise-illustrations/teaching/hammer-curl-rear-setup.jpg'), '确认握柄方便握稳'),
      start: frame(require('../../assets/exercise-illustrations/teaching/hammer-curl-rear-start.jpg'), '肩膀放松，手腕保持平直'),
      move: frame(require('../../assets/exercise-illustrations/teaching/hammer-curl-rear-move.jpg'), '屈肘抬起哑铃，躯干保持直立'),
    },
  },
  'upright-cycling': {
    side: {
      view: '侧面',
      setup: frame(require("../../assets/exercise-illustrations/teaching/upright-cycling-side-setup.jpg"), "找到座杆和踏板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/upright-cycling-side-start.jpg"), "坐稳后轻握车把"),
      move: frame(require("../../assets/exercise-illustrations/teaching/upright-cycling-side-move.jpg"), "踩到低处时膝盖仍微弯"),
    },
    rear: {
      view: '正面斜侧',
      setup: frame(require("../../assets/exercise-illustrations/teaching/upright-cycling-rear-setup.jpg"), "找到座杆和踏板"),
      start: frame(require("../../assets/exercise-illustrations/teaching/upright-cycling-rear-start.jpg"), "坐稳后轻握车把"),
      move: frame(require("../../assets/exercise-illustrations/teaching/upright-cycling-rear-move.jpg"), "踩到低处时膝盖仍微弯"),
    },
  },
  'neutral-lat-pulldown': {
    side: {
      view: '侧面',
      setup: frame(require("../../assets/exercise-illustrations/teaching/neutral-lat-pulldown-side-setup.jpg"), "找到并握把与压腿垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/neutral-lat-pulldown-side-start.jpg"), "双掌相对，两臂向上伸"),
      move: frame(require("../../assets/exercise-illustrations/teaching/neutral-lat-pulldown-side-move.jpg"), "手肘靠近肋部，握把停在上胸前"),
    },
    rear: {
      view: '正面斜侧',
      setup: frame(require("../../assets/exercise-illustrations/teaching/neutral-lat-pulldown-rear-setup.jpg"), "找到并握把与压腿垫"),
      start: frame(require("../../assets/exercise-illustrations/teaching/neutral-lat-pulldown-rear-start.jpg"), "双掌相对，两臂向上伸"),
      move: frame(require("../../assets/exercise-illustrations/teaching/neutral-lat-pulldown-rear-move.jpg"), "手肘靠近肋部，握把停在上胸前"),
    },
  },
  'barbell-curl': {
    side: {
      view: '正面斜侧',
      setup: frame(require("../../assets/exercise-illustrations/teaching/barbell-curl-side-setup.jpg"), "辨认固定重量直杆与两端配重"),
      start: frame(require("../../assets/exercise-illustrations/teaching/barbell-curl-side-start.jpg"), "掌心向前，直杆停在大腿前"),
      move: frame(require("../../assets/exercise-illustrations/teaching/barbell-curl-side-move.jpg"), "上臂贴近身体，弯肘举起直杆"),
    },
    rear: {
      view: '侧前方',
      setup: frame(require("../../assets/exercise-illustrations/teaching/barbell-curl-rear-setup.jpg"), "辨认固定重量直杆与两端配重"),
      start: frame(require("../../assets/exercise-illustrations/teaching/barbell-curl-rear-start.jpg"), "掌心向前，直杆停在大腿前"),
      move: frame(require("../../assets/exercise-illustrations/teaching/barbell-curl-rear-move.jpg"), "上臂贴近身体，弯肘举起直杆"),
    },
  },
};
