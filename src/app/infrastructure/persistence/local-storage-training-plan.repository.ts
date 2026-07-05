import { Injectable } from '@angular/core';
import { TrainingPlanRepository } from '../../domain/training-plan/repositories/training-plan.repository';
import { TrainingPlanState } from '../../domain/training-plan/entities/training-plan-state.entity';

const STORAGE_KEY = 'fit-plan-state-v1';

@Injectable({ providedIn: 'root' })
export class LocalStorageTrainingPlanRepository implements TrainingPlanRepository {
  private readonly available = this.detectStorage();

  isPersistenceAvailable(): boolean {
    return this.available;
  }

  load(): TrainingPlanState | null {
    if (!this.available) return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as TrainingPlanState) : null;
    } catch {
      return null; // corrupt JSON: caller falls back to defaults
    }
  }

  save(state: TrainingPlanState): void {
    if (!this.available) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage quota exceeded or unavailable mid-session: silently ignore
    }
  }

  private detectStorage(): boolean {
    try {
      localStorage.setItem('__t', '1');
      localStorage.removeItem('__t');
      return true;
    } catch {
      return false;
    }
  }
}
