import { Component, computed, input, output } from '@angular/core';
import { WEEK_PLAN_TEMPLATE } from '../../../domain/training-plan/data/week-plan-template.data';
import { DoneLog } from '../../../domain/training-plan/entities/week-plan.entity';
import { DAY_LETTERS, DAY_NAMES, addDays, niceDate, toIso } from '../../../domain/training-plan/date.util';

export interface DayItemView {
  readonly id: string;
  readonly label: string;
  readonly rest: boolean;
  readonly checked: boolean;
}

export interface DayColumnView {
  readonly iso: string;
  readonly letter: string;
  readonly name: string;
  readonly dateLabel: string;
  readonly isToday: boolean;
  readonly items: readonly DayItemView[];
}

export interface ToggleEvent {
  readonly iso: string;
  readonly itemId: string;
  readonly checked: boolean;
}

@Component({
  selector: 'fit-week-grid',
  standalone: true,
  templateUrl: './week-grid.html',
  styleUrl: './week-grid.scss'
})
export class WeekGrid {
  readonly viewMonday = input.required<Date>();
  readonly done = input.required<DoneLog>();

  readonly toggleItem = output<ToggleEvent>();

  private readonly todayIso = toIso(new Date());

  readonly days = computed<readonly DayColumnView[]>(() => {
    const monday = this.viewMonday();
    const done = this.done();
    return WEEK_PLAN_TEMPLATE.map((planItems, i) => {
      const date = addDays(monday, i);
      const iso = toIso(date);
      return {
        iso,
        letter: DAY_LETTERS[i],
        name: DAY_NAMES[i],
        dateLabel: niceDate(iso),
        isToday: iso === this.todayIso,
        items: planItems.map((item) => ({
          id: item.id,
          label: item.label,
          rest: !!item.rest,
          checked: !!done[iso]?.[item.id]
        }))
      };
    });
  });

  readonly strengthDoneCount = computed(() => {
    const monday = this.viewMonday();
    const done = this.done();
    let count = 0;
    WEEK_PLAN_TEMPLATE.forEach((planItems, i) => {
      const iso = toIso(addDays(monday, i));
      planItems.forEach((item) => {
        if (item.strength && done[iso]?.[item.id]) count++;
      });
    });
    return count;
  });

  readonly weekPercent = computed(() => Math.min(100, Math.round((this.strengthDoneCount() / 3) * 100)));

  onToggle(iso: string, itemId: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.toggleItem.emit({ iso, itemId, checked });
  }
}
