import { InjectionToken } from '@angular/core';
import { TrainingPlanState } from '../entities/training-plan-state.entity';

/** Port: persistence contract for the training-plan aggregate, implemented in infrastructure. */
export interface TrainingPlanRepository {
  load(): TrainingPlanState | null;
  save(state: TrainingPlanState): void;
  isPersistenceAvailable(): boolean;
}

export const TRAINING_PLAN_REPOSITORY = new InjectionToken<TrainingPlanRepository>(
  'TRAINING_PLAN_REPOSITORY'
);
