import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it.each([
    [0, 'Clear'],
    [1, 'Partly cloudy'],
    [2, 'Partly cloudy'],
    [3, 'Cloudy'],
    [45, 'Fog'],
    [48, 'Fog'],
    [51, 'Drizzle'],
    [57, 'Drizzle'],
    [61, 'Rain'],
    [67, 'Rain'],
    [80, 'Rain'],
    [82, 'Rain'],
    [71, 'Snow'],
    [77, 'Snow'],
    [85, 'Snow'],
    [86, 'Snow'],
    [95, 'Thunderstorm'],
    [99, 'Thunderstorm'],
  ])('code %i is %s', (code, word) => {
    expect(describeWeather(code)).toBe(word);
  });

  it.each([4, 44, 50, 58, 70, 83, 100, -1])('code %i is Unknown', (code) => {
    expect(describeWeather(code)).toBe('Unknown');
  });
});
