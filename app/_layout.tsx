import { Stack } from 'expo-router';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

import { useTheme } from '../src/theme';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';

const queryClient = new QueryClient();

export default function RootLayout() {
  const theme = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerTintColor: theme.colors.text,
            headerTitleStyle: {
              fontSize: theme.fontSizes.body,
              fontFamily: theme.fontFamily,
            },
            contentStyle: {
              backgroundColor: theme.colors.background,
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: 'Weather' }}
          />

          <Stack.Screen
            name="weather/[city]"
            options={{ title: 'Weather Details' }}
          />

          <Stack.Screen
            name="+not-found"
            options={{ title: 'Not Found' }}
          />
        </Stack>
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}