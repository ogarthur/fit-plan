import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { TrainingPlanStore } from '../../../application/training-plan/training-plan.store';
import { LineChart, ChartSeries } from '../../components/line-chart/line-chart';
import { LIFT_EXERCISES } from '../../../domain/training-plan/data/lift-exercises.data';
import { niceDate, toIso } from '../../../domain/training-plan/date.util';
import { WeightEntry } from '../../../domain/training-plan/value-objects/weight-entry';
import { MeasurementEntry } from '../../../domain/training-plan/value-objects/measurement-entry';
import { LiftEntry } from '../../../domain/training-plan/value-objects/lift-entry';

@Component({
  selector: 'fit-tracking-page',
  standalone: true,
  imports: [LineChart],
  templateUrl: './tracking-page.html',
  styleUrl: './tracking-page.scss'
})
export class TrackingPage {
  private readonly store = inject(TrainingPlanStore);

  readonly today = toIso(new Date());
  readonly liftExercises = LIFT_EXERCISES;
  readonly theme = this.store.theme;

  private readonly wDate = viewChild.required<ElementRef<HTMLInputElement>>('wDate');
  private readonly wKg = viewChild.required<ElementRef<HTMLInputElement>>('wKg');
  private readonly mDate = viewChild.required<ElementRef<HTMLInputElement>>('mDate');
  private readonly mWaist = viewChild.required<ElementRef<HTMLInputElement>>('mWaist');
  private readonly mChest = viewChild.required<ElementRef<HTMLInputElement>>('mChest');
  private readonly mArm = viewChild.required<ElementRef<HTMLInputElement>>('mArm');
  private readonly lDate = viewChild.required<ElementRef<HTMLInputElement>>('lDate');
  private readonly lEx = viewChild.required<ElementRef<HTMLSelectElement>>('lEx');
  private readonly lKg = viewChild.required<ElementRef<HTMLInputElement>>('lKg');
  private readonly lReps = viewChild.required<ElementRef<HTMLInputElement>>('lReps');

  readonly liftFilter = signal(this.liftExercises[0]);

  private readonly sortedWeights = computed(() =>
    [...this.store.weights()].sort((a, b) => a.date.localeCompare(b.date))
  );
  readonly weightLabels = computed(() => this.sortedWeights().map((w) => niceDate(w.date)));
  readonly weightSeries = computed<readonly ChartSeries[]>(() => [
    { label: 'Peso (kg)', data: this.sortedWeights().map((w) => w.kg), colorVar: '--accent' }
  ]);
  readonly weightListDesc = computed(() =>
    [...this.store.weights()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30)
  );

  private readonly sortedMeasures = computed(() =>
    [...this.store.measures()].sort((a, b) => a.date.localeCompare(b.date))
  );
  readonly measureLabels = computed(() => this.sortedMeasures().map((m) => niceDate(m.date)));
  readonly measureSeries = computed<readonly ChartSeries[]>(() => [
    { label: 'Cintura (cm)', data: this.sortedMeasures().map((m) => m.waistCm), colorVar: '--bad' },
    { label: 'Pecho (cm)', data: this.sortedMeasures().map((m) => m.chestCm), colorVar: '--good' },
    { label: 'Brazo (cm)', data: this.sortedMeasures().map((m) => m.armCm), colorVar: '--accent' }
  ]);
  readonly measureListDesc = computed(() =>
    [...this.store.measures()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30)
  );

  private readonly filteredLifts = computed(() =>
    this.store
      .lifts()
      .filter((l) => l.exercise === this.liftFilter())
      .sort((a, b) => a.date.localeCompare(b.date))
  );
  readonly liftLabels = computed(() => this.filteredLifts().map((l) => niceDate(l.date)));
  readonly liftSeries = computed<readonly ChartSeries[]>(() => [
    { label: 'Peso (kg)', data: this.filteredLifts().map((l) => l.kg), colorVar: '--accent' },
    { label: 'Reps', data: this.filteredLifts().map((l) => l.reps), colorVar: '--good' }
  ]);
  readonly liftListDesc = computed(() =>
    [...this.store.lifts()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30)
  );

  setLiftFilter(exercise: string): void {
    this.liftFilter.set(exercise);
  }

  addWeight(): void {
    const date = this.wDate().nativeElement.value;
    const kg = parseFloat(this.wKg().nativeElement.value);
    if (!date || Number.isNaN(kg)) return;
    this.store.addWeight({ date, kg });
    this.wKg().nativeElement.value = '';
  }

  removeWeight(entry: WeightEntry): void {
    this.store.removeWeight(entry);
  }

  addMeasurement(): void {
    const date = this.mDate().nativeElement.value;
    const waist = parseFloat(this.mWaist().nativeElement.value);
    const chest = parseFloat(this.mChest().nativeElement.value);
    const arm = parseFloat(this.mArm().nativeElement.value);
    if (!date || (Number.isNaN(waist) && Number.isNaN(chest) && Number.isNaN(arm))) return;
    this.store.addMeasurement({
      date,
      waistCm: Number.isNaN(waist) ? null : waist,
      chestCm: Number.isNaN(chest) ? null : chest,
      armCm: Number.isNaN(arm) ? null : arm
    });
    this.mWaist().nativeElement.value = '';
    this.mChest().nativeElement.value = '';
    this.mArm().nativeElement.value = '';
  }

  removeMeasurement(entry: MeasurementEntry): void {
    this.store.removeMeasurement(entry);
  }

  addLift(): void {
    const date = this.lDate().nativeElement.value;
    const exercise = this.lEx().nativeElement.value;
    const kg = parseFloat(this.lKg().nativeElement.value);
    const reps = parseInt(this.lReps().nativeElement.value, 10);
    if (!date || Number.isNaN(kg) || Number.isNaN(reps)) return;
    this.store.addLift({ date, exercise, kg, reps });
    this.lKg().nativeElement.value = '';
    this.lReps().nativeElement.value = '';
  }

  removeLift(entry: LiftEntry): void {
    this.store.removeLift(entry);
  }
}
