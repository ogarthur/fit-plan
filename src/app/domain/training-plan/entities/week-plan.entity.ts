export interface WeekPlanItem {
  readonly id: string;
  readonly label: string;
  readonly strength?: boolean;
  readonly rest?: boolean;
}

/** Fixed weekly template: what is expected each weekday (0 = Monday). */
export type WeekPlanTemplate = readonly (readonly WeekPlanItem[])[];

/** Completion log: isoDate -> itemId -> done. */
export type DoneLog = Record<string, Record<string, boolean>>;
