import { Component, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './presentation/layout/header/header';
import { TabsNav } from './presentation/layout/tabs-nav/tabs-nav';
import { TrainingPlanStore } from './application/training-plan/training-plan.store';
import { ThemeService } from './infrastructure/theme/theme.service';

@Component({
  selector: 'fit-root',
  imports: [RouterOutlet, Header, TabsNav],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly store = inject(TrainingPlanStore);
  private readonly themeService = inject(ThemeService);

  constructor() {
    effect(() => this.themeService.apply(this.store.theme()));
  }
}
