import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useTheme } from '../src/theme';

import { RecentList } from '../src/components/RecentList';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();

  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  function handleSearch() {
    const name = city.trim();

    if (!name) {
      setError('Please enter a city name.');
      return;
    }
    setError('');

    router.push({
      pathname: '/weather/[city]',
      params: { city: name },
    });
  }

  function handleRecentSearch(name: string) {
    setCity(name);
    setError('');

    router.push({
      pathname: '/weather/[city]',
      params: { city: name },
    });
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.medium,
    },
    title: {
      fontSize: theme.fontSizes.title,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      marginBottom: theme.spacing.small,
    },
    subtitle: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.muted,
      fontFamily: theme.fontFamily,
      marginBottom: theme.spacing.large,
    },
    label: {
      fontSize: theme.fontSizes.body,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      marginBottom: theme.spacing.small,
    },
    input: {
      minHeight: 48,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius,
      paddingHorizontal: theme.spacing.medium,
      backgroundColor: theme.colors.surface,
      color: theme.colors.text,
      fontSize: theme.fontSizes.body,
      fontFamily: theme.fontFamily,
    },
    error: {
      color: theme.colors.error,
      fontSize: theme.fontSizes.small,
      fontFamily: theme.fontFamily,
      marginTop: theme.spacing.small,
    },
    button: {
      minHeight: 48,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius,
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
      <View style={styles.content}>
        <Text style={styles.title}>
          Weather Forecast
        </Text>

        <Text style={styles.subtitle}>
          Search weather by city
        </Text>

        <Text style={styles.label}>City</Text>

        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Enter city name"
          placeholderTextColor={theme.colors.muted}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />

        {error !== '' && (
          <Text style={styles.error}>{error}</Text>
        )}

        <Pressable
          onPress={handleSearch}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.buttonText}>
            Search
          </Text>
        </Pressable>
        <RecentList onSelect={handleRecentSearch} />

      </View>
    </SafeAreaView>
  );
}