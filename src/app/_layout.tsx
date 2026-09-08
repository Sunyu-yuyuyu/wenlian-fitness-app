import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerBackButtonDisplayMode: 'minimal',
          headerLargeTitleShadowVisible: false,
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="muscle/[id]" options={{ title: '训练部位' }} />
        <Stack.Screen name="exercise/[id]/index" options={{ title: '动作' }} />
        <Stack.Screen name="exercise/[id]/learn" options={{ title: '开始学习' }} />
        <Stack.Screen name="equipment/[id]" options={{ title: '器械' }} />
      </Stack>
    </ThemeProvider>
  );
}
