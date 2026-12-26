import { type ApiTableRow } from '@shared/docs-ui/api-table';
import {
  CHART_AXES_API_ROW,
  CHART_LEGEND_API_ROWS,
  chartSharedApiRows,
} from '@shared/docs-ui/chart-sections';

export const BAR_CHART_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'series',
    type: 'readonly KuiChartCartesianSeries[]',
    defaultValue: '-',
    description:
      'Required. { id?, name, color?, data }, with data aligned index for index with categories. Without a non-gap value the empty composition renders.',
  },
  {
    name: 'categories',
    type: 'readonly string[]',
    defaultValue: '[]',
    description: 'Category labels aligned with each series data. The shorter side wins.',
  },
  {
    name: 'orientation',
    type: `'vertical' | 'horizontal'`,
    defaultValue: `'vertical'`,
    description: 'Flips the on-screen bar direction only; axes.x and axes.y stay semantic.',
  },
  {
    name: 'stacked',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Stacks the series within each category. Only meaningful with more than one series; positive and negative values stack separately. Hiding a series recomputes the domain.',
  },
  {
    name: 'patterns',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Fills each series with one of eight hatch patterns (colour independence).',
  },
  CHART_AXES_API_ROW,
  ...chartSharedApiRows('Bar chart'),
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
      'Emits the clicked or tapped bar, or the focused one on Enter or Space. A click on the empty plot emits nothing. While something listens, each bar is a button for assistive technology instead of a graphic.',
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
