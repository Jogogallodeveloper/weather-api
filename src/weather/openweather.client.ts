import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { WeatherApiResponse } from './types/openweather.types';

// type WeatherApiResponse = {
//   main: {
//     temp: number;
//     feels_like: number;
//     temp_max: number;
//     temp_min: number;
//     pressure: number;
//     humidity: number;
//   };
//   wind: {
//     speed: number;
//     deg: number;
//   };
// };

@Injectable()
export class OpenWeatherClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.baseUrl = this.config.get<string>(
      'OPENWEATHER_BASE_URL',
      'https://api.openweathermap.org',
    );
    this.apiKey = this.config.get<string>('OPENWEATHER_API_KEY', '');
  }

  async getCurrentWeatherByCity(city: string): Promise<WeatherApiResponse> {
    if (!this.apiKey) {
      throw new ServiceUnavailableException('OpenWeather API key is missing');
    }

    const url = `${this.baseUrl}/data/2.5/weather`;

    const res = await firstValueFrom(
      this.http.get<WeatherApiResponse>(url, {
        params: {
          q: city,
          appid: this.apiKey,
          limit: 60,
          units: 'metric',
        },
        timeout: 3000,
      }),
    );

    return res.data;
  }
}
