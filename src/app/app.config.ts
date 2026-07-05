import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { TRAINING_PLAN_REPOSITORY } from './domain/training-plan/repositories/training-plan.repository';
import { LocalStorageTrainingPlanRepository } from './infrastructure/persistence/local-storage-training-plan.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: TRAINING_PLAN_REPOSITORY, useClass: LocalStorageTrainingPlanRepository }
  ]
};
