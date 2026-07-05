import { Component, computed, input } from '@angular/core';

const CIRCUMFERENCE = 138.2; // 2 * PI * r(22), matches the SVG radius below

@Component({
  selector: 'fit-compliance-ring',
  standalone: true,
  templateUrl: './compliance-ring.html',
  styleUrl: './compliance-ring.scss'
})
export class ComplianceRing {
  readonly percent = input.required<number>();

  readonly dashOffset = computed(() => CIRCUMFERENCE - (CIRCUMFERENCE * this.percent()) / 100);
}
