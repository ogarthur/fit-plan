import { Component } from '@angular/core';
import { ROUTINE_DAYS } from '../../../domain/training-plan/data/routine-days.data';
import { HOME_ROUTINE } from '../../../domain/training-plan/data/home-routine.data';
import { POSTURAL_ROUTINE } from '../../../domain/training-plan/data/postural-routine.data';

@Component({
  selector: 'fit-routine-page',
  standalone: true,
  templateUrl: './routine-page.html'
})
export class RoutinePage {
  readonly routineDays = ROUTINE_DAYS;
  readonly homeRoutine = HOME_ROUTINE;
  readonly posturalRoutine = POSTURAL_ROUTINE;
}
