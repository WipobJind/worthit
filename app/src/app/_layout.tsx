import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PreferenceProvider } from '../preferences';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <PreferenceProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTransparent: false,
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="product/[barcode]" options={{ title: 'Product' }} />
        <Stack.Screen name="enter" options={{ title: 'Type barcode' }} />
      </Stack>
    </PreferenceProvider>
  );
}
