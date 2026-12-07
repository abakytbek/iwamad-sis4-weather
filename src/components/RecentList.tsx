import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

type Props = {
  onSelect: (city: string) => void;
};

export function RecentList({ onSelect }: Props) {
  const { recent, remove } = useRecentSearches();
  const theme = useTheme();

  if (recent.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text
        accessibilityRole="header"
        style={[
          styles.heading,
          {
            color: theme.colors.text,
            fontSize: theme.fontSizes.heading,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Recent searches
      </Text>
      <Text
        style={[
          styles.hint,
          { color: theme.colors.muted, fontSize: theme.fontSizes.small, fontFamily: theme.fontFamily },
        ]}
      >
        Tap a city to search again, long-press to remove it.
      </Text>

      {recent.map((city) => (
        <Pressable
          key={city.toLowerCase()}
          accessibilityRole="button"
          accessibilityHint="Long-press to remove"
          onPress={() => onSelect(city)}
          onLongPress={() => remove(city)}
          style={({ pressed }) => [
            styles.item,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.border,
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.fontSizes.body,
              fontFamily: theme.fontFamily,
            }}
          >
            {city}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    gap: 8,
  },
  heading: {
    fontWeight: '600',
  },
  hint: {
    marginBottom: 4,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
