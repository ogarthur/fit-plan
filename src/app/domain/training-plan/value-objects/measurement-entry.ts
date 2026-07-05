export interface MeasurementEntry {
  readonly date: string; // ISO yyyy-mm-dd
  readonly waistCm: number | null;
  readonly chestCm: number | null;
  readonly armCm: number | null;
}
