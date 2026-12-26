import { type ApiTableRow } from '@shared/docs-ui/api-table';
import { CHART_LEGEND_API_ROWS, chartSharedApiRows } from '@shared/docs-ui/chart-sections';

export const DONUT_CHART_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'slices',
    type: 'readonly KuiChartSlice[]',
    defaultValue: '-',
    description:
      'Required. { id?, label, value, color? }. Negative and non-finite values are dropped; a visible total of zero draws no arc.',
  },
  {
    name: 'patterns',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Fills each slice with one of eight hatch patterns (colour independence).',
  },
  ...chartSharedApiRows('Donut chart'),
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
      'Emits the clicked or tapped slice, or the focused one on Enter or Space. A click on the empty plot emits nothing. While something listens, each slice is a button for assistive technology instead of a graphic.',
  },
  {
    name: 'KuiChartPointClick',
    type: 'interface',
    defaultValue: '-',
    description:
      'The KuiChartPoint that the tooltip formatter gets, plus seriesId (the id of the slice, or its label when it has none) and index, the position of the slice in slices in the data given to the chart.',
  },
  ...CHART_LEGEND_API_ROWS,
];
