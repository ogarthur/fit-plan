import { Component, input } from '@angular/core';

@Component({
  selector: 'fit-stat-card',
  standalone: true,
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss'
})
export class StatCard {
  readonly value = input.required<string | number>();
  readonly label = input.required<string>();
  readonly variant = input<'neutral' | 'acc' | 'good'>('neutral');
}
