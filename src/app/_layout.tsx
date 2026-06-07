import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { useRtlSetup } from '@/hooks/use-rtl';
import { QueryProvider } from '@/providers/query-provider';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useRtlSetup();

  return (
    <QueryProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Users' }} />
          <Stack.Screen name="users/[id]" options={{ title: 'User Details' }} />
        </Stack>
      </ThemeProvider>
    </QueryProvider>
  );
}
