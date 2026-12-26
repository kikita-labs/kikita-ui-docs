import { type ApiTableRow } from '@shared/docs-ui/api-table';
import {
  CHART_LEGEND_API_ROWS,
  CHART_SCATTER_AXES_API_ROW,
  chartSharedApiRows,
} from '@shared/docs-ui/chart-sections';

export const SCATTER_CHART_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'series',
    type: 'readonly KuiChartScatterSeries[]',
    defaultValue: '-',
    description:
      'Required. { id?, name, color?, points: { x, y, r? }[] }. A point with a non-finite x, y or r is dropped. Without a point the empty composition renders.',
  },
  {
    name: 'bubble',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Reads r from each point as the radius in CSS pixels. It is not clamped; the consumer owns a radius that fits the plot.',
  },
  CHART_SCATTER_AXES_API_ROW,
  ...chartSharedApiRows('Scatter chart'),
  {
    name: 'tableToggle',
    type: 'boolean | undefined',
    defaultValue: 'undefined',
    description:
      'Shows the button that switches to the data table. Falls back to the chart defaults key, then true. The table is the text alternative of the graphic, so hide the button only when the page offers the same data as text elsewhere.',
  },
  {
    name: '(pointClick)',
    type: 'KuiChartPointClick',
    defaultValue: '-',
    description:
      'Emits the clicked or tapped point, or the focused one on Enter or Space. A click on the empty plot emits nothing. While something listens, each point is a button for assistive technology instead of a graphic.',
  },
  {
    name: 'KuiChartPointClick',
    type: 'interface',
    defaultValue: '-',
    description:
      'The KuiChartPoint that the tooltip formatter gets, plus seriesId (the id of the series, or its name when it has none) and index, the position of the point in points in the data given to the chart.',
  },
  ...CHART_LEGEND_API_ROWS,
];
