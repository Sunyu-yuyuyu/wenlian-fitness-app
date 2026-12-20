import { DarkTheme, ThemeProvider } from 'expo-router/react-navigation';
import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { colors } from '@/theme';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.background,
    text: colors.label,
    border: colors.separator,
  },
};

export default function RootLayout() {

  return (
    <ThemeProvider value={theme}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerBackButtonDisplayMode: 'minimal',
          headerLargeTitleShadowVisible: false,
          headerShadowVisible: false,
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.label, fontWeight: '700' },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="workout" options={{ title: '训练计划' }} />
        <Stack.Screen name="muscle/[id]" options={{ title: '训练部位' }} />
        <Stack.Screen name="exercise/[id]/index" options={{ title: '动作' }} />
        <Stack.Screen name="exercise/[id]/learn" options={{ title: '开始学习' }} />
        <Stack.Screen name="equipment/[id]" options={{ title: '器械' }} />
      </Stack>
    </ThemeProvider>
  );
}
