export const DAY_LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const;
export const DAY_NAMES = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo'
] as const;

export function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function mondayOf(date: Date): Date {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  const shift = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - shift);
  return d;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function niceDate(iso: string): string {
  const [, month, day] = iso.split('-');
  return `${day}/${month}`;
}
