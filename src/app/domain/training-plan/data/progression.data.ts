export interface ProgressionRule {
  readonly situation: string;
  readonly action: string;
}

export const PROGRESSION_RULES: readonly ProgressionRule[] = [
  {
    situation: 'Completas el tope del rango en TODAS las series con buena técnica',
    action: 'Sube el peso un 2,5–5 % (o el escalón mínimo) y vuelve al mínimo del rango'
  },
  {
    situation: 'No llegas al mínimo del rango',
    action: 'Baja el peso un 5–10 % y reconstruye'
  },
  {
    situation: 'Estancado 2–3 semanas en un ejercicio',
    action: 'Cambia a una variante (p. ej. press plano → inclinado), revisa sueño y comida'
  },
  {
    situation: 'Cada 6–8 semanas o si acumulas fatiga/molestias',
    action: 'Semana de descarga: mismo plan al 60 % del peso'
  },
  {
    situation: 'Dolor en la zona operada o irradiado',
    action: 'Detén el ejercicio, sustitúyelo y consulta a tu fisio'
  }
];

export interface MonthlyPhase {
  readonly phase: string;
  readonly badge: string;
  readonly badgeVariant: 'acc' | 'good' | 'neutral';
  readonly focus: string;
  readonly expected: string;
}

export const MONTHLY_PLAN: readonly MonthlyPhase[] = [
  {
    phase: 'Mes 1–2',
    badge: 'Adaptación',
    badgeVariant: 'neutral',
    focus:
      'Aprender técnica, RIR 3, crear el hábito de las 3 sesiones + postura diaria. Calorías de mantenimiento.',
    expected:
      'Peso ≈ 70–70,5 kg. Fuerza sube rápido (adaptación neural). Menos molestias tras la jornada de oficina.'
  },
  {
    phase: 'Mes 3–4',
    badge: 'Construcción I',
    badgeVariant: 'acc',
    focus:
      'Doble progresión estricta. Superávit ligero (+200 kcal). Añadir lastre o banda menos asistida en dominadas.',
    expected: 'Peso ≈ 71–71,5 kg. Brazo +0,5–1 cm. Hombros y pecho empiezan a notarse con camiseta.'
  },
  {
    phase: 'Mes 5–6',
    badge: 'Construcción II',
    badgeVariant: 'acc',
    focus: '+1 serie en pecho, espalda y brazos (de 3 a 4). Descarga en la semana 24.',
    expected:
      'Peso ≈ 72,5–73 kg. Cambio claro en fotos. Postura visiblemente mejor. Brazo +1,5–2 cm acumulado.'
  },
  {
    phase: 'Mes 7–9',
    badge: 'Construcción III',
    badgeVariant: 'acc',
    focus: 'Rotar variantes (mancuerna↔barra, polea↔banda). Primeras dominadas estrictas como objetivo.',
    expected:
      'Peso ≈ 73,5–74,5 kg. Físico "entrenado" evidente vestido. Cintura estable (~ igual que al inicio).'
  },
  {
    phase: 'Mes 10–12',
    badge: 'Consolidar o definir',
    badgeVariant: 'good',
    focus:
      'Opción A: seguir construyendo. Opción B: mini-definición de 6–8 semanas (−300 kcal) para afinar el abdomen.',
    expected:
      'Peso ≈ 74–76 kg (o 71–72 si defines). Brazo +2,5–3,5 cm total. Vientre más plano; abdominales marcados dependerán del % graso final.'
  }
];
