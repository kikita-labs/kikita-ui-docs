import { Component, signal } from '@angular/core';

import {
  KuiBarChart,
  type KuiChartCartesianSeries,
  type KuiChartPointClick,
} from '@kikita-labs/ui';

@Component({
  selector: 'app-bar-point-click-chart-example',
  imports: [KuiBarChart],
  templateUrl: './bar-point-click-chart-example.html',
  styleUrl: './bar-point-click-chart-example.scss',
})
export class BarPointClickChartExample {
  protected readonly series: readonly KuiChartCartesianSeries[] = [
    { id: 'mrr', name: 'MRR', data: [1200, 4200, 9800, 15600] },
  ];
  protected readonly categories = ['Free', 'Pro', 'Business', 'Enterprise'];
  protected readonly chosen = signal<KuiChartPointClick | null>(null);
}
