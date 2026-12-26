import { Component, signal } from '@angular/core';

import { KuiDropdown, KuiField, KuiOption, KuiOptionGroup, KuiSelect } from '@kikita-labs/ui';

@Component({
  selector: 'app-grouped-dropdown-example',
  imports: [KuiDropdown, KuiField, KuiOption, KuiOptionGroup, KuiSelect],
  templateUrl: './grouped-dropdown-example.html',
})
export class GroupedDropdownExample {
  protected readonly technology = signal<string | null>(null);
}
