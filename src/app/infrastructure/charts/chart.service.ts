import { Injectable } from '@angular/core';
import {
  Chart,
  ChartConfiguration,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Legend,
  Tooltip,
  Filler
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Legend,
  Tooltip,
  Filler
);

/** Thin adapter around Chart.js so presentation components never import the library directly. */
@Injectable({ providedIn: 'root' })
export class ChartService {
  createLineChart(canvas: HTMLCanvasElement, config: ChartConfiguration<'line'>): Chart<'line'> {
    return new Chart(canvas, config);
  }

  destroy(chart: Chart | undefined | null): void {
    chart?.destroy();
  }
}
