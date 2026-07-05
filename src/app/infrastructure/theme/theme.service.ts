import { Injectable } from '@angular/core';
import { Theme } from '../../domain/training-plan/entities/training-plan-state.entity';

/** Applies the active theme to the DOM; the theme value itself lives in the domain state. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  apply(theme: Theme): void {
    document.documentElement.dataset['theme'] = theme;
  }

  readCssVar(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
}
