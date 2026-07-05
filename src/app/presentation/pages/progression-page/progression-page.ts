import { Component } from '@angular/core';
import { PROGRESSION_RULES, MONTHLY_PLAN } from '../../../domain/training-plan/data/progression.data';

@Component({
  selector: 'fit-progression-page',
  standalone: true,
  templateUrl: './progression-page.html'
})
export class ProgressionPage {
  readonly progressionRules = PROGRESSION_RULES;
  readonly monthlyPlan = MONTHLY_PLAN;
}
