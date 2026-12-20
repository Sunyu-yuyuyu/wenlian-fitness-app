import { useId } from 'react';
import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

// Transparent sheen over the actual surface. Clip to the parent's corner radius.
export function Glass({ bright = false }: { bright?: boolean }) {
  const id = 'shine' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return <Svg pointerEvents="none" style={StyleSheet.absoluteFill} width="100%" height="100%">
    <Defs>
      <LinearGradient id={id} x1="0%" y1="0%" x2="15%" y2="100%">
        <Stop offset="0" stopColor="#fff" stopOpacity={bright ? .4 : .2} />
        <Stop offset=".12" stopColor="#e6fffb" stopOpacity={bright ? .26 : .09} />
        <Stop offset=".64" stopColor="#788c9c" stopOpacity={bright ? .12 : .02} />
        <Stop offset="1" stopColor="#bcf5eb" stopOpacity=".07" />
      </LinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill={'url(#' + id + ')'} />
  </Svg>;
}

export function FrostedLayer() {
  return <View pointerEvents="none" style={StyleSheet.absoluteFill}>
    {Platform.OS !== 'android' && <BlurView style={StyleSheet.absoluteFill} tint="dark" intensity={55} />}
    <View style={[StyleSheet.absoluteFill, { backgroundColor: Platform.OS === 'android' ? '#151D24' : 'rgba(13,21,28,0.78)' }]} />
    <Glass />
  </View>;
}
