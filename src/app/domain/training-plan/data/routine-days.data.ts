import { RoutineDay } from '../entities/routine.entity';

export const ROUTINE_DAYS: readonly RoutineDay[] = [
  {
    id: 'A',
    title: 'Día A · Lunes — Empuje + pierna',
    duration: '≈ 55 min',
    exercises: [
      {
        name: 'Calentamiento: extensión torácica en foam roller + gato-camello + band pull-apart',
        why: 'Prepara la zona operada y activa la espalda alta antes de empujar.',
        setsReps: '8 min',
        rest: '—'
      },
      {
        name: 'Press banca con mancuernas',
        why: 'Base del pecho; las mancuernas permiten un recorrido más natural para el hombro.',
        setsReps: '3 × 8–12',
        rest: '120 s'
      },
      {
        name: 'Press inclinado con mancuernas (30°)',
        why: 'Pecho superior: es lo que más "llena" la camiseta.',
        setsReps: '3 × 8–12',
        rest: '90 s'
      },
      {
        name: 'Prensa de piernas (o sentadilla goblet)',
        why: 'Pierna sin carga axial sobre la columna.',
        setsReps: '3 × 10–12',
        rest: '120 s'
      },
      {
        name: 'Elevaciones laterales',
        why: 'Hombro ancho = cintura visualmente más estrecha.',
        setsReps: '3 × 12–15',
        rest: '60 s'
      },
      {
        name: 'Extensión de tríceps en polea (o francés con barra W)',
        why: 'El tríceps es 2/3 del volumen del brazo.',
        setsReps: '3 × 10–15',
        rest: '60 s'
      },
      {
        name: 'Face pull',
        why: 'Antídoto directo de la cifosis: deltoides posterior y rotadores.',
        setsReps: '3 × 15–20',
        rest: '60 s'
      },
      {
        name: 'Core: dead bug + plancha frontal',
        why: 'Core "anti-movimiento": protege la columna sin flexionarla.',
        setsReps: '3 × 8/lado · 3 × 30–45 s',
        rest: '45 s'
      }
    ]
  },
  {
    id: 'B',
    title: 'Día B · Miércoles — Tirón + cadena posterior',
    duration: '≈ 55 min',
    exercises: [
      {
        name: 'Calentamiento: movilidad torácica + wall slides + chin tucks',
        why: 'Trabaja directamente contra la postura de oficina.',
        setsReps: '8 min',
        rest: '—'
      },
      {
        name: 'Jalón al pecho (o dominadas asistidas)',
        why: 'Dorsal ancho = espalda en V; progresarás hacia dominadas completas.',
        setsReps: '3 × 6–10',
        rest: '120 s'
      },
      {
        name: 'Remo con pecho apoyado en banco inclinado',
        why: 'Toda la espalda media SIN carga sobre la lumbar: clave con tu operación.',
        setsReps: '3 × 10–12',
        rest: '90 s'
      },
      {
        name: 'Hip thrust (o puente de glúteo con carga)',
        why: 'Glúteo fuerte descarga la lumbar y mejora la postura de pie.',
        setsReps: '3 × 10–12',
        rest: '90 s'
      },
      {
        name: 'Curl con barra W',
        why: 'La barra W protege muñecas y permite más carga en bíceps.',
        setsReps: '3 × 8–12',
        rest: '60 s'
      },
      {
        name: 'Curl martillo',
        why: 'Braquial y antebrazo: da grosor visible al brazo.',
        setsReps: '2 × 10–12',
        rest: '60 s'
      },
      {
        name: 'Band pull-apart',
        why: 'Alto volumen de retracción escapular contra la cifosis.',
        setsReps: '3 × 15–20',
        rest: '45 s'
      },
      {
        name: 'Core: press Pallof + bird-dog',
        why: 'Anti-rotación y estabilidad lumbar, aptos post-cirugía.',
        setsReps: '3 × 10/lado · 3 × 8/lado',
        rest: '45 s'
      }
    ]
  },
  {
    id: 'C',
    title: 'Día C · Viernes — Cuerpo completo',
    duration: '≈ 55 min',
    exercises: [
      {
        name: 'Calentamiento general + movilidad de cadera y tobillo',
        why: 'La cadera rígida obliga a la lumbar a compensar.',
        setsReps: '8 min',
        rest: '—'
      },
      {
        name: 'Press banca plano (barra o mancuernas)',
        why: 'Segundo estímulo semanal de pecho, algo más pesado.',
        setsReps: '3 × 6–10',
        rest: '120 s'
      },
      {
        name: 'Remo sentado en polea (agarre neutro)',
        why: 'Espalda media con torso apoyado y controlado.',
        setsReps: '3 × 10–12',
        rest: '90 s'
      },
      {
        name: 'Sentadilla búlgara o zancadas con mancuernas',
        why: 'Pierna unilateral: mucha carga muscular con poca carga en columna.',
        setsReps: '3 × 8–10/lado',
        rest: '90 s'
      },
      {
        name: 'Press de hombro sentado CON respaldo',
        why: 'El respaldo protege la lumbar; hombros para la proporción.',
        setsReps: '3 × 8–12',
        rest: '90 s'
      },
      {
        name: 'Superserie: curl mancuernas + patada de tríceps',
        why: 'Volumen extra de brazo (tu prioridad nº 1) sin alargar la sesión.',
        setsReps: '2–3 × 10–12',
        rest: '60 s'
      },
      {
        name: 'Y-T-W en banco inclinado',
        why: 'Trapecio medio/inferior: los músculos que "sujetan" la corrección de la cifosis.',
        setsReps: '2 × 8–10',
        rest: '45 s'
      },
      {
        name: 'Paseo del granjero (farmer carry)',
        why: 'Core y postura bajo carga: caminar erguido con peso.',
        setsReps: '3 × 30–40 m',
        rest: '60 s'
      }
    ]
  }
];
