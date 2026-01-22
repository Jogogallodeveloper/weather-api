import type { OpenWeatherCurrentResponse } from '../types/openweather.types';

export type WeatherResponse = {
  currentTemperature: number;
  feelsLikeTemperature: number;
  maximumTemperatureToday: number;
  minimumTemperatureToday: number;
  pressure: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
};

export function mapOpenWeatherToResponse(
  data: OpenWeatherCurrentResponse,
): WeatherResponse {
  return {
    currentTemperature: data.main.temp,
    feelsLikeTemperature: data.main.feels_like,
    maximumTemperatureToday: data.main.temp_max,
    minimumTemperatureToday: data.main.temp_min,
    pressure: data.main.pressure,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    windDirection: data.wind.deg,
  };
}
