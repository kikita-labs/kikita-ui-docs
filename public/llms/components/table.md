# Table

> Native table styling, sorting context, and selection cells.

- Status: available
- Route: /components/table
- Package: @kikita-labs/ui@2.3.0
- Import: KuiTable from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/table.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```ts
protected readonly rows = [
  { id: 1, name: 'Ada Lovelace', status: 'Active' },
  { id: 2, name: 'Alan Turing', status: 'Invited' },
];
```

```html
<table kuiTable [data]="rows" #table="kuiTable">
  <thead>
    <tr kuiThGroup>
      <th kuiSelectTh ariaLabel="Select all rows"></th>
      <th kuiTh sortKey="name">Name</th>
      <th kuiTh sortKey="status">Status</th>
      <th kuiTh>Actions</th>
    </tr>
  </thead>
  <tbody>
    @for (row of table.sortedData(); track row.id) {
    <tr kuiRow [value]="row">
      <td kuiSelectCell [ariaLabel]="'Select ' + row.name"></td>
      <td kuiCell>{{ row.name }}</td>
      <td kuiCell>{{ row.status }}</td>
      <td kuiCell>...</td>
    </tr>
    }
  </tbody>
</table>
```

## Examples

Rendered at /components/table:

### basic-sortable-table-example

#### basic-sortable-table-example.html

```html
<table kuiTable [data]="rows" #table="kuiTable">
  <thead>
    <tr kuiThGroup>
      <th kuiTh sortKey="name">Name</th>
      <th kuiTh sortKey="role">Role</th>
      <th kuiTh sortKey="status">Status</th>
    </tr>
  </thead>
  <tbody>
    @for (row of table.sortedData(); track row.id) {
      <tr kuiRow [value]="row">
        <td kuiCell>{{ row.name }}</td>
        <td kuiCell>{{ row.role }}</td>
        <td kuiCell>{{ row.status }}</td>
      </tr>
    }
  </tbody>
</table>
```

#### basic-sortable-table-example.ts

```ts
import { Component } from '@angular/core';

import { KuiCell, KuiRow, KuiTable, KuiTh, KuiThGroup } from '@kikita-labs/ui';

interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly status: 'Active' | 'Invited' | 'Suspended';
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Ava Chen', role: 'Engineer', status: 'Active' },
  { id: '2', name: 'Liam Osei', role: 'Designer', status: 'Invited' },
  { id: '3', name: 'Noor Malik', role: 'Product Manager', status: 'Active' },
  { id: '4', name: 'Priya Rao', role: 'Support', status: 'Suspended' },
  { id: '5', name: 'Tomas Silva', role: 'Engineer', status: 'Active' },
];

@Component({
  selector: 'app-basic-sortable-table-example',
  imports: [KuiCell, KuiRow, KuiTable, KuiTh, KuiThGroup],
  templateUrl: './basic-sortable-table-example.html',
  styleUrl: './basic-sortable-table-example.scss',
})
export class BasicSortableTableExample {
  protected readonly rows = TEAM_MEMBERS;
}
```

#### basic-sortable-table-example.scss

```scss
:host {
  display: block;
  overflow-x: auto;
}
```

### combined-table-example

#### combined-table-example.html

```html
<div class="combined-table-example__scroll">
  <table kuiTable [data]="rows" #table="kuiTable" [(selected)]="selected">
    <thead>
      <tr kuiThGroup sticky>
        <th kuiSelectTh ariaLabel="Select all team members"></th>
        <th kuiTh sortKey="name" sticky>Name</th>
        <th kuiTh sortKey="role">Role</th>
        <th kuiTh sortKey="department">Department</th>
        <th kuiTh sortKey="status">Status</th>
      </tr>
    </thead>
    <tbody>
      @for (row of table.sortedData(); track row.id) {
        <tr kuiRow [value]="row">
          <td kuiSelectCell [ariaLabel]="'Select ' + row.name"></td>
          <td kuiCell sticky>{{ row.name }}</td>
          <td kuiCell>{{ row.role }}</td>
          <td kuiCell>{{ row.department }}</td>
          <td kuiCell>{{ row.status }}</td>
        </tr>
      }
    </tbody>
  </table>
</div>
<p class="combined-table-example__note">{{ selected().length }} of {{ rows.length }} selected</p>
```

#### combined-table-example.ts

```ts
import { Component, signal } from '@angular/core';

import {
  KuiCell,
  KuiRow,
  KuiSelectCell,
  KuiSelectTh,
  KuiTable,
  KuiTh,
  KuiThGroup,
} from '@kikita-labs/ui';

interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly department: string;
  readonly status: 'Active' | 'Invited' | 'Suspended';
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Ava Chen', role: 'Engineer', department: 'Platform', status: 'Active' },
  { id: '2', name: 'Liam Osei', role: 'Designer', department: 'Product', status: 'Invited' },
  { id: '3', name: 'Noor Malik', role: 'Product Manager', department: 'Product', status: 'Active' },
  { id: '4', name: 'Priya Rao', role: 'Support', department: 'Operations', status: 'Suspended' },
  { id: '5', name: 'Tomas Silva', role: 'Engineer', department: 'Platform', status: 'Active' },
];

@Component({
  selector: 'app-combined-table-example',
  imports: [KuiCell, KuiRow, KuiSelectCell, KuiSelectTh, KuiTable, KuiTh, KuiThGroup],
  templateUrl: './combined-table-example.html',
  styleUrl: './combined-table-example.scss',
})
export class CombinedTableExample {
  protected readonly rows = TEAM_MEMBERS;
  protected readonly selected = signal<readonly TeamMember[]>([]);
}
```

#### combined-table-example.scss

```scss
.combined-table-example__scroll {
  max-block-size: 220px;
  overflow: auto;
}

.combined-table-example__note {
  margin: var(--kui-space-2, 8px) 0 0;
  color: var(--kui-color-text-secondary);
  font-size: var(--kui-text-sm-size, 13px);
}
```

### empty-loading-table-example

#### empty-loading-table-example.html

```html
<label class="empty-loading-table-example__switch">
  <input kuiSwitch type="checkbox" [checked]="loading()" (change)="loading.set(!loading())" />
  <span>Loading</span>
</label>

<table kuiTable [data]="users()" #table="kuiTable" [attr.aria-busy]="loading() ? 'true' : null">
  <thead>
    <tr kuiThGroup>
      <th kuiTh>Name</th>
      <th kuiTh>Status</th>
    </tr>
  </thead>
  <tbody>
    @if (loading()) {
      @for (placeholder of [1, 2, 3]; track placeholder) {
        <tr>
          <td kuiCell><span kuiSkeleton></span></td>
          <td kuiCell><span kuiSkeleton shape="badge"></span></td>
        </tr>
      }
    } @else {
      @for (user of table.sortedData(); track user.id) {
        <tr kuiRow [value]="user">
          <td kuiCell>{{ user.name }}</td>
          <td kuiCell>{{ user.status }}</td>
        </tr>
      } @empty {
        <tr>
          <td kuiCell colspan="2">
            <kui-empty-state context="no-results" heading="No users found" />
          </td>
        </tr>
      }
    }
  </tbody>
</table>
```

#### empty-loading-table-example.ts

```ts
import { Component, signal } from '@angular/core';

import {
  KuiCell,
  KuiEmptyState,
  KuiRow,
  KuiSkeleton,
  KuiSwitch,
  KuiTable,
  KuiTh,
  KuiThGroup,
} from '@kikita-labs/ui';

interface User {
  readonly id: string;
  readonly name: string;
  readonly status: string;
}

@Component({
  selector: 'app-empty-loading-table-example',
  imports: [KuiCell, KuiEmptyState, KuiRow, KuiSkeleton, KuiSwitch, KuiTable, KuiTh, KuiThGroup],
  templateUrl: './empty-loading-table-example.html',
  styleUrl: './empty-loading-table-example.scss',
})
export class EmptyLoadingTableExample {
  protected readonly users = signal<readonly User[]>([]);
  protected readonly loading = signal(false);
}
```

#### empty-loading-table-example.scss

```scss
:host {
  display: block;
  overflow-x: auto;
}

.empty-loading-table-example__switch {
  display: inline-flex;
  gap: var(--kui-space-2, 8px);
  align-items: center;
  margin-block-end: var(--kui-space-3, 12px);
}
```

### row-selection-table-example

#### row-selection-table-example.html

```html
<table
  kuiTable
  [data]="rows"
  #table="kuiTable"
  [isRowSelectable]="canSelect"
  [(selected)]="selected"
>
  <thead>
    <tr kuiThGroup>
      <th kuiSelectTh ariaLabel="Select all team members"></th>
      <th kuiTh sortKey="name">Name</th>
      <th kuiTh sortKey="role">Role</th>
      <th kuiTh sortKey="status">Status</th>
    </tr>
  </thead>
  <tbody>
    @for (row of table.sortedData(); track row.id) {
      <tr kuiRow [value]="row">
        <td kuiSelectCell [ariaLabel]="'Select ' + row.name"></td>
        <td kuiCell>{{ row.name }}</td>
        <td kuiCell>{{ row.role }}</td>
        <td kuiCell>{{ row.status }}</td>
      </tr>
    }
  </tbody>
</table>
<p class="row-selection-table-example__note">
  {{ selected().length }} of {{ rows.length }} selected
</p>
```

#### row-selection-table-example.ts

```ts
import { Component, signal } from '@angular/core';

import {
  KuiCell,
  KuiRow,
  KuiSelectCell,
  KuiSelectTh,
  KuiTable,
  KuiTh,
  KuiThGroup,
} from '@kikita-labs/ui';

interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly status: 'Active' | 'Invited' | 'Suspended';
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Ava Chen', role: 'Engineer', status: 'Active' },
  { id: '2', name: 'Liam Osei', role: 'Designer', status: 'Invited' },
  { id: '3', name: 'Noor Malik', role: 'Product Manager', status: 'Active' },
  { id: '4', name: 'Priya Rao', role: 'Support', status: 'Suspended' },
  { id: '5', name: 'Tomas Silva', role: 'Engineer', status: 'Active' },
];

@Component({
  selector: 'app-row-selection-table-example',
  imports: [KuiCell, KuiRow, KuiSelectCell, KuiSelectTh, KuiTable, KuiTh, KuiThGroup],
  templateUrl: './row-selection-table-example.html',
  styleUrl: './row-selection-table-example.scss',
})
export class RowSelectionTableExample {
  protected readonly rows = TEAM_MEMBERS;
  protected readonly selected = signal<readonly TeamMember[]>([]);
  protected readonly canSelect = (member: TeamMember): boolean => member.status !== 'Suspended';
}
```

#### row-selection-table-example.scss

```scss
:host {
  display: block;
  overflow-x: auto;
}

.row-selection-table-example__note {
  margin: var(--kui-space-2, 8px) 0 0;
  color: var(--kui-color-text-secondary);
  font-size: var(--kui-text-sm-size, 13px);
}
```

### sticky-header-table-example

#### sticky-header-table-example.html

```html
<div class="sticky-header-table-example__scroll">
  <table kuiTable [data]="rows" #table="kuiTable">
    <thead>
      <tr kuiThGroup sticky>
        <th kuiTh sortKey="name" sticky>Name</th>
        <th kuiTh sortKey="role">Role</th>
        <th kuiTh sortKey="department">Department</th>
        <th kuiTh sortKey="location">Location</th>
        <th kuiTh sortKey="status">Status</th>
      </tr>
    </thead>
    <tbody>
      @for (row of table.sortedData(); track row.id) {
        <tr kuiRow [value]="row">
          <td kuiCell sticky>{{ row.name }}</td>
          <td kuiCell>{{ row.role }}</td>
          <td kuiCell>{{ row.department }}</td>
          <td kuiCell>{{ row.location }}</td>
          <td kuiCell>{{ row.status }}</td>
        </tr>
      }
    </tbody>
  </table>
</div>
```

#### sticky-header-table-example.ts

```ts
import { Component } from '@angular/core';

import { KuiCell, KuiRow, KuiTable, KuiTh, KuiThGroup } from '@kikita-labs/ui';

interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly department: string;
  readonly location: string;
  readonly status: 'Active' | 'Invited' | 'Suspended';
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Ava Chen',
    role: 'Engineer',
    department: 'Platform',
    location: 'Remote',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Liam Osei',
    role: 'Designer',
    department: 'Product',
    location: 'Berlin',
    status: 'Invited',
  },
  {
    id: '3',
    name: 'Noor Malik',
    role: 'Product Manager',
    department: 'Product',
    location: 'Remote',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Priya Rao',
    role: 'Support',
    department: 'Operations',
    location: 'Singapore',
    status: 'Suspended',
  },
  {
    id: '5',
    name: 'Tomas Silva',
    role: 'Engineer',
    department: 'Platform',
    location: 'Lisbon',
    status: 'Active',
  },
];

@Component({
  selector: 'app-sticky-header-table-example',
  imports: [KuiCell, KuiRow, KuiTable, KuiTh, KuiThGroup],
  templateUrl: './sticky-header-table-example.html',
  styleUrl: './sticky-header-table-example.scss',
})
export class StickyHeaderTableExample {
  protected readonly rows = TEAM_MEMBERS;
}
```

#### sticky-header-table-example.scss

```scss
.sticky-header-table-example__scroll {
  max-block-size: 220px;
  overflow: auto;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| data | readonly T[] | [] | Source rows for sorting and selection. Selector: table[kuiTable]. |
| rowKey | ((row: T) => unknown) \| undefined | undefined | Returns the identity of a row, for example (row) => row.id. With it a selected row stays selected when data is replaced by fresh copies; without it rows are compared by reference. Selector: table[kuiTable]. |
| isRowSelectable | ((row: T) => boolean) \| undefined | undefined | Tells whether a row can be selected; every row can without it. The checkbox of any other row is disabled, and select-all leaves the row as it is. Selector: table[kuiTable]. |
| [(selected)] | readonly T[] \| undefined | undefined | Selected rows. Bind it two-way to control the selection from outside, or bind [selected] to set the initial one. A bound value also shows the selection column. Selector: table[kuiTable]. |
| sort | KuiSortState \| undefined | undefined | Active sort, { key, direction } or null. [sort] sets the initial sort and later changes, and the table still orders the rows. [(sort)] observes (sortChange), so the parent orders them. Selector: table[kuiTable]. |
| messages | Partial<KuiTableMessages> \| undefined | undefined | Per-instance text overrides (row checkboxes and sort buttons). They win over scoped and root messages. Selector: table[kuiTable]. |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| undefined | undefined | Table density and typography scale. Falls back to defaults.table.size, then the global defaults.size, then md. Selector: table[kuiTable]. |
| selectionChange | output<T[]> | - | Emits the selected rows after the user changes the selection, together with selectedChange. The selection column appears when this output is observed or selected is bound. Selector: table[kuiTable]. |
| sortChange | output<KuiActiveSortState \| null> | - | Emits the active sort key/direction, or null when sort is cleared. When observed, kuiTable hands row ordering to the parent instead of sorting locally. Selector: table[kuiTable]. |
| sortState | Signal<KuiSortState> | - | Current sort state (null when no column is sorted). Selector: table[kuiTable]. |
| sortedData | Signal<T[]> | - | Rows in the order to render: sorted by the table, or as given while (sortChange) is observed. Use it in the template instead of data. Selector: table[kuiTable]. |
| isSelected(item) | (item: T) => boolean | - | Returns whether a given row value is currently selected. Selector: table[kuiTable]. |
| canSelect(item) | (item: T) => boolean | - | Returns whether isRowSelectable lets the row be selected. Selector: table[kuiTable]. |
| toggle(item) / toggleAll() | methods | - | Change the selection from code. toggle() does nothing for a row that cannot be selected. toggleAll() selects every row of data that can be selected, or clears them when all are selected; other rows keep their state. Selector: table[kuiTable]. |
| allSelected / someSelected | Signal<boolean> | - | Whether every row of data that can be selected, or some but not all of them, are selected. Selector: table[kuiTable]. |
| #table="kuiTable" | exportAs | - | Template reference for reading sortedData(), sortState(), and selection state. |
| sortKey | string \| undefined | - | Enables sort for this header cell; usually matches a row property name. Selector: th[kuiTh]. |
| comparator | (a: T, b: T) => number | - | Orders two rows in ascending order, instead of the default comparison. T is inferred from it. Without it numbers and dates are ordered by value and everything else as text of the library locale; empty values come first. Selector: th[kuiTh]. |
| sticky | boolean | false | Pins this header cell horizontally with position: sticky. Selector: th[kuiTh]. Also available on tr[kuiThGroup] to pin the whole header row vertically. |
| value | T \| undefined | undefined | Data object used for selected state. Omit it for a presentational row without selection. Selector: tr[kuiRow]. |
| ariaLabel | string \| undefined | undefined | Accessible label for the select-all checkbox; falls back to the table.selectAllRows message (Select all rows). Selector: th[kuiSelectTh]. |
| ariaLabel | string \| undefined | undefined | Accessible label for a row selection checkbox, falling back to the table.selectRow message (Select row), e.g. "Select " + row.name. Selector: td[kuiSelectCell]. |
| td[kuiCell] | directive | - | Applies Kikita table cell styling to a native td. |
| sticky | boolean | false | Pins the body cell while the table scrolls sideways. Set it on the matching th[kuiTh] too. Selector: td[kuiCell]. |
| --kui-table-font-size | CSS custom property | - | Base font size for table text. |
| --kui-table-th-py | CSS custom property | - | Vertical padding for header cells. |
| --kui-table-cell-px | CSS custom property | - | Horizontal padding for cells. |
| --kui-table-row-py | CSS custom property | - | Vertical padding for body row cells. |
| --kui-table-th-fg | CSS custom property | - | Header cell text color. |
| --kui-table-th-bg | CSS custom property | - | Header cell background color. |
| --kui-table-border | CSS custom property | - | Outer table border color. |
| --kui-table-row-border | CSS custom property | - | Row divider border color. |
| --kui-table-row-hover-bg | CSS custom property | - | Row background on hover. |
| --kui-table-row-selected-bg | CSS custom property | - | Row background when selected. |
| --kui-table-row-selected-accent | CSS custom property | - | Accent color for selected rows. |
| --kui-table-sort-active-color | CSS custom property | - | Color used for the active sort indicator. |
| --kui-table-bg | CSS custom property | - | Table background color. |
| KuiTableOptions | interface | - | Shape of defaults.table: size. |
| KuiSortState / KuiActiveSortState | types | - | The active sort { key: string; direction: 'asc' \| 'desc' }, and the same type or null for no sort. |

## Accessibility

- Keep real `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, and `<td>` markup.
- Sortable headers keep `aria-sort` on `<th>` and expose the action through a
  native button.
- Selection uses native checkboxes with accessible labels. A row that `isRowSelectable` rejects keeps
  its checkbox with the native `disabled` attribute. When no row can be selected, select-all is
  disabled too. Say in the row why it cannot be selected when that is not obvious.
- Add a native `<caption>` in product tables when the surrounding page does not
  already provide a clear table title.
- Avoid putting complex interactive widgets inside cells unless their focus
  order and labels are explicitly tested.

## Playground

Available at /components/table/playground.
