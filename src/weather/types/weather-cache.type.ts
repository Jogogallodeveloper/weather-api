export type WeatherCacheEntry<T> = {
  value: T;
  expiresAt: number;
  createdAt: number;
};
