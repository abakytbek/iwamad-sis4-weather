import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useTheme } from '../../src/theme';

import { useEffect } from 'react';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';

export default function WeatherScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { add } = useRecentSearches();
  const { city } = useLocalSearchParams<{ city: string }>();

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isRefetching,
  } = useCityWeather(city ?? '');

  useEffect(() => {
  if (data) {
    add(data.city.name);
  }
}, [data, add]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.medium,
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.medium,
    },
    title: {
      fontSize: theme.fontSizes.title,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
    },
    country: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.muted,
      fontFamily: theme.fontFamily,
      marginTop: theme.spacing.small,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius,
      padding: theme.spacing.large,
      marginTop: theme.spacing.large,
      alignItems: 'center',
    },
    temperature: {
      fontSize: theme.fontSizes.temperature,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
    },
    description: {
      fontSize: theme.fontSizes.heading,
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      marginTop: theme.spacing.small,
    },
    humidity: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.muted,
      fontFamily: theme.fontFamily,
      marginTop: theme.spacing.medium,
    },
    message: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      textAlign: 'center',
      marginTop: theme.spacing.medium,
    },
    error: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.error,
      fontFamily: theme.fontFamily,
      textAlign: 'center',
    },
    button: {
      minHeight: 48,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius,
      paddingHorizontal: theme.spacing.large,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: theme.spacing.medium,
    },
    buttonText: {
      color: theme.colors.onPrimary,
      fontSize: theme.fontSizes.body,
      fontFamily: theme.fontFamily,
      fontWeight: 'bold',
    },
    pressed: {
      opacity: 0.6,
    },
  });

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom']}
    >
      <Stack.Screen
        options={{ title: data?.city.name ?? city ?? 'Weather' }}
      />

      {!city?.trim() ? (
        <View style={styles.center}>
          <Text style={styles.error}>City not found</Text>

          <Pressable
            onPress={() => router.replace('/')}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.buttonText}>Back to search</Text>
          </Pressable>
        </View>
      ) : isPending ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
          />

          <Text style={styles.message}>
            Loading weather
          </Text>
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.error}>
            {error.message === 'City not found'
              ? 'City not found'
              : 'Could not load the weather'}
          </Text>

          {error.message !== 'City not found' && (
            <Pressable
              onPress={() => refetch()}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.buttonText}>Retry</Text>
            </Pressable>
          )}

          <Pressable
            onPress={() => router.replace('/')}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.buttonText}>
              Back to search
            </Text>
          </Pressable>
        </View>
      ) : data ? (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={() => {
                refetch();
            }}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
        >
          <Text style={styles.title}>
            {data.city.name}
          </Text>

          <Text style={styles.country}>
            {data.city.country}
          </Text>

          <View style={styles.card}>
            <Text style={styles.temperature}>
              {data.weather.temperature}°C
            </Text>

            <Text style={styles.description}>
              {describeWeather(data.weather.weatherCode)}
            </Text>

            <Text style={styles.humidity}>
              Humidity: {data.weather.humidity}%
            </Text>
          </View>
        </ScrollView>
      ) : null}
    </SafeAreaView>
  );
}