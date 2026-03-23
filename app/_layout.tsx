import '../global.css';

import { sqlite } from '@/database/client';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';

export default function Layout() {
  useEffect(() => {
    (async () => {
      await sqlite.init();
    })();
  }, []);

  return (
    <Stack screenOptions={{ animation: 'slide_from_right' }}>
      <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
      <Stack.Screen name="(main)" options={{ headerShown: false }} />
    </Stack>
  );
}
