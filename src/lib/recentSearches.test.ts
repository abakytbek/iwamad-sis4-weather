import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the new city first', () => {
    expect(addRecent(['Astana', 'Paris'], 'Almaty')).toEqual(['Almaty', 'Astana', 'Paris']);
  });

  it('removes a duplicate ignoring case and moves it to the front', () => {
    expect(addRecent(['Astana', 'Almaty', 'Paris'], 'almaty')).toEqual([
      'almaty',
      'Astana',
      'Paris',
    ]);
  });

  it('keeps at most five cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });

  it('does not change the original list', () => {
    const list = ['Astana'];
    addRecent(list, 'Almaty');
    expect(list).toEqual(['Astana']);
  });

  it('ignores an empty city', () => {
    expect(addRecent(['Astana'], '   ')).toEqual(['Astana']);
  });
});

describe('removeRecent', () => {
  it('removes the city ignoring case', () => {
    expect(removeRecent(['Almaty', 'Astana'], 'ALMATY')).toEqual(['Astana']);
  });

  it('returns the same cities when the city is not in the list', () => {
    expect(removeRecent(['Almaty', 'Astana'], 'Oslo')).toEqual(['Almaty', 'Astana']);
  });
});
