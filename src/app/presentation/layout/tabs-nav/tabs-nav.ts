import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface TabLink {
  readonly path: string;
  readonly label: string;
}

const TABS: readonly TabLink[] = [
  { path: '/semana', label: 'Semana' },
  { path: '/rutina', label: 'Rutina' },
  { path: '/progresion', label: 'Progresión' },
  { path: '/registro', label: 'Registro' },
  { path: '/datos', label: 'Datos' }
];

@Component({
  selector: 'fit-tabs-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './tabs-nav.html',
  styleUrl: './tabs-nav.scss'
})
export class TabsNav {
  readonly tabs = TABS;
}
