import { Component, OnDestroy, computed, signal } from '@angular/core';

const DIAL_CIRCUMFERENCE = 464.9; // 2 * PI * r(74)

@Component({
  selector: 'fit-rest-timer',
  standalone: true,
  templateUrl: './rest-timer.html',
  styleUrl: './rest-timer.scss'
})
export class RestTimer implements OnDestroy {
  private readonly total = signal(90);
  private readonly left = signal(90);
  private intervalId: ReturnType<typeof setInterval> | null = null;

  readonly display = computed(() => {
    const m = Math.floor(this.left() / 60);
    const s = this.left() % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  });

  readonly dashOffset = computed(
    () => DIAL_CIRCUMFERENCE * (1 - this.left() / this.total())
  );

  setDuration(seconds: number): void {
    this.clearInterval();
    this.total.set(seconds);
    this.left.set(seconds);
  }

  start(): void {
    if (this.intervalId) return;
    this.intervalId = setInterval(() => {
      const next = this.left() - 1;
      if (next <= 0) {
        this.left.set(0);
        this.clearInterval();
        this.beep();
        return;
      }
      this.left.set(next);
    }, 1000);
  }

  pause(): void {
    this.clearInterval();
  }

  reset(): void {
    this.clearInterval();
    this.left.set(this.total());
  }

  ngOnDestroy(): void {
    this.clearInterval();
  }

  private clearInterval(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private beep(): void {
    try {
      const AudioCtx = window.AudioContext ?? (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      [0, 0.25, 0.5].forEach((t) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 880;
        gain.gain.value = 0.18;
        osc.start(ctx.currentTime + t);
        osc.stop(ctx.currentTime + t + 0.18);
      });
    } catch {
      // Web Audio unavailable: silently skip the beep
    }
  }
}
