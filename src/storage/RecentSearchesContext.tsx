import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearchesValue = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearchesValue | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);
  // Latest list, so add/remove never work on a stale copy.
  const listRef = useRef<string[]>([]);
  // Resolves once the stored list is loaded; add/remove wait for it,
  // so an early add does not overwrite what is in storage.
  const loaded = useRef<Promise<void> | null>(null);

  useEffect(() => {
    loaded.current = loadRecent().then((stored) => {
      listRef.current = stored;
      setRecent(stored);
    });
  }, []);

  const update = useCallback(async (change: (list: string[]) => string[]) => {
    await loaded.current;
    const next = change(listRef.current);
    listRef.current = next;
    setRecent(next);
    try {
      await saveRecent(next);
    } catch (error) {
      console.warn('Could not save recent searches', error);
    }
  }, []);

  const add = useCallback(
    (city: string) => {
      void update((list) => addRecent(list, city));
    },
    [update],
  );

  const remove = useCallback(
    (city: string) => {
      void update((list) => removeRecent(list, city));
    },
    [update],
  );

  const value = useMemo(() => ({ recent, add, remove }), [recent, add, remove]);

  return (
    <RecentSearchesContext.Provider value={value}>{children}</RecentSearchesContext.Provider>
  );
}

export function useRecentSearches(): RecentSearchesValue {
  const value = useContext(RecentSearchesContext);
  if (!value) {
    throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  }
  return value;
}
