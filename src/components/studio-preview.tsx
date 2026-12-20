import { Image } from 'expo-image';
import { useId } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Svg, { Defs, FeColorMatrix, Filter, Image as SvgImage, RadialGradient, Rect, Stop } from 'react-native-svg';

import { lessonImages, stationImages } from '@/data/reviewed/images';

// 导入的图卡包含浅色器械和场景背景，保留原对比度。只在原白底插图预览中淡化底色。
// 放大、器械识别和姿势对照始终展示原图。
const scenes = new Set([
  ...Object.values(stationImages),
  ...Object.values(lessonImages).flatMap(pair => [pair.start, pair.move]),
]);

// Web SVG 默认在线性 RGB 中运算，原生使用另一条亮度曲线。
// 用蓝色通道区分暖色肤色与接近白色的背景，保留灰阶细节。
const matrix = [
  .82, .16, .04, 0, .003,
  .11, .88, .14, 0, .007,
  .10, .22, .85, 0, .012,
  ...(Platform.OS === 'web' ? [-.2, -1.15, -1.95, 2.68, 0] : [-.25, -1.75, -3.65, 5.08, 0]),
];

export function StudioPreview({ source, alt, compact }: { source: number; alt?: string; compact?: boolean }) {
  const id = 'studio' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const filter = 'url(#' + id + ')';
  if (scenes.has(source)) {
    return <Image source={source} accessible={!!alt} accessibilityLabel={alt} contentFit="contain"
      style={StyleSheet.absoluteFill} loading="eager" />;
  }
  return <>
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none"
      accessible={Platform.OS !== 'web' && !!alt} accessibilityLabel={Platform.OS === 'web' ? undefined : alt}>
      <Defs>
        <Filter id={id} x="0%" y="0%" width="100%" height="100%">
          <FeColorMatrix type="matrix" values={matrix} />
        </Filter>
        <RadialGradient id={id + 'glow'} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor="#306663" />
          <Stop offset="1" stopColor="#172F36" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      {!compact && <Rect width="100%" height="100%" fill={'url(#' + id + 'glow)'} />}
      {Platform.OS !== 'web' && <SvgImage href={source} filter={filter} width="100%" height="100%" />}
    </Svg>
    {Platform.OS === 'web' && <View style={[StyleSheet.absoluteFill, { filter }]}>
      <Image source={source} accessible={!!alt} accessibilityLabel={alt} contentFit="contain"
        style={StyleSheet.absoluteFill} loading="eager" />
    </View>}
  </>;
}
