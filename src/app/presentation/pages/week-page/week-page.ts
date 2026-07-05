import { Component, computed, inject, signal } from '@angular/core';
import { TrainingPlanStore } from '../../../application/training-plan/training-plan.store';
import { StatCard } from '../../components/stat-card/stat-card';
import { WeekGrid, ToggleEvent } from '../../components/week-grid/week-grid';
import { RestTimer } from '../../components/rest-timer/rest-timer';
import { addDays, mondayOf, niceDate, toIso } from '../../../domain/training-plan/date.util';

@Component({
  selector: 'fit-week-page',
  standalone: true,
  imports: [StatCard, WeekGrid, RestTimer],
  templateUrl: './week-page.html',
  styleUrl: './week-page.scss'
})
export class WeekPage {
  private readonly store = inject(TrainingPlanStore);

  readonly compliancePercent = this.store.compliancePercent;
  readonly strengthSessionsDone = this.store.strengthSessionsDone;
  readonly currentStreak = this.store.currentStreak;
  readonly currentWeightKg = this.store.currentWeightKg;
  readonly done = this.store.done;

  private readonly viewMondaySignal = signal(mondayOf(new Date()));
  readonly viewMonday = this.viewMondaySignal.asReadonly();

  readonly weekRangeLabel = computed(() => {
    const monday = this.viewMondaySignal();
    const end = addDays(monday, 6);
    return `${niceDate(toIso(monday))} — ${niceDate(toIso(end))} · ${end.getFullYear()}`;
  });

  prevWeek(): void {
    this.viewMondaySignal.update((m) => addDays(m, -7));
  }

  nextWeek(): void {
    this.viewMondaySignal.update((m) => addDays(m, 7));
  }

  goToday(): void {
    this.viewMondaySignal.set(mondayOf(new Date()));
  }

  onToggle(event: ToggleEvent): void {
    this.store.toggleDayItem(event.iso, event.itemId, event.checked);
  }
}
