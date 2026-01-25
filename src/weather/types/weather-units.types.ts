// Temperature units
export type TempUnit = 'C' | 'F' | 'K';

// Pressure units
export type PressureUnit = 'HPA' | 'ATM' | 'MMHG';

// Wind speed units
export type WindSpeedUnit = 'MPS' | 'KMH' | 'MPH';

export type ValueWithUnit = { value: number; unit: string };

export type UnitPreferences = {
  tempUnit: TempUnit;
  pressureUnit: PressureUnit;
  windSpeedUnit: WindSpeedUnit;
};
