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
