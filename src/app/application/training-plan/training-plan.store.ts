import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import {
  TRAINING_PLAN_REPOSITORY,
  TrainingPlanRepository
} from '../../domain/training-plan/repositories/training-plan.repository';
import {
  TrainingPlanState,
  createDefaultTrainingPlanState
} from '../../domain/training-plan/entities/training-plan-state.entity';
import { ComplianceService } from '../../domain/training-plan/compliance.service';
import { WeightEntry } from '../../domain/training-plan/value-objects/weight-entry';
import { MeasurementEntry } from '../../domain/training-plan/value-objects/measurement-entry';
import { LiftEntry } from '../../domain/training-plan/value-objects/lift-entry';

/**
 * Application-layer store: orchestrates use cases against the training-plan aggregate
 * and persists every mutation through the injected repository port.
 */
@Injectable({ providedIn: 'root' })
export class TrainingPlanStore {
  private readonly repository: TrainingPlanRepository = inject(TRAINING_PLAN_REPOSITORY);

  private readonly state = signal<TrainingPlanState>(
    this.repository.load() ?? createDefaultTrainingPlanState()
  );

  readonly canPersist = this.repository.isPersistenceAvailable();

  readonly theme = computed(() => this.state().theme);
  readonly startDate = computed(() => this.state().startDate);
  readonly done = computed(() => this.state().done);
  readonly weights = computed(() => this.state().weights);
  readonly measures = computed(() => this.state().measures);
  readonly lifts = computed(() => this.state().lifts);

  readonly compliancePercent: Signal<number> = computed(() =>
    ComplianceService.compliancePercent(this.state().done, this.state().startDate)
  );
  readonly strengthSessionsDone: Signal<number> = computed(() =>
    ComplianceService.countStrengthSessionsDone(this.state().done)
  );
  readonly currentStreak: Signal<number> = computed(() =>
    ComplianceService.currentStreak(this.state().done)
  );
  readonly currentWeightKg: Signal<number | null> = computed(() => {
    const sorted = [...this.state().weights].sort((a, b) => a.date.localeCompare(b.date));
    return sorted.length ? sorted[sorted.length - 1].kg : null;
  });

  toggleTheme(): void {
    this.mutate((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }));
  }

  toggleDayItem(iso: string, itemId: string, checked: boolean): void {
    this.mutate((s) => {
      const dayEntries = { ...(s.done[iso] ?? {}) };
      if (checked) {
        dayEntries[itemId] = true;
      } else {
        delete dayEntries[itemId];
      }
      return { ...s, done: { ...s.done, [iso]: dayEntries } };
    });
  }

  addWeight(entry: WeightEntry): void {
    this.mutate((s) => ({
      ...s,
      weights: [...s.weights.filter((w) => w.date !== entry.date), entry]
    }));
  }

  removeWeight(entry: WeightEntry): void {
    this.mutate((s) => ({ ...s, weights: s.weights.filter((w) => w !== entry) }));
  }

  addMeasurement(entry: MeasurementEntry): void {
    this.mutate((s) => ({
      ...s,
      measures: [...s.measures.filter((m) => m.date !== entry.date), entry]
    }));
  }

  removeMeasurement(entry: MeasurementEntry): void {
    this.mutate((s) => ({ ...s, measures: s.measures.filter((m) => m !== entry) }));
  }

  addLift(entry: LiftEntry): void {
    this.mutate((s) => ({ ...s, lifts: [...s.lifts, entry] }));
  }

  removeLift(entry: LiftEntry): void {
    this.mutate((s) => ({ ...s, lifts: s.lifts.filter((l) => l !== entry) }));
  }

  exportJson(): string {
    return JSON.stringify(this.state(), null, 2);
  }

  importJson(raw: string): boolean {
    try {
      const parsed = JSON.parse(raw) as Partial<TrainingPlanState>;
      this.mutate(() => ({ ...createDefaultTrainingPlanState(), ...parsed }));
      return true;
    } catch {
      return false;
    }
  }

  resetAll(): void {
    this.mutate(() => createDefaultTrainingPlanState());
  }

  private mutate(updater: (state: TrainingPlanState) => TrainingPlanState): void {
    const next = updater(this.state());
    this.state.set(next);
    this.repository.save(next);
  }
}
