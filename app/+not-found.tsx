import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.medium,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: theme.fontSizes.title,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      marginBottom: theme.spacing.small,
    },
    message: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.muted,
      fontFamily: theme.fontFamily,
      textAlign: 'center',
      marginBottom: theme.spacing.large,
    },
    link: {
      fontSize: theme.fontSizes.body,
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      textDecorationLine: 'underline',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Page not found</Text>

      <Text style={styles.message}>
        This page does not exist.
      </Text>

      <Link href="/" style={styles.link}>
        Go back to search
      </Link>
    </View>
  );
}