import { Transform } from 'class-transformer';
import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class WeatherQueryDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  city!: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.toUpperCase() : undefined,
  )
  @IsIn(['C', 'F', 'K'])
  tempUnit?: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.toUpperCase() : undefined,
  )
  @IsIn(['HPA', 'ATM', 'MMHG'])
  pressureUnit?: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.toUpperCase() : undefined,
  )
  @IsIn(['MPS', 'KMH', 'MPH'])
  windSpeedUnit?: string;
}
