import { WeekPlanTemplate } from '../entities/week-plan.entity';

/** Fixed weekly template: 3 strength sessions (Mon/Wed/Fri), daily posture work, light weekend activity. */
export const WEEK_PLAN_TEMPLATE: WeekPlanTemplate = [
  [
    { id: 'A', label: 'Fuerza · Día A', strength: true },
    { id: 'postural', label: "Postura 10'" }
  ],
  [
    { id: 'postural', label: "Postura 10'" },
    { id: 'walk', label: "Caminar 30'" }
  ],
  [
    { id: 'B', label: 'Fuerza · Día B', strength: true },
    { id: 'postural', label: "Postura 10'" }
  ],
  [
    { id: 'postural', label: "Postura 10'" },
    { id: 'walk', label: "Caminar 30'" }
  ],
  [
    { id: 'C', label: 'Fuerza · Día C', strength: true },
    { id: 'postural', label: "Postura 10'" }
  ],
  [
    { id: 'casa', label: 'Opcional: casa/cardio' },
    { id: 'postural', label: "Postura 10'" }
  ],
  [{ id: 'rest', label: 'Descanso activo', rest: true }]
];
