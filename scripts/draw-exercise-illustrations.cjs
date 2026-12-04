// Regenerate the original PNGs with: node scripts/draw-exercise-illustrations.cjs [path-to-sharp]
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require(process.argv[2] || 'sharp');
const { makeLibraryDiagrams, phases } = require('./render-exercise-poses.cjs');

const paper = '#F2F5EF';
const metal = '#707F79';
const pad = '#677970';
const faint = '#C6D0C7';
const clothes = '#38654F';
const pants = '#304A43';
const skin = '#BE8261';
const hair = '#342E2B';
const cue = '#9C4A26';

function line(points, color = metal, width = 5, extra = '') {
  return `<path d="M ${points.map(point => point.join(' ')).join(' L ')}" fill="none" stroke="${color}"
    stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
}

function box(x, y, w, h, color, r = 5) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" rx="${r}"/>`;
}

function dot(x, y, r, color) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
}

function arrow(x, y, endX, endY) {
  const angle = Math.atan2(endY - y, endX - x);
  const wing = turn => [endX - 11 * Math.cos(angle + turn), endY - 11 * Math.sin(angle + turn)];
  return line([[x, y], [endX, endY]], cue, 4) + line([wing(-0.65), [endX, endY], wing(0.65)], cue, 4);
}

function mark(number, x, y, toX, toY) {
  return line([[x, y], [toX, toY]], cue, 2.5)
    + dot(toX, toY, 4, cue) + dot(x, y, 12, cue)
    + `<text x="${x}" y="${y + 5}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="white">${number}</text>`;
}

function weightStack(x, y, height) {
  const plates = Array.from({ length: 8 }, (_, i) => box(x + 4, y + height - 7 - 6 * i, 21, 4, metal, 1));
  return box(x, y, 29, height, faint) + plates.join('') + dot(x + 15, y + height - 23, 3, cue);
}

function sideHead(x, y) {
  return `<g transform="translate(${x} ${y})">
    <path d="M -11 9 Q -18 2 -14 -8 Q -7 -19 5 -14 Q 13 -12 14 -4 L 18 3 L 13 5 Q 13 15 4 16 L -3 15 L -5 24 L -13 20 Z" fill="${skin}"/>
    <path d="M -11 9 Q -22 3 -16 -9 Q -10 -20 4 -17 Q 12 -16 14 -8 Q 9 -3 4 -6 L -2 1 L -6 7 Z" fill="${hair}"/>
    ${dot(10, -2, 1.2, hair)}
  </g>`;
}

function seatedBody({ shoulder, hip, knee, ankle, head }) {
  const [ax, ay] = ankle;
  return line([[hip[0] - 6, hip[1]], [knee[0] - 11, knee[1] + 4], [ax - 12, ay]], '#779184', 11)
    + line([[ax - 15, ay + 3], [ax + 4, ay + 3]], '#566963', 8)
    + line([hip, knee, ankle], pants, 16)
    + line([[ax - 4, ay + 4], [ax + 19, ay + 4]], '#213A34', 9)
    + line([hip, shoulder], clothes, 27) + sideHead(...head);
}

function pressFrame(pose) {
  const setup = pose === 'setup';
  const pushed = pose === 'move';
  const hand = pushed ? [228, 112] : [184, 112];
  const arm = pushed ? [[142, 111], [184, 120], hand] : [[142, 111], [140, 148], hand];
  return line([[73, 224], [73, 43], [274, 43], [274, 224]], faint, 8)
    + weightStack(260, 106, 113)
    + line([[133, 219], [133, 146]], metal, 8)
    + box(113, 92, 13, 72, pad) + box(114, 161, 56, 11, pad)
    + line([[250, 57], [247, 83], [hand[0] + 2, 107]], metal, 7)
    + (setup ? '' : seatedBody({
      shoulder: [139, 113], hip: [134, 155], knee: [185, 166], ankle: [192, 217], head: [137, 80],
    }) + line(arm, skin, 12))
    + line([[hand[0], 105], [hand[0], 123]], '#344B42', 6)
    + (setup ? mark(1, 109, 193, 134, 185) + mark(2, 210, 75, ...hand) : '')
    + (pushed ? arrow(167, 88, 224, 88) : '');
}

function pulldownFrame(pose) {
  const setup = pose === 'setup';
  const pulled = pose === 'move';
  const hand = pulled ? [174, 117] : [174, 49];
  const arm = pulled ? [[142, 119], [150, 154], hand] : [[142, 119], [155, 82], hand];
  return line([[82, 225], [82, 22], [174, 22]], faint, 8)
    + weightStack(67, 106, 112)
    + line([[174, 22], hand], metal, 3)
    + line([[142, 220], [142, 175], [190, 175], [190, 153]], metal, 7)
    + box(111, 174, 58, 11, pad)
    + (setup ? '' : seatedBody({
      shoulder: [140, 119], hip: [144, 169], knee: [187, 174], ankle: [192, 217], head: [142, 86],
    }) + line(arm, skin, 12))
    + box(161, 156, 39, 12, pad)
    + line([[155, hand[1] + 3], [161, hand[1]], [189, hand[1]], [195, hand[1] + 3]], '#344B42', 5)
    + (setup ? mark(1, 216, 60, ...hand) + mark(2, 219, 147, 186, 161) : '')
    + (pulled ? arrow(214, 62, 214, 115) : '');
}

function assistedFrame(pose) {
  const setup = pose === 'setup';
  const pulled = pose === 'move';
  const lift = pulled ? -47 : 0;
  const platform = 213 + lift;
  const knees = 207 + lift;
  const shoulder = 130 + lift;
  const elbow = pulled ? 103 : 88;
  return line([[85, 227], [85, 34], [269, 34], [269, 227]], faint, 8)
    + weightStack(254, 105, 115)
    + line([[175, 224], [175, platform]], metal, 8)
    + line([[105, 226], [105, 196], [123, 196]], metal, 6)
    + box(76, 189, 44, 10, pad) + box(75, 215, 28, 9, pad)
    + line([[99, 50], [249, 50]], '#344B42', 7)
    + box(139, platform, 74, 12, '#657D71')
    + (setup ? '' : line([[152, shoulder], [pulled ? 108 : 129, elbow], [109, 50]], skin, 11)
      + line([[198, shoulder], [pulled ? 241 : 221, elbow], [241, 50]], skin, 11)
      + line([[157, 170 + lift], [155, knees], [158, knees - 12]], pants, 13)
      + line([[193, 170 + lift], [195, knees], [192, knees - 12]], pants, 13)
      + `<path d="M 151 ${shoulder - 6} Q 175 ${shoulder - 15} 199 ${shoulder - 6}
         L 193 ${171 + lift} Q 175 ${178 + lift} 157 ${171 + lift} Z" fill="${clothes}"/>`
      + dot(175, shoulder - 23, 16, skin) + dot(175, shoulder - 29, 14, hair)
      + dot(109, 50, 6, skin) + dot(241, 50, 6, skin))
    + (setup ? mark(1, 48, 165, 96, 194) + mark(2, 215, 171, 180, platform + 5) : '')
    + (pulled ? arrow(224, 185, 224, 137) : '');
}

function rearHead(x, y) {
  return box(x - 6, y + 7, 12, 24, skin)
    + dot(x, y, 16, skin) + dot(x, y - 4, 15, hair);
}

function rearArms(shoulder, elbow, hand) {
  const left = [shoulder, elbow, hand];
  const right = left.map(([x, y]) => [360 - x, y]);
  return line(left, skin, 12) + line(right, skin, 12);
}

function rearSeatedBody(shoulderY, hipY) {
  return line([[166, hipY], [149, 176], [148, 220]], pants, 14)
    + line([[194, hipY], [211, 176], [212, 220]], pants, 14)
    + box(137, 216, 23, 10, '#213A34')
    + box(200, 216, 23, 10, '#213A34')
    + `<path d="M 150 ${shoulderY} Q 180 ${shoulderY - 16} 210 ${shoulderY}
       L 199 ${hipY + 6} Q 180 ${hipY + 14} 161 ${hipY + 6} Z" fill="${clothes}"/>`
    + rearHead(180, shoulderY - 27);
}

function pressRearFrame(pose) {
  const setup = pose === 'setup';
  const pushed = pose === 'move';
  const hand = pushed ? [123, 108] : [119, 112];
  const elbow = pushed ? [135, 121] : [115, 139];
  const [x, y] = hand;
  const backrest = box(154, 108, 52, 59, pad, 8);
  const handles = line([[x, y - 7], [x, y + 9]], '#344B42', 6)
    + line([[360 - x, y - 7], [360 - x, y + 9]], '#344B42', 6);

  return line([[90, 225], [90, 39], [270, 39], [270, 225]], faint, 8)
    + weightStack(259, 107, 113)
    + line([[180, 222], [180, 151]], metal, 9)
    + box(143, 162, 74, 12, pad)
    + line([[101, 65], [112, 87], [x, y - 6]], metal, 6)
    + line([[259, 65], [248, 87], [360 - x, y - 6]], metal, 6)
    + (setup ? backrest : rearArms([150, 115], elbow, hand) + rearSeatedBody(114, 160)
      + `<g opacity="0.32">${backrest}</g>`)
    + handles
    + (setup ? mark(1, 122, 193, 181, 184) + mark(2, 235, 78, 360 - x, y) : '')
    + (pushed ? line([[112, 124], [128, 124]], cue, 3)
      + line([[232, 124], [248, 124]], cue, 3) : '');
}

function pulldownRearFrame(pose) {
  const setup = pose === 'setup';
  const pulled = pose === 'move';
  const barY = pulled ? 116 : 49;
  const elbow = pulled ? [126, 156] : [126, 82];
  const hand = [110, barY];
  return line([[90, 224], [90, 23], [180, 23]], faint, 8)
    + weightStack(75, 108, 112)
    + line([[180, 23], [180, barY]], metal, 3)
    + line([[180, 219], [180, 174]], metal, 8)
    + box(142, 168, 76, 11, pad)
    + box(135, 154, 30, 10, pad) + box(195, 154, 30, 10, pad)
    + line([[102, barY + 6], [117, barY], [243, barY], [258, barY + 6]], '#344B42', 6)
    + (setup ? '' : rearArms([153, 115], elbow, hand) + rearSeatedBody(114, 166)
      + dot(110, barY + 3, 6, skin) + dot(250, barY + 3, 6, skin))
    + (setup ? mark(1, 271, 74, 248, barY + 2) + mark(2, 255, 173, 222, 159) : '')
    + (pulled ? arrow(101, 123, 101, 158) + arrow(259, 123, 259, 158) : '');
}

function assistedSideFrame(pose) {
  const setup = pose === 'setup';
  const pulled = pose === 'move';
  const lift = pulled ? -45 : 0;
  const platform = 205 + lift;
  const shoulder = [146, 121 + lift];
  const grip = [184, 50];
  const elbow = pulled ? [147, 97] : [164, 86];
  return line([[86, 224], [86, 33], [248, 33], [248, 224]], faint, 8)
    + weightStack(241, 105, 115)
    + line([[203, 222], [203, 90]], faint, 8)
    + line([[203, platform + 6], [162, platform + 6]], metal, 7)
    + box(124, platform, 57, 12, '#657D71')
    + line([[219, 226], [219, 185]], metal, 6)
    + box(205, 178, 33, 10, pad) + box(210, 213, 25, 9, pad)
    + line([[224, 38], [210, 50], [175, 50]], '#344B42', 6)
    + (setup ? '' : line([[140, 162 + lift], [159, 199 + lift], [116, 190 + lift]], '#779184', 11)
      + line([[138, 161 + lift], [151, 200 + lift], [107, 192 + lift]], pants, 14)
      + line([[108, 192 + lift], [101, 202 + lift]], '#213A34', 8)
      + line([[138, 160 + lift], shoulder], clothes, 25)
      + sideHead(145, 88 + lift)
      + line([shoulder, elbow, grip], skin, 11)
      + dot(...grip, 6, skin))
    + (setup ? mark(1, 235, 145, 220, 183) + mark(2, 112, 165, 153, platform + 4) : '')
    + (pulled ? arrow(115, 158, 115, 114) : '');
}

const diagrams = [
  ['chest-press', pressFrame],
  ['chest-press-rear', pressRearFrame],
  ['lat-pulldown', pulldownFrame],
  ['lat-pulldown-rear', pulldownRearFrame],
  ['assisted-pull-up', assistedFrame],
  ['assisted-pull-up-side', assistedSideFrame],
  ...makeLibraryDiagrams({
    line, box, dot, arrow, mark, weightStack, sideHead, rearHead,
    color: { metal, pad, faint, clothes, pants, skin, cue },
  }),
];

async function main() {
  const output = path.resolve(__dirname, '../assets/exercise-illustrations');
  await fs.mkdir(output, { recursive: true });
  for (const [name, draw] of diagrams) {
    for (const pose of phases) {
      const art = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="244" viewBox="0 0 360 244">
        ${box(0, 0, 360, 244, paper, 0)}
        ${line([[48, 226], [312, 226]], faint, 2)}
        ${draw(pose)}
      </svg>`;
      await sharp(Buffer.from(art), { density: 144 }).png({ palette: true }).toFile(path.join(output, `${name}-${pose}.png`));
    }
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
