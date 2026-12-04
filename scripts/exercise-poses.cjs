// Coordinate format: [side-view x, height on the page, distance to the right of the spine].
// A second limb is mirrored unless an exercise moves one side at a time.
const seatLeg = [[179, 170, 24], [186, 216, 25], [208, 223, 26]];
const standLeg = [[171, 174, 22], [170, 216, 24], [193, 223, 26]];
const freeArm = [[156, 137, 26], [159, 170, 29]];
const seatGrip = [[139, 139, 29], [161, 164, 30]];
const pose = (head, shoulder, hip, arm, leg, extra = {}) => ({ head, shoulder, hip, arm, leg, ...extra });
const seated = (arm, leg = seatLeg, extra = {}) => pose([143, 73], [143, 107], [146, 158], arm, leg, extra);
const standing = (arm, leg = standLeg, extra = {}) => pose([167, 69], [163, 104], [165, 142], arm, leg, extra);
const squatLeg = [[195, 174, 27], [170, 216, 24], [193, 223, 26]];

// For horizontal exercises the rear view is slightly elevated to make depth readable.
const scenes = {
  'incline-machine-chest-press': {
    equipment: 'incline', feature: [130, 180, 10], focus: 'hand',
    start: pose([123, 69], [133, 103], [150, 157], [[146, 140, 48], [181, 106, 47]], seatLeg),
    move: pose([123, 69], [133, 103], [150, 157], [[172, 87, 36], [212, 70, 35]], seatLeg),
  },
  'pec-deck-fly': {
    equipment: 'fly', feature: [161, 117, 81], focus: 'hand',
    start: seated([[151, 123, 46], [161, 117, 81]]),
    move: seated([[183, 121, 28], [219, 117, 5]]),
  },
  'dumbbell-bench-press': {
    equipment: 'flat-bench', feature: [156, 167, 12], focus: 'hand', overhead: true,
    start: pose([99, 148], [126, 158], [183, 158], [[137, 156, 45], [139, 120, 48]], [[227, 174, 29], [237, 215, 32], [259, 223, 32]]),
    move: pose([99, 148], [126, 158], [183, 158], [[130, 118, 30], [132, 81, 25]], [[227, 174, 29], [237, 215, 32], [259, 223, 32]]),
  },
  'seated-cable-row': {
    equipment: 'cable-row', feature: [225, 128, 0], focus: 'hand',
    start: pose([132, 78], [133, 112], [131, 164], [[174, 125, 17], [217, 129, 7]], [[178, 168, 24], [226, 183, 25], [238, 175, 26]]),
    move: pose([132, 78], [133, 112], [131, 164], [[106, 142, 25], [166, 137, 9]], [[178, 168, 24], [226, 183, 25], [238, 175, 26]]),
  },
  'chest-supported-machine-row': {
    equipment: 'row', feature: [167, 129, 0], focus: 'hand',
    start: seated([[183, 122, 30], [223, 129, 30]]),
    move: seated([[110, 133, 35], [165, 132, 30]]),
  },
  'machine-shoulder-press': {
    equipment: 'shoulder-press', feature: [160, 102, 47], focus: 'hand',
    start: seated([[148, 139, 46], [160, 103, 47]]),
    move: seated([[152, 69, 37], [156, 32, 35]]),
  },
  'seated-dumbbell-shoulder-press': {
    equipment: 'dumbbell-seat', feature: [127, 125, 0], focus: 'hand',
    start: seated([[150, 130, 49], [151, 91, 47]]),
    move: seated([[149, 68, 39], [151, 30, 29]]),
  },
  'machine-lateral-raise': {
    equipment: 'lateral', feature: [152, 138, 36], focus: 'elbow',
    start: seated([[150, 141, 29], [165, 155, 31]]),
    move: seated([[153, 112, 66], [172, 113, 81]]),
  },
  'cable-lateral-raise': {
    equipment: 'cable-side-low', feature: [76, 210, -94], focus: 'hand',
    start: standing([[167, 138, 26], [180, 164, 8]], standLeg, { otherArm: [[160, 138, -28], [162, 166, -25]] }),
    move: standing([[176, 113, 65], [187, 111, 101]], standLeg, { otherArm: [[160, 138, -28], [162, 166, -25]] }),
  },
  'dumbbell-curl': {
    equipment: 'dumbbell-seat', feature: [187, 221, 26], focus: 'hand',
    start: seated([[145, 137, 30], [148, 172, 32]]),
    move: seated([[145, 137, 30], [163, 105, 32]]),
  },
  'cable-curl': {
    equipment: 'cable-low-bar', feature: [270, 208, 0], focus: 'hand',
    start: standing([[163, 137, 26], [183, 164, 23]]),
    move: standing([[163, 137, 26], [184, 107, 23]]),
  },
  'preacher-curl': {
    equipment: 'preacher', feature: [171, 128, 24], focus: 'hand',
    start: seated([[185, 136, 24], [216, 158, 24]], seatLeg, { otherArm: [[144, 139, -25], [170, 143, -24]] }),
    move: seated([[185, 136, 24], [169, 103, 24]], seatLeg, { otherArm: [[144, 139, -25], [170, 143, -24]] }),
  },
  'rope-pushdown': {
    equipment: 'cable-high-rope', feature: [270, 43, 0], focus: 'hand',
    start: standing([[164, 139, 25], [201, 123, 19]]),
    move: standing([[164, 139, 25], [176, 177, 33]]),
  },
  'cable-overhead-extension': {
    equipment: 'cable-overhead', feature: [75, 66, 0], focus: 'hand',
    start: pose([174, 77], [166, 110], [146, 147], [[177, 71, 22], [137, 54, 16]], [[174, 176, 23], [191, 216, 24], [211, 223, 24]], { otherLeg: [[132, 175, -21], [109, 215, -23], [128, 223, -23]] }),
    move: pose([174, 77], [166, 110], [146, 147], [[177, 71, 22], [212, 40, 17]], [[174, 176, 23], [191, 216, 24], [211, 223, 24]], { otherLeg: [[132, 175, -21], [109, 215, -23], [128, 223, -23]] }),
  },
  'seated-dip': {
    equipment: 'dip', feature: [169, 151, 29], focus: 'hand',
    start: seated([[129, 126, 30], [161, 130, 35]]),
    move: seated([[144, 140, 30], [153, 174, 35]]),
  },
  'machine-crunch': {
    equipment: 'crunch', feature: [158, 91, 25], focus: 'shoulder',
    start: seated([[170, 120, 30], [167, 91, 30]]),
    move: pose([182, 97], [169, 126], [146, 158], [[193, 131, 30], [191, 101, 30]], seatLeg),
  },
  'dead-bug': {
    equipment: 'mat', feature: [167, 210, 0], focus: 'foot', overhead: true,
    start: pose([95, 199], [122, 203], [175, 205], [[122, 163, 25], [123, 127, 25]], [[175, 158, 24], [221, 157, 25], [219, 144, 25]]),
    move: pose([95, 199], [122, 203], [175, 205], [[99, 174, 25], [64, 157, 25]], [[218, 192, 24], [262, 190, 24], [274, 184, 25]], { otherArm: [[122, 163, -25], [123, 127, -25]], otherLeg: [[175, 158, -24], [221, 157, -25], [219, 144, -25]], swapArms: true }),
  },
  'forearm-plank': {
    equipment: 'mat', feature: [233, 214, 25], focus: 'knee', overhead: true,
    start: pose([251, 159], [232, 173], [167, 178], [[232, 213, 25], [265, 214, 25]], [[128, 215, 21], [92, 211, 23], [83, 221, 23]]),
    move: pose([251, 157], [232, 171], [165, 185], [[232, 213, 25], [265, 214, 25]], [[121, 201, 21], [88, 211, 23], [83, 221, 23]]),
  },
  'pallof-press': {
    equipment: 'cable-side-mid', feature: [76, 121, -94], focus: 'hand',
    start: standing([[176, 137, 24], [193, 116, 3]]),
    move: standing([[207, 116, 13], [248, 115, 3]]),
  },
  'glute-bridge': {
    equipment: 'mat', feature: [243, 220, 26], focus: 'hip', overhead: true,
    start: pose([96, 200], [123, 208], [176, 207], [[149, 214, 29], [177, 217, 33]], [[218, 161, 24], [239, 214, 25], [261, 221, 26]]),
    move: pose([96, 200], [123, 208], [176, 181], [[149, 214, 29], [177, 217, 33]], [[218, 161, 24], [239, 214, 25], [261, 221, 26]]),
  },
  'machine-hip-thrust': {
    equipment: 'hip-thrust', feature: [166, 171, 0], focus: 'hip', overhead: true,
    start: pose([99, 117], [127, 136], [167, 184], [[146, 151, 28], [170, 172, 30]], [[213, 142, 25], [230, 196, 28], [252, 203, 29]]),
    move: pose([99, 123], [127, 136], [170, 142], [[145, 151, 28], [169, 136, 30]], [[213, 142, 25], [230, 196, 28], [252, 203, 29]]),
  },
  'hip-abduction': {
    equipment: 'abduction', feature: [175, 164, 33], focus: 'knee',
    start: seated(seatGrip, [[179, 170, 25], [188, 211, 25], [207, 218, 26]]),
    move: seated(seatGrip, [[174, 170, 57], [180, 211, 52], [198, 218, 56]]),
  },
  'cable-glute-kickback': {
    equipment: 'cable-ankle', feature: [159, 207, 23], focus: 'ankle',
    start: pose([194, 75], [185, 106], [158, 144], [[209, 121, 27], [240, 116, 26]], [[163, 171, 23], [159, 212, 23], [175, 221, 24]]),
    move: pose([194, 75], [185, 106], [158, 144], [[209, 121, 27], [240, 116, 26]], [[130, 167, 24], [98, 183, 26], [107, 195, 27]], { otherLeg: [[163, 173, -23], [162, 215, -24], [186, 223, -24]] }),
  },
  'seated-leg-press': {
    equipment: 'leg-press', feature: [244, 159, 28], focus: 'foot', overhead: true,
    start: pose([112, 101], [124, 127], [157, 179], [[138, 156, 28], [162, 174, 31]], [[199, 137, 29], [232, 172, 31], [243, 151, 31]]),
    move: pose([112, 101], [124, 127], [157, 179], [[138, 156, 28], [162, 174, 31]], [[213, 163, 29], [266, 170, 32], [278, 152, 32]]),
  },
  'leg-extension': {
    equipment: 'leg-extension', feature: [180, 161, 35], focus: 'ankle',
    start: seated(seatGrip, [[181, 168, 24], [189, 213, 25], [208, 220, 25]]),
    move: seated(seatGrip, [[181, 168, 24], [230, 168, 25], [250, 171, 25]]),
  },
  'hack-squat': {
    equipment: 'hack', feature: [122, 131, 42], focus: 'hip',
    start: pose([114, 63], [127, 96], [160, 141], [[147, 121, 28], [148, 91, 30]], [[183, 175, 25], [205, 207, 28], [228, 212, 29]]),
    move: pose([126, 92], [139, 125], [170, 171], [[158, 148, 28], [159, 120, 30]], [[208, 171, 27], [205, 207, 28], [228, 212, 29]]),
  },
  'goblet-squat': {
    equipment: 'kettlebell', feature: [192, 124, 0], focus: 'hip',
    start: standing([[170, 138, 22], [190, 113, 9]]),
    move: pose([179, 99], [172, 129], [145, 165], [[170, 156, 22], [191, 139, 9]], squatLeg),
  },
  'seated-leg-curl': {
    equipment: 'leg-curl', feature: [179, 160, 34], focus: 'ankle',
    start: seated(seatGrip, [[181, 168, 24], [227, 172, 25], [243, 165, 25]]),
    move: seated(seatGrip, [[181, 168, 24], [168, 213, 25], [185, 219, 25]]),
  },
  'prone-leg-curl': {
    equipment: 'prone-curl', feature: [216, 169, 28], focus: 'ankle', overhead: true,
    start: pose([94, 160], [119, 157], [171, 159], [[119, 186, 27], [146, 184, 27]], [[215, 166, 24], [259, 171, 25], [270, 184, 26]]),
    move: pose([94, 160], [119, 157], [171, 159], [[119, 186, 27], [146, 184, 27]], [[215, 166, 24], [226, 121, 25], [240, 116, 26]]),
  },
  'dumbbell-rdl': {
    equipment: 'loose-dumbbells', feature: [182, 162, 25], focus: 'hip',
    start: standing([[167, 138, 25], [184, 163, 29]]),
    move: pose([217, 116], [188, 128], [134, 148], [[187, 159, 25], [187, 186, 29]], [[167, 175, 22], [170, 216, 24], [193, 223, 26]]),
  },
  'standing-calf-raise': {
    equipment: 'standing-calf', feature: [184, 211, 26], focus: 'heel',
    start: pose([162, 66], [160, 98], [160, 137], [[181, 125, 29], [204, 114, 31]], [[170, 174, 24], [165, 207, 24], [196, 216, 25]]),
    move: pose([162, 52], [160, 84], [160, 123], [[181, 111, 29], [204, 100, 31]], [[170, 160, 24], [177, 194, 24], [196, 216, 25]]),
  },
  'seated-calf-raise': {
    equipment: 'seated-calf', feature: [177, 155, 26], focus: 'heel',
    start: seated(seatGrip, [[182, 171, 24], [177, 211, 24], [207, 219, 25]]),
    move: seated(seatGrip, [[182, 159, 24], [187, 198, 24], [207, 219, 25]]),
  },
  'leg-press-calf-raise': {
    equipment: 'leg-press-calf', feature: [263, 150, 30], focus: 'heel', overhead: true,
    start: pose([104, 101], [116, 127], [148, 179], [[134, 154, 29], [153, 175, 32]], [[205, 166, 29], [253, 171, 31], [264, 149, 31]]),
    move: pose([104, 101], [116, 127], [148, 179], [[134, 154, 29], [153, 175, 32]], [[205, 166, 29], [256, 158, 31], [276, 147, 31]]),
  },
};

module.exports = { scenes };
