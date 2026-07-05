export interface ExerciseInstruction {
  readonly name: string;
  readonly why?: string;
  readonly setsReps: string;
  readonly rest: string;
}

export interface RoutineDay {
  readonly id: string;
  readonly title: string;
  readonly duration: string;
  readonly exercises: readonly ExerciseInstruction[];
}

export interface HomeSubstitution {
  readonly gym: string;
  readonly home: string;
}

export interface PosturalExercise {
  readonly name: string;
  readonly dose: string;
  readonly purpose: string;
}
