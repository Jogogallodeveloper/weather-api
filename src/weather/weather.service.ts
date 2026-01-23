import { Injectable } from '@nestjs/common';
import { OpenWeatherClient } from './openweather.client';
import { mapOpenWeatherToResponse } from './mapper/weather-mapper';
import { WeatherResponse } from './types/weatheresponse.types.dto';

@Injectable()
export class WeatherService {
  constructor(private readonly openWeathercliente: OpenWeatherClient) {}

  async getWeatherByCity(city: string): Promise<WeatherResponse> {
    const data = await this.openWeathercliente.getCurrentWeatherByCity(city);
    return mapOpenWeatherToResponse(data);
  }
}
