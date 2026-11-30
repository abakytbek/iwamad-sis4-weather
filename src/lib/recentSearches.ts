export const MAX_RECENT = 5;

const normalize = (city: string): string => city.trim().toLowerCase();

/**
 * Returns a new list with `city` at the front.
 * Removes any existing entry with the same name (case-insensitive)
 * and keeps at most MAX_RECENT cities.
 */
export function addRecent(list: readonly string[], city: string): string[] {
  const trimmed = city.trim();
  if (!trimmed) return [...list];

  const key = normalize(trimmed);
  const rest = list.filter((item) => normalize(item) !== key);

  return [trimmed, ...rest].slice(0, MAX_RECENT);
}

/**
 * Returns a new list without `city` (case-insensitive match).
 */
export function removeRecent(list: readonly string[], city: string): string[] {
  const key = normalize(city);
  return list.filter((item) => normalize(item) !== key);
}
