import {
  convertPressureFromHpa,
  convertTemperatureFromC,
  convertWindSpeedFromMps,
} from 'src/utils/unit-conversions';
import type { WeatherApiResponse } from '../types/openweather.types';
import { UnitPreferences } from '../types/weather-units.types';
import type { WeatherResponse } from '../types/weatheresponse.types.dto';

export function mapOpenWeatherToResponse(
  data: WeatherApiResponse,
  prefs: UnitPreferences,
): WeatherResponse {
  return {
    currentTemperature: {
      value: convertTemperatureFromC(data.main.temp, prefs.tempUnit),
      unit: prefs.tempUnit,
    },
    feelsLikeTemperature: {
      value: convertTemperatureFromC(data.main.feels_like, prefs.tempUnit),
      unit: prefs.tempUnit,
    },
    maximumTemperatureToday: {
      value: convertTemperatureFromC(data.main.temp_max, prefs.tempUnit),
      unit: prefs.tempUnit,
    },
    minimumTemperatureToday: {
      value: convertTemperatureFromC(data.main.temp_min, prefs.tempUnit),
      unit: prefs.tempUnit,
    },
    pressure: {
      value: convertPressureFromHpa(data.main.pressure, prefs.pressureUnit),
      unit:
        prefs.pressureUnit === 'HPA' ? 'hPa' : prefs.pressureUnit.toLowerCase(),
    },
    humidity: {
      value: data.main.humidity,
      unit: '%',
    },
    windSpeed: {
      value: convertWindSpeedFromMps(data.wind.speed, prefs.windSpeedUnit),
      unit:
        prefs.windSpeedUnit === 'MPS'
          ? 'm/s'
          : prefs.windSpeedUnit === 'KMH'
            ? 'km/h'
            : 'mph',
    },
    windDirection: {
      value: data.wind.deg,
      unit: '°',
    },
  };
}
