import { Component, inject } from '@angular/core';
import { TrainingPlanStore } from '../../../application/training-plan/training-plan.store';
import { ThemeService } from '../../../infrastructure/theme/theme.service';
import { ComplianceRing } from '../../components/compliance-ring/compliance-ring';

@Component({
  selector: 'fit-header',
  standalone: true,
  imports: [ComplianceRing],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  private readonly store = inject(TrainingPlanStore);
  private readonly themeService = inject(ThemeService);

  readonly theme = this.store.theme;
  readonly compliancePercent = this.store.compliancePercent;

  toggleTheme(): void {
    this.store.toggleTheme();
    this.themeService.apply(this.store.theme());
  }
}
