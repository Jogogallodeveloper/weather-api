import { Controller, Get, Query } from '@nestjs/common';
import { OpenWeatherClient } from './openweather.client';
import { WeatherQueryDto } from './dto/weather-query.dto';

@Controller('weather')
export class WeatherController {
  constructor(private readonly openWeatherClient: OpenWeatherClient) {}

  @Get()
  async getWeather(@Query() query: WeatherQueryDto) {
    return this.weatherService.getWeatherByCity(query.city);
  }
}
