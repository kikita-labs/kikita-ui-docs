import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const TABLE_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'data',
    type: 'readonly T[]',
    defaultValue: '[]',
    description: 'Source rows for sorting and selection. Selector: table[kuiTable].',
  },
  {
    name: 'rowKey',
    type: '((row: T) => unknown) | undefined',
    defaultValue: 'undefined',
    description:
      'Returns the identity of a row, for example (row) => row.id. With it a selected row stays selected when data is replaced by fresh copies; without it rows are compared by reference. Selector: table[kuiTable].',
  },
  {
    name: 'isRowSelectable',
    type: '((row: T) => boolean) | undefined',
    defaultValue: 'undefined',
    description:
      'Tells whether a row can be selected; every row can without it. The checkbox of any other row is disabled, and select-all leaves the row as it is. Selector: table[kuiTable].',
  },
  {
    name: '[(selected)]',
    type: 'readonly T[] | undefined',
    defaultValue: 'undefined',
    description:
      'Selected rows. Bind it two-way to control the selection from outside, or bind [selected] to set the initial one. A bound value also shows the selection column. Selector: table[kuiTable].',
  },
  {
    name: 'sort',
    type: 'KuiSortState | undefined',
    defaultValue: 'undefined',
    description:
      'Active sort, { key, direction } or null. [sort] sets the initial sort and later changes, and the table still orders the rows. [(sort)] observes (sortChange), so the parent orders them. Selector: table[kuiTable].',
  },
  {
    name: 'messages',
    type: 'Partial<KuiTableMessages> | undefined',
    defaultValue: 'undefined',
    description:
      'Per-instance text overrides (row checkboxes and sort buttons). They win over scoped and root messages. Selector: table[kuiTable].',
  },
  {
    name: 'size',
    type: `'xs' | 'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Table density and typography scale. Falls back to defaults.table.size, then the global defaults.size, then md. Selector: table[kuiTable].',
  },
  {
    name: 'selectionChange',
    type: 'output<T[]>',
    description:
      'Emits the selected rows after the user changes the selection, together with selectedChange. The selection column appears when this output is observed or selected is bound. Selector: table[kuiTable].',
  },
  {
    name: 'sortChange',
    type: 'output<KuiActiveSortState | null>',
    description:
      'Emits the active sort key/direction, or null when sort is cleared. When observed, kuiTable hands row ordering to the parent instead of sorting locally. Selector: table[kuiTable].',
  },
  {
    name: 'sortState',
    type: 'Signal<KuiSortState>',
    description: 'Current sort state (null when no column is sorted). Selector: table[kuiTable].',
  },
  {
    name: 'sortedData',
    type: 'Signal<T[]>',
    description:
      'Rows in the order to render: sorted by the table, or as given while (sortChange) is observed. Use it in the template instead of data. Selector: table[kuiTable].',
  },
  {
    name: 'isSelected(item)',
    type: '(item: T) => boolean',
    description:
      'Returns whether a given row value is currently selected. Selector: table[kuiTable].',
  },
  {
    name: 'canSelect(item)',
    type: '(item: T) => boolean',
    description:
      'Returns whether isRowSelectable lets the row be selected. Selector: table[kuiTable].',
  },
  {
    name: 'toggle(item) / toggleAll()',
    type: 'methods',
    defaultValue: '-',
    description:
      'Change the selection from code. toggle() does nothing for a row that cannot be selected. toggleAll() selects every row of data that can be selected, or clears them when all are selected; other rows keep their state. Selector: table[kuiTable].',
  },
  {
    name: 'allSelected / someSelected',
    type: 'Signal<boolean>',
    defaultValue: '-',
    description:
      'Whether every row of data that can be selected, or some but not all of them, are selected. Selector: table[kuiTable].',
  },
  {
    name: '#table="kuiTable"',
    type: 'exportAs',
    description: 'Template reference for reading sortedData(), sortState(), and selection state.',
  },
  {
    name: 'sortKey',
    type: 'string | undefined',
    defaultValue: '-',
    description:
      'Enables sort for this header cell; usually matches a row property name. Selector: th[kuiTh].',
  },
  {
    name: 'comparator',
    type: '(a: T, b: T) => number',
    defaultValue: '-',
    description:
      'Orders two rows in ascending order, instead of the default comparison. T is inferred from it. Without it numbers and dates are ordered by value and everything else as text of the library locale; empty values come first. Selector: th[kuiTh].',
  },
  {
    name: 'sticky',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Pins this header cell horizontally with position: sticky. Selector: th[kuiTh]. Also available on tr[kuiThGroup] to pin the whole header row vertically.',
  },
  {
    name: 'value',
    type: 'T | undefined',
    defaultValue: 'undefined',
    description:
      'Data object used for selected state. Omit it for a presentational row without selection. Selector: tr[kuiRow].',
  },
  {
    name: 'ariaLabel',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description:
      'Accessible label for the select-all checkbox; falls back to the table.selectAllRows message (Select all rows). Selector: th[kuiSelectTh].',
  },
  {
    name: 'ariaLabel',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description:
      'Accessible label for a row selection checkbox, falling back to the table.selectRow message (Select row), e.g. "Select " + row.name. Selector: td[kuiSelectCell].',
  },
  {
    name: 'td[kuiCell]',
    type: 'directive',
    description: 'Applies Kikita table cell styling to a native td.',
  },
  {
    name: 'sticky',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Pins the body cell while the table scrolls sideways. Set it on the matching th[kuiTh] too. Selector: td[kuiCell].',
  },
  {
    name: '--kui-table-font-size',
    type: 'CSS custom property',
    description: 'Base font size for table text.',
  },
  {
    name: '--kui-table-th-py',
    type: 'CSS custom property',
    description: 'Vertical padding for header cells.',
  },
  {
    name: '--kui-table-cell-px',
    type: 'CSS custom property',
    description: 'Horizontal padding for cells.',
  },
  {
    name: '--kui-table-row-py',
    type: 'CSS custom property',
    description: 'Vertical padding for body row cells.',
  },
  {
    name: '--kui-table-th-fg',
    type: 'CSS custom property',
    description: 'Header cell text color.',
  },
  {
    name: '--kui-table-th-bg',
    type: 'CSS custom property',
    description: 'Header cell background color.',
  },
  {
    name: '--kui-table-border',
    type: 'CSS custom property',
    description: 'Outer table border color.',
  },
  {
    name: '--kui-table-row-border',
    type: 'CSS custom property',
    description: 'Row divider border color.',
  },
  {
    name: '--kui-table-row-hover-bg',
    type: 'CSS custom property',
    description: 'Row background on hover.',
  },
  {
    name: '--kui-table-row-selected-bg',
    type: 'CSS custom property',
    description: 'Row background when selected.',
  },
  {
    name: '--kui-table-row-selected-accent',
    type: 'CSS custom property',
    description: 'Accent color for selected rows.',
  },
  {
    name: '--kui-table-sort-active-color',
    type: 'CSS custom property',
    description: 'Color used for the active sort indicator.',
  },
  {
    name: '--kui-table-bg',
    type: 'CSS custom property',
    description: 'Table background color.',
  },
  {
    name: 'KuiTableOptions',
    type: 'interface',
    defaultValue: '-',
    description: 'Shape of defaults.table: size.',
  },
  {
    name: 'KuiSortState / KuiActiveSortState',
    type: 'types',
    defaultValue: '-',
    description:
      "The active sort { key: string; direction: 'asc' | 'desc' }, and the same type or null for no sort.",
  },
];
