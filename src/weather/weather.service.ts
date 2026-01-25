import { Injectable } from '@nestjs/common';
import { OpenWeatherClient } from './openweather.client';
import { mapOpenWeatherToResponse } from './mapper/weather-mapper';

import type { WeatherResponse } from './types/weatheresponse.types.dto';
import type { WeatherCacheEntry } from './types/weather-cache.type';
import type {
  TempUnit,
  PressureUnit,
  WindSpeedUnit,
  UnitPreferences,
} from './types/weather-units.types';

import { WeatherQueryDto } from './dto/weather-query.dto';

@Injectable()
export class WeatherService {
  // In-memory cache (fast, simple)
  private readonly cache = new Map<
    string,
    WeatherCacheEntry<WeatherResponse>
  >();

  // In-flight requests map to deduplicate concurrent calls
  private readonly inFlight = new Map<string, Promise<WeatherResponse>>();

  // Cache TTL: how long a value is considered fresh
  private readonly ttlMs = 30_000; // 30 seconds

  // Stale max age: how long we allow serving stale data if upstream fails
  private readonly staleMaxMs = 5 * 60_000; // 5 minutes

  constructor(private readonly openWeatherClient: OpenWeatherClient) {}

  async getWeather(query: WeatherQueryDto): Promise<WeatherResponse> {
    const city = query.city;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const prefs = this.buildUnitPreferences(query);

    const key = this.buildCacheKey(city, prefs);
    const now = Date.now();

    // 1) Fresh cache hit
    const cached = this.cache.get(key);
    if (cached && cached.expiresAt > now) {
      return cached.value;
    }

    // 2) In-flight dedupe: reuse the same promise if already fetching
    const pending = this.inFlight.get(key);
    if (pending) {
      return pending;
    }

    // 3) Create a single in-flight request for this key
    const promise = (async () => {
      try {
        const data = await this.openWeatherClient.getCurrentWeatherByCity(city);

        // Mapper now converts + adds units
        const mapped = mapOpenWeatherToResponse(data, prefs);

        this.cache.set(key, {
          value: mapped,
          createdAt: now,
          expiresAt: now + this.ttlMs,
        });

        return mapped;
      } catch (err) {
        // Optional: serve stale data if upstream fails and stale is not too old
        if (cached && now - cached.createdAt <= this.staleMaxMs) {
          return cached.value;
        }
        throw err;
      } finally {
        // Always remove in-flight after completion
        this.inFlight.delete(key);
      }
    })();

    this.inFlight.set(key, promise);
    return promise;
  }

  private buildUnitPreferences(query: WeatherQueryDto): UnitPreferences {
    // Apply defaults when user doesn't specify a unit
    const tempUnit = (query.tempUnit ?? 'C') as TempUnit;
    const pressureUnit = (query.pressureUnit ?? 'HPA') as PressureUnit;
    const windSpeedUnit = (query.windSpeedUnit ?? 'MPS') as WindSpeedUnit;

    return { tempUnit, pressureUnit, windSpeedUnit };
  }

  private buildCacheKey(city: string, prefs: UnitPreferences): string {
    // Normalize input to reduce cache fragmentation
    const normalizedCity = city.trim().toLowerCase();

    // Include unit preferences to avoid mixing cached responses
    return `${normalizedCity}|temp=${prefs.tempUnit}|pressure=${prefs.pressureUnit}|wind=${prefs.windSpeedUnit}`;
  }
}
