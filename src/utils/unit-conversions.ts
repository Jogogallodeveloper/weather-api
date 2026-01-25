import {
  PressureUnit,
  TempUnit,
  WindSpeedUnit,
} from 'src/weather/types/weather-units.types';

/**
 * Generic rounding helper
 * Keeps numeric output consistent across the API
 */
function round(value: number, decimals = 2): number {
  return Number(value.toFixed(decimals));
}

/**
 * Temperature conversion
 * Base unit: Celsius (C)
 */
export function convertTemperatureFromC(
  valueCelsius: number,
  targetUnit: TempUnit,
): number {
  switch (targetUnit) {
    case 'C':
      return round(valueCelsius, 2);

    case 'F':
      return round((valueCelsius * 9) / 5 + 32, 2);

    case 'K':
      return round(valueCelsius + 273.15, 2);

    default:
      // Defensive fallback (should never happen due to validation)
      return round(valueCelsius, 2);
  }
}

/**
 * Pressure conversion
 * Base unit: hectoPascal (hPa)
 */
export function convertPressureFromHpa(
  valueHpa: number,
  targetUnit: PressureUnit,
): number {
  switch (targetUnit) {
    case 'HPA':
      return round(valueHpa, 2);

    case 'ATM':
      // 1 atm = 1013.25 hPa
      return round(valueHpa / 1013.25, 4);

    case 'MMHG':
      // 1 hPa ≈ 0.750061683 mmHg
      return round(valueHpa * 0.750061683, 2);

    default:
      return round(valueHpa, 2);
  }
}

/**
 * Wind speed conversion
 * Base unit: meters per second (m/s)
 */
export function convertWindSpeedFromMps(
  valueMps: number,
  targetUnit: WindSpeedUnit,
): number {
  switch (targetUnit) {
    case 'MPS':
      return round(valueMps, 2);

    case 'KMH':
      // 1 m/s = 3.6 km/h
      return round(valueMps * 3.6, 2);

    case 'MPH':
      // 1 m/s ≈ 2.23694 mph
      return round(valueMps * 2.236936292, 2);

    default:
      return round(valueMps, 2);
  }
}
