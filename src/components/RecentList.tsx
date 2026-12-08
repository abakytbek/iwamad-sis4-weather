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
    <View style={{ marginTop: theme.spacing.large, gap: theme.spacing.small }}>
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
        style={{
          color: theme.colors.muted,
          fontSize: theme.fontSizes.small,
          fontFamily: theme.fontFamily,
        }}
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
              paddingVertical: theme.spacing.medium,
              paddingHorizontal: theme.spacing.medium,
              borderRadius: theme.radius,
              backgroundColor: theme.colors.surface,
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
  heading: {
    fontWeight: '600',
  },
  item: {
    borderWidth: StyleSheet.hairlineWidth,
  },
});
