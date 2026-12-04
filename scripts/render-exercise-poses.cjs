const { scenes } = require('./exercise-poses.cjs');

const phases = ['setup', 'start', 'move'];
const viewpoints = ['side', 'rear'];
const mirrored = ([x, y, z = 0]) => [x, y, -z];

function makeLibraryDiagrams(art) {
  return Object.entries(scenes).flatMap(([id, scene]) => viewpoints.map((view) => [
    `${id}-${view}`,
    (phase) => draw(scene, view, phase, art),
  ]));
}

function draw(scene, view, phase, art) {
  const { line, box, dot, sideHead, rearHead, mark, arrow, color } = art;
  const { metal, pad, faint, clothes, pants, skin } = color;
  const position = scene[phase === 'move' ? 'move' : 'start'];
  const isRear = view === 'rear';
  const point = ([x, y, z = 0]) => isRear
    ? [180 + z, scene.overhead ? 126 + (y - 160) * 0.60 + (x - 172) * 0.76 : y + (x - 172) * 0.10]
    : [x, y];
  const stroke = (points, tint, width) => line(points.map(point), tint, width);
  const joint = (xyz, radius, tint) => dot(...point(xyz), radius, tint);
  const { head, shoulder, hip, arm, leg } = position;
  const otherArm = position.otherArm ?? arm.map(mirrored);
  const otherLeg = position.otherLeg ?? leg.map(mirrored);
  const [hx, hy] = point(head);
  const shoulderPoint = [...shoulder, 24];
  const hipPoint = [...hip, 16];
  const arms = position.swapArms
    ? [[mirrored(shoulderPoint), ...arm.map(mirrored)], [shoulderPoint, ...otherArm.map(mirrored)]]
    : [[mirrored(shoulderPoint), ...otherArm], [shoulderPoint, ...arm]];
  const legs = [[mirrored(hipPoint), ...otherLeg], [hipPoint, ...leg]];
  const paths = [
    stroke(legs[0].slice(0, 3), isRear ? pants : '#779184', 13),
    stroke(legs[1].slice(0, 3), pants, 15),
    ...legs.map((limb) => stroke(limb.slice(-2), '#213A34', 9)),
    stroke(arms[0], isRear ? skin : '#A76F55', 10),
    stroke([shoulder, hip], clothes, isRear ? 42 : 28),
    isRear ? rearHead(hx, hy) : sideHead(hx, hy),
    stroke(arms[1], skin, 11),
  ];

  const kit = drawEquipment(scene.equipment, position, view, point, art);
  const markPoint = point(scene.feature);
  const markerAt = [markPoint[0] < 180 ? Math.max(35, markPoint[0] - 36) : Math.min(325, markPoint[0] + 36),
    markPoint[1] > 179 ? markPoint[1] - 24 : markPoint[1] + 22];
  let indicator = '';
  if (phase === 'setup') {
    indicator = mark(1, ...markerAt, ...markPoint);
  }
  if (phase === 'move') {
    const from = point(getFocus(scene.start, scene.focus));
    const to = point(getFocus(scene.move, scene.focus));
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (length > 12) {
      const shift = to[0] > 245 ? -20 : 21;
      const x0 = Math.max(30, Math.min(330, from[0] + shift));
      const x1 = Math.max(30, Math.min(330, to[0] + shift));
      const y0 = Math.max(18, Math.min(224, from[1] - 5));
      const y1 = Math.max(18, Math.min(224, to[1] - 5));
      indicator = arrow(x0, y0, x1, y1);
      if (isRear && !position.otherArm && !position.otherLeg && Math.abs(to[0] - 180) > 16) {
        indicator += arrow(360 - x0, y0, 360 - x1, y1);
      }
    } else {
      indicator = line([[to[0] - 12, to[1] + 14], [to[0] + 12, to[1] + 14]], color.cue, 3);
    }
  }
  const floor = scene.overhead && isRear
    ? box(100, 36, 160, 183, faint, 14)
    : line([[52, 226], [307, 226]], faint, 2);
  return floor + kit.behind + paths.join('') + kit.front + indicator;
}

function getFocus(p, name) {
  const points = {
    hand: p.arm[1], elbow: p.arm[0], hip: p.hip, shoulder: p.shoulder,
    knee: p.leg[0], ankle: p.leg[1], heel: p.leg[1], foot: p.leg[2],
  };
  return points[name];
}

function drawEquipment(kind, p, view, point, art) {
  const { line, box, dot, weightStack, color } = art;
  const { metal, pad, faint, cue } = color;
  const isRear = view === 'rear';
  const [handX, handY] = point(p.arm[1]);
  const [kneeX, kneeY] = point(p.leg[0]);
  const [ankleX, ankleY] = point(p.leg[1]);
  const [footX, footY] = point(p.leg[2]);
  const [, hipY] = point(p.hip);
  const [, shoulderY] = point(p.shoulder);
  const counterpart = point(p.otherArm?.[1] ?? mirrored(p.arm[1]));
  const stroke = (points, tint = metal, width = 6) => line(points.map(point), tint, width);
  const stick = (x, y, width = 32) => line([[x - width / 2, y], [x + width / 2, y]], pad, 10);
  const paired = (make) => make(handX, handY) + (isRear ? make(...counterpart) : '');
  const knob = (x, y) => dot(x, y, 5, cue);
  const bench = (x, y, width) => box(x, y, width, 11, pad)
    + line([[x + 12, y + 12], [x + 12, 221]], metal, 6)
    + line([[x + width - 12, y + 12], [x + width - 12, 221]], metal, 6);
  const seat = (x = 120, y = 166, width = 65) => isRear
    ? bench(144, y, width)
    : bench(x, y, width);
  const backrest = (steep = true) => isRear
    ? box(157, 108, 46, 61, faint, 8)
    : line(steep ? [[125, 102], [131, 164]] : [[120, 97], [139, 162]], pad, 13);
  const machine = (left = 78, right = 279, top = 57) => line([[left, 222], [left, top], [right, top], [right, 222]], faint, 6)
    + weightStack(right - 15, 110, 110);
  function dumbbell(x, y) {
    return line([[x - 12, y], [x + 12, y]], metal, 5)
      + box(x - 14, y - 8, 6, 16, '#475D54', 2) + box(x + 8, y - 8, 6, 16, '#475D54', 2);
  }

  switch (kind) {
    case 'incline':
    case 'fly':
    case 'shoulder-press':
    case 'lateral':
    case 'dip': {
      const base = machine() + seat() + backrest(kind !== 'incline');
      const stays = line([[isRear ? 98 : 260, kind === 'dip' ? 170 : 72], [handX, handY]], metal, 5)
        + (isRear ? line([[262, kind === 'dip' ? 170 : 72], counterpart], metal, 5) : '');
      const handle = paired((x, y) => line([[x, y - 6], [x, y + 6]], '#344B42', 6));
      const arms = kind === 'lateral' ? [p.arm[0], mirrored(p.arm[0])].slice(0, isRear ? 2 : 1)
        .map((xyz) => stick(...point(xyz), 18)).join('') : '';
      return {
        behind: base + stays,
        front: handle + arms + (kind === 'dip' ? stick(isRear ? 180 : 170, 153, 27) : ''),
      };
    }
    case 'row':
      return {
        behind: machine() + seat()
          + stick(isRear ? 180 : 168, 129, isRear ? 47 : 20)
          + line([[isRear ? 180 : 168, 131], [isRear ? 180 : 173, 181]], metal, 6)
          + paired((x, y) => line([[x, y], [isRear ? (x < 180 ? 109 : 251) : 255, 104]], metal, 5)),
        front: paired((x, y) => stick(x, y, 11)),
      };
    case 'cable-row': {
      const pulley = isRear ? [180, 185] : [268, 183];
      return {
        behind: seat(99, 172, 109) + weightStack(isRear ? 256 : 267, 107, 110)
          + line([pulley, [handX, handY]], metal, 3),
        front: isRear ? stick(180, 184, 85) : line([[234, 190], [245, 164]], '#475D54', 10),
      };
    }
    case 'flat-bench':
      return { behind: isRear ? box(150, 45, 60, 156, pad, 8) : bench(84, 168, 123), front: paired(dumbbell) };
    case 'dumbbell-seat':
      return { behind: seat() + backrest(), front: paired(dumbbell) };
    case 'loose-dumbbells':
      return { behind: '', front: paired(dumbbell) };
    case 'preacher':
      return {
        behind: seat() + (isRear ? box(133, 117, 95, 41, faint, 6) : line([[150, 116], [190, 145]], pad, 12))
          + line([[isRear ? 180 : 179, 143], [isRear ? 180 : 179, 221]], metal, 6),
        front: dumbbell(handX, handY),
      };
    case 'kettlebell': {
      const x = isRear ? 180 : handX;
      return {
        behind: '',
        front: box(x - 11, handY - 8, 22, 15, metal, 5) + dot(x, handY + 11, 13, '#475D54'),
      };
    }
    case 'cable-side-mid':
    case 'cable-side-low':
    case 'cable-low-bar':
    case 'cable-high-rope':
    case 'cable-overhead':
    case 'cable-ankle': {
      const sideways = kind === 'cable-side-mid' || kind === 'cable-side-low';
      const nearLeft = sideways || kind === 'cable-overhead';
      const x = nearLeft ? (isRear ? 86 : 76) : (kind === 'cable-ankle' ? 241 : 273);
      const height = {
        'cable-side-mid': 121, 'cable-side-low': 210, 'cable-low-bar': 208,
        'cable-high-rope': 43, 'cable-overhead': 65, 'cable-ankle': 207,
      }[kind];
      const contact = kind === 'cable-ankle' ? [ankleX, ankleY] : [handX, handY];
      const both = kind === 'cable-high-rope' || kind === 'cable-overhead';
      const join = both ? [(handX + counterpart[0]) / 2, (handY + counterpart[1]) / 2 - 10] : contact;
      return {
        behind: line([[x, 223], [x, 31]], faint, 12) + weightStack(x - 15, 96, 125)
          + line([[x, height], join], metal, 3)
          + (both ? line([contact, join, counterpart], metal, 3) : ''),
        front: knob(x, height) + (kind === 'cable-ankle'
          ? box(ankleX - 7, ankleY - 6, 14, 9, '#475D54')
          : kind === 'cable-low-bar' && isRear
            ? line([contact, counterpart], '#475D54', 5) : dot(handX, handY, 5, '#475D54')),
      };
    }
    case 'crunch':
      return {
        behind: machine() + seat() + backrest() + paired((x, y) => line([[isRear ? (x < 180 ? 100 : 260) : 222, 72], [x, y]], metal, 5)),
        front: paired((x, y) => stick(x, y, 14)),
      };
    case 'mat':
      return { behind: isRear ? box(113, 35, 134, 204, '#D9E2D8', 13) : box(69, 220, 223, 8, '#CBD9CD'), front: '' };
    case 'hip-thrust': {
      const [x, y] = point(p.hip);
      return {
        behind: (isRear ? box(147, 52, 66, 52, pad, 8) : bench(101, 140, 52))
          + (isRear ? stick(180, footY + 5, 94) : box(210, 204, 67, 11, pad))
          + line([[isRear ? 247 : 193, 216], [x, y]], metal, 7),
        front: stick(x, y - 3, isRear ? 49 : 34),
      };
    }
    case 'abduction': {
      const knee = p.leg[0];
      const [otherX, otherY] = point(mirrored(knee));
      return {
        behind: machine() + seat() + backrest(),
        front: box(kneeX + (isRear ? 7 : 0), kneeY - 13, isRear ? 12 : 19, 24, pad)
          + (isRear ? box(otherX - 19, otherY - 13, 12, 24, pad) : ''),
      };
    }
    case 'leg-press':
    case 'leg-press-calf': {
      const calf = kind === 'leg-press-calf';
      const footplate = isRear ? box(130, footY - 12, 101, 31, '#B0BFB2', 7)
        : line([[footX - (calf ? 17 : 20), footY + 32], [footX + (calf ? 0 : 8), footY - 14]], pad, 13);
      return {
        behind: footplate + (isRear ? box(153, 60, 53, 59, faint, 7) : line([[111, 117], [145, 182], [174, 183]], pad, 14))
          + (isRear ? '' : weightStack(292, 109, 111))
          + stroke([[124, 219, -43], [265, 219, -43]], metal, 7)
          + stroke([[124, 219, 43], [265, 219, 43]], metal, 7),
        front: '',
      };
    }
    case 'leg-extension':
    case 'leg-curl':
    case 'prone-curl': {
      const prone = kind === 'prone-curl';
      const support = prone
        ? (isRear ? box(145, 51, 70, 138, pad, 7) : bench(94, 169, 120))
        : seat() + backrest();
      const link = line([[kneeX, kneeY], [ankleX, ankleY - 8]], metal, 4);
      const roller = (x, y) => isRear ? stick(x, y - 8, 25) : dot(x + (kind === 'leg-extension' ? 6 : -6), y - 8, 8, pad);
      return {
        behind: support + link + weightStack(263, 110, 111),
        front: roller(ankleX, ankleY)
          + (isRear ? roller(...point(mirrored(p.leg[1]))) : '')
          + (kind === 'leg-curl' ? stick(isRear ? 180 : 174, kneeY - 16, isRear ? 78 : 36) : ''),
      };
    }
    case 'hack': {
      const [sx, sy] = point(p.shoulder);
      const [px, py] = point(p.hip);
      const rails = isRear ? line([[123, 222], [123, 44], [237, 44], [237, 222]], faint, 7)
        : line([[98, 69], [198, 217]], faint, 11) + line([[121, 63], [218, 205]], faint, 7);
      return {
        behind: rails + stick(isRear ? 180 : 218, footY + 5, 94)
          + (isRear ? box(152, sy, 57, py - sy + 9, faint, 7) : line([[sx - 10, sy], [px - 10, py]], pad, 15))
          + (isRear ? stick(147, sy - 4, 17) + stick(212, sy - 4, 17) : stick(sx + 1, sy - 9, 20)),
        front: knob(isRear ? 123 : 122, 131),
      };
    }
    case 'standing-calf':
      return {
        behind: machine(102, 269, 35) + stick(isRear ? 180 : 210, footY + 5, isRear ? 89 : 37)
          + line([[isRear ? 180 : 143, 40], [isRear ? 180 : 153, shoulderY - 6]], metal, 5)
          + paired((x, y) => line([[isRear ? (x < 180 ? 103 : 268) : 249, y + 10], [x, y]], metal, 4)),
        front: paired((x, y) => stick(x, y, 12))
          + (isRear ? stick(155, shoulderY - 7, 30) + stick(205, shoulderY - 7, 30) : stick(158, shoulderY - 7, 23)),
      };
    case 'seated-calf':
      return {
        behind: seat() + stick(isRear ? 180 : 217, footY + 6, isRear ? 84 : 33) + line([[isRear ? 242 : 231, 220], [kneeX, kneeY - 12]], metal, 6),
        front: isRear ? stick(153, kneeY - 12, 20) + stick(207, kneeY - 12, 20) : stick(kneeX, kneeY - 12, 28),
      };
  }
  throw new Error(`Unknown illustration equipment: ${kind}`);
}

module.exports = { makeLibraryDiagrams, phases, viewpoints };
