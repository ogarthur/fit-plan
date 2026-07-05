import { PosturalExercise } from '../entities/routine.entity';

export const POSTURAL_ROUTINE: readonly PosturalExercise[] = [
  { name: 'Chin tucks (retracción de barbilla)', dose: '2 × 10', purpose: 'Cabeza adelantada' },
  {
    name: 'Extensión torácica sobre foam roller o toalla enrollada',
    dose: '2 min',
    purpose: 'Movilidad dorsal (cifosis)'
  },
  {
    name: 'Estiramiento de pectoral en marco de puerta',
    dose: '2 × 30 s/lado',
    purpose: 'Abrir el pecho'
  },
  { name: 'Wall slides o band pull-apart', dose: '2 × 12', purpose: 'Activar espalda alta' },
  {
    name: 'Gato-camello suave + respiración diafragmática',
    dose: '1 min',
    purpose: 'Movilidad segura de columna'
  },
  {
    name: 'Pies: "short foot" + toe yoga + rodar pelota bajo la planta',
    dose: '3 min',
    purpose: 'Pies en garra: fuerza intrínseca y soltar flexores'
  }
];
