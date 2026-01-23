import type { OpenWeatherCurrentResponse } from '../types/openweather.types';
import { WeatherResponse } from '../types/weatheresponse.types.dto';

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
