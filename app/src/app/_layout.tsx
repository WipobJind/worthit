import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PreferenceProvider } from '../preferences';
import { loadProducts } from '../products';
import { colors } from '../theme';

export default function RootLayout() {
  // get the latest products from Supabase when the app opens
  useEffect(() => {
    loadProducts();
  }, []);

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
        <Stack.Screen name="products" options={{ title: 'All products' }} />
        <Stack.Screen name="enter" options={{ title: 'Type barcode' }} />
      </Stack>
    </PreferenceProvider>
  );
}
