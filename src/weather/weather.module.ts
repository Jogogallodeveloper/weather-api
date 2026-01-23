import { Module } from '@nestjs/common';
import { WeatherController } from './weather.controller';
import { HttpModule } from '@nestjs/axios';
import { WeatherService } from './weather.service';
import { OpenWeatherClient } from './openweather.client';

@Module({
  imports: [HttpModule],
  controllers: [WeatherController],
  providers: [WeatherService, OpenWeatherClient],
})
export class WeatherModule {}
