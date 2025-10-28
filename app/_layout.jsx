import * as SystemUI from 'expo-system-ui';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';

export default function Layout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync('#0C0F14');
    NavigationBar.setBackgroundColorAsync('#000000');
    NavigationBar.setButtonStyleAsync('light');
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#0C0F14" translucent={false} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0C0F14' },
          animation: 'slide_from_left',
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="menu" options={{ title: 'Menu', animation: 'slide_from_right' }} />
        <Stack.Screen name="product/[id]" options={{ title: 'Product Detail' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
