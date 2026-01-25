export type ValueWithUnit = {
  value: number;
  unit: string;
};

export type WeatherResponse = {
  currentTemperature: ValueWithUnit;
  feelsLikeTemperature: ValueWithUnit;
  maximumTemperatureToday: ValueWithUnit;
  minimumTemperatureToday: ValueWithUnit;
  pressure: ValueWithUnit;
  humidity: ValueWithUnit;
  windSpeed: ValueWithUnit;
  windDirection: ValueWithUnit;
};
