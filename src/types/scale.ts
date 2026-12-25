import type { LengthUnits } from 'convert-units/definitions/length';

export interface ScaleFormValues {
  conversion: string;
}

export interface ScaleEntry {
  id: string;
  unit: LengthUnits;
  targetUnit: LengthUnits;
  value: number;
}

export interface ScaleResult extends ScaleEntry {
  result: number;
}
