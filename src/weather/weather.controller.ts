import { Controller, Get, Query } from '@nestjs/common';
import { WeatherQueryDto } from './dto/weather-query.dto';
import { WeatherService } from './weather.service';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  async getWeather(@Query() query: WeatherQueryDto) {
    return this.weatherService.getWeatherByCity(query.city);
  }
}
