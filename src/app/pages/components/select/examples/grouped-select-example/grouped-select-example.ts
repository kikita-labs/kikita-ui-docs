import { Component, signal } from '@angular/core';

import { KuiDropdown, KuiField, KuiOption, KuiOptionGroup, KuiSelect } from '@kikita-labs/ui';

interface SkillGroup {
  readonly name: string;
  readonly items: readonly string[];
}

@Component({
  selector: 'app-grouped-select-example',
  imports: [KuiDropdown, KuiField, KuiOption, KuiOptionGroup, KuiSelect],
  templateUrl: './grouped-select-example.html',
  styleUrl: './grouped-select-example.scss',
})
export class GroupedSelectExample {
  protected readonly skill = signal<string | null>(null);

  protected readonly skillGroups: readonly SkillGroup[] = [
    { name: 'Frontend', items: ['Angular', 'CSS'] },
    { name: 'Backend', items: ['Node', 'PostgreSQL'] },
  ];
}
