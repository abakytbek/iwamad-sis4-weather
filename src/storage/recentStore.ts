import AsyncStorage from '@react-native-async-storage/async-storage';

export const RECENT_KEY = 'recent-searches';

export async function loadRecent(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(RECENT_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    // Broken or unreadable storage: start with an empty list.
    return [];
  }
}

export async function saveRecent(list: string[]): Promise<void> {
  await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(list));
}
