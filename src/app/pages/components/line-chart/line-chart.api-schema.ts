import { type ApiTableRow } from '@shared/docs-ui/api-table';
import {
  CHART_AXES_API_ROW,
  CHART_LEGEND_API_ROWS,
  chartSharedApiRows,
} from '@shared/docs-ui/chart-sections';

export const LINE_CHART_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'series',
    type: 'readonly KuiChartCartesianSeries[]',
    defaultValue: '-',
    description:
      'Required. { id?, name, color?, data }, with data aligned index for index with categories. null, NaN and Infinity are gaps. Without a non-gap value the empty composition renders.',
  },
  {
    name: 'categories',
    type: 'readonly string[]',
    defaultValue: '[]',
    description: 'Category labels aligned with each series data. The shorter side wins.',
  },
  {
    name: 'area',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Fills the area under each line. It is not a separate chart type.',
  },
  {
    name: 'patterns',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'With area, fills each area with one of eight hatch patterns (colour independence).',
  },
  CHART_AXES_API_ROW,
  ...chartSharedApiRows('Line chart'),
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
      'The KuiChartPoint that the tooltip formatter gets, plus seriesId (the id of the series, or its name when it has none) and index, the position of the category in the data given to the chart.',
  },
  ...CHART_LEGEND_API_ROWS,
];
