import { DoneLog } from './week-plan.entity';
import { WeightEntry } from '../value-objects/weight-entry';
import { MeasurementEntry } from '../value-objects/measurement-entry';
import { LiftEntry } from '../value-objects/lift-entry';

export type Theme = 'dark' | 'light';

/** Aggregate root for the training-plan bounded context. */
export interface TrainingPlanState {
  readonly theme: Theme;
  readonly startDate: string; // ISO yyyy-mm-dd, anchor for compliance calculation
  readonly done: DoneLog;
  readonly weights: readonly WeightEntry[];
  readonly measures: readonly MeasurementEntry[];
  readonly lifts: readonly LiftEntry[];
}

export function createDefaultTrainingPlanState(today = new Date()): TrainingPlanState {
  return {
    theme: 'dark',
    startDate: today.toISOString().slice(0, 10),
    done: {},
    weights: [],
    measures: [],
    lifts: []
  };
}
