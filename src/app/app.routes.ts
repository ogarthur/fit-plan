import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'semana', pathMatch: 'full' },
  {
    path: 'semana',
    loadComponent: () => import('./presentation/pages/week-page/week-page').then((m) => m.WeekPage)
  },
  {
    path: 'rutina',
    loadComponent: () =>
      import('./presentation/pages/routine-page/routine-page').then((m) => m.RoutinePage)
  },
  {
    path: 'progresion',
    loadComponent: () =>
      import('./presentation/pages/progression-page/progression-page').then(
        (m) => m.ProgressionPage
      )
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./presentation/pages/tracking-page/tracking-page').then((m) => m.TrackingPage)
  },
  {
    path: 'datos',
    loadComponent: () => import('./presentation/pages/data-page/data-page').then((m) => m.DataPage)
  },
  { path: '**', redirectTo: 'semana' }
];
