import { Injectable } from '@nestjs/common';
import { OpenWeatherClient } from './openweather.client';
import {
  mapOpenWeatherToResponse,
  WeatherResponse,
} from './mapper/weather-mapper';

Injectable();
export class WeatherService {
  constructor(private readonly openWeathercliente: OpenWeatherClient) {}

  async getWeatherByCity(city: string): Promise<WeatherResponse> {
    const data = await this.openWeathercliente.getCurrentWeatherByCity(city);
    return mapOpenWeatherToResponse(data);
  }
}
