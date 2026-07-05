import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  input,
  viewChild
} from '@angular/core';
import { Chart } from 'chart.js';
import { ChartService } from '../../../infrastructure/charts/chart.service';
import { ThemeService } from '../../../infrastructure/theme/theme.service';

export interface ChartSeries {
  readonly label: string;
  readonly data: readonly (number | null)[];
  readonly colorVar: '--accent' | '--good' | '--bad';
}

@Component({
  selector: 'fit-line-chart',
  standalone: true,
  template: '<canvas #canvas></canvas>',
  styles: [':host { display: block; height: 100%; width: 100%; }']
})
export class LineChart implements AfterViewInit, OnDestroy {
  private readonly chartService = inject(ChartService);
  private readonly themeService = inject(ThemeService);

  readonly labels = input<readonly string[]>([]);
  readonly series = input<readonly ChartSeries[]>([]);
  readonly theme = input<'dark' | 'light'>('dark');

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private chart: Chart<'line'> | undefined;
  private viewReady = false;

  constructor() {
    effect(() => {
      this.labels();
      this.series();
      this.theme();
      if (this.viewReady) this.redraw();
    });
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.redraw();
  }

  ngOnDestroy(): void {
    this.chartService.destroy(this.chart);
  }

  private redraw(): void {
    const gridColor = this.themeService.readCssVar('--line');
    const inkColor = this.themeService.readCssVar('--muted');

    this.chartService.destroy(this.chart);
    this.chart = this.chartService.createLineChart(this.canvasRef().nativeElement, {
      type: 'line',
      data: {
        labels: [...this.labels()],
        datasets: this.series().map((s) => {
          const color = this.themeService.readCssVar(s.colorVar);
          return {
            label: s.label,
            data: [...s.data],
            borderColor: color,
            backgroundColor: color,
            tension: 0.3,
            pointRadius: 3,
            spanGaps: true
          };
        })
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: inkColor, font: { family: 'Barlow' } } } },
        scales: {
          x: { ticks: { color: inkColor }, grid: { color: gridColor } },
          y: { ticks: { color: inkColor }, grid: { color: gridColor } }
        }
      }
    });
  }
}
