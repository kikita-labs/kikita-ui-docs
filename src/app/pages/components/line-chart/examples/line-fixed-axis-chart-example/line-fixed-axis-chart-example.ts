import { Component } from '@angular/core';

import {
  type KuiChartAxesOptions,
  type KuiChartCartesianSeries,
  type KuiChartValueFormat,
  KuiLineChart,
} from '@kikita-labs/ui';

@Component({
  selector: 'app-line-fixed-axis-chart-example',
  imports: [KuiLineChart],
  templateUrl: './line-fixed-axis-chart-example.html',
  styleUrl: './line-fixed-axis-chart-example.scss',
})
export class LineFixedAxisChartExample {
  protected readonly series: readonly KuiChartCartesianSeries[] = [
    { id: 'uptime', name: 'Uptime', data: [99.2, 99.6, 98.7, 99.4, 99.9, 99.8] },
  ];
  protected readonly categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  protected readonly axes: KuiChartAxesOptions = { yMin: 98, yMax: 100, yStep: 0.5 };

  protected readonly percent: KuiChartValueFormat = (value) => `${value}%`;
}
