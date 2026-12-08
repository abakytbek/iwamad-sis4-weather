import { useQuery } from '@tanstack/react-query';
import {
  searchCity,
  getCurrentWeather,
  type City,
  type CurrentWeather,
} from './weather';

export type CityWeather = {
  city: City;
  weather: CurrentWeather;
};

const FIVE_MINUTES = 5 * 60 * 1000;

export function useCityWeather(name: string) {
  const key = name.trim().toLowerCase();

  return useQuery<CityWeather, Error>({
    queryKey: ['weather', key],
    queryFn: async () => {
      const city = await searchCity(key);
      const weather = await getCurrentWeather(
        city.latitude,
        city.longitude
      );
      return { city, weather };
    },
    enabled: key.length > 0,
    staleTime: FIVE_MINUTES,
    retry: (count, error) =>
      error.message !== 'City not found' && count < 2,
  });
}
