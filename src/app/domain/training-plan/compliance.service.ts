import { DoneLog } from './entities/week-plan.entity';
import { addDays, toIso } from './date.util';

/** Pure domain logic for plan compliance, independent of any framework or storage. */
export class ComplianceService {
  static countStrengthSessionsDone(done: DoneLog): number {
    let count = 0;
    for (const iso in done) {
      const day = done[iso];
      if (day['A']) count++;
      if (day['B']) count++;
      if (day['C']) count++;
      if (day['casa']) count++; // a home session also counts as a strength session
    }
    return count;
  }

  /** Percentage of expected strength sessions completed since startDate, capped at 100. */
  static compliancePercent(done: DoneLog, startDate: string, now = new Date()): number {
    const start = new Date(`${startDate}T12:00:00`);
    const weeks = Math.max(1, Math.ceil((now.getTime() - start.getTime()) / (7 * 86_400_000)));
    const expected = weeks * 3;
    const doneCount = this.countStrengthSessionsDone(done);
    return Math.min(100, Math.round((doneCount / expected) * 100));
  }

  /** Consecutive active days streak, counting backwards from today (or yesterday if today is empty). */
  static currentStreak(done: DoneLog, now = new Date()): number {
    const hasAny = (iso: string) => !!done[iso] && Object.keys(done[iso]).length > 0;
    let cursor = now;
    if (!hasAny(toIso(cursor))) cursor = addDays(cursor, -1);
    let streak = 0;
    while (hasAny(toIso(cursor))) {
      streak++;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }
}
