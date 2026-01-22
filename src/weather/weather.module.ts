import { Module } from '@nestjs/common';
import { WeatherController } from './weather.controller';
import { HttpModule } from '@nestjs/axios';
import { OpenWeatherClient } from './openweather.client';

@Module({
  imports: [HttpModule],
  controllers: [WeatherController],
  providers: [OpenWeatherClient, OpenWeatherClient],
})
export class WeatherModule {}
