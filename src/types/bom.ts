export interface BomFormValues {
  columns: number;
  height: number;
  bomText: string;
}

export interface BomGroup {
  id: string;
  parts: string[];
  values: string[];
}
