import React, { useState, useEffect } from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '../context/CartContext'; // 1. Import
import AnimatedSplash from '../components/AnimatedSplash';

export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);
const logo = require('../assets/logo.png');
  useEffect(() => {
    setTimeout(() => {
      setIsAppReady(true);
    }, 2500);
  }, []);

  if (!isAppReady) {
    return <AnimatedSplash  imageSource={logo} />
  }

  return (
    <SafeAreaProvider>
      {/* 2. Provider MUST wrap everything */}
      <CartProvider> 
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="product/[id]"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
              headerShown: true,
              headerStyle: { backgroundColor: '#1C1C1E' },
              headerTintColor: '#fff',
              headerTitle: 'Product Details',
            }}
          />
        </Stack>
      </CartProvider>
    </SafeAreaProvider>
  );
}