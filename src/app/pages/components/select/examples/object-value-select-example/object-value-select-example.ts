import { Component, signal } from '@angular/core';

import { KuiDropdown, KuiField, KuiOption, KuiSelect } from '@kikita-labs/ui';

interface Role {
  readonly id: number;
  readonly label: string;
}

@Component({
  selector: 'app-object-value-select-example',
  imports: [KuiDropdown, KuiField, KuiOption, KuiSelect],
  templateUrl: './object-value-select-example.html',
  styleUrl: './object-value-select-example.scss',
})
export class ObjectValueSelectExample {
  protected readonly roles: readonly Role[] = [
    { id: 1, label: 'Software Engineer' },
    { id: 2, label: 'Designer' },
    { id: 3, label: 'Product Manager' },
  ];

  // Loaded separately from the options, so it is equal by id and not by reference.
  protected readonly role = signal<Role | null>({ id: 1, label: 'Software Engineer' });

  protected readonly roleLabel = (role: Role): string => role.label;

  protected readonly isSameRole = (option: Role, selected: Role): boolean =>
    option.id === selected.id;
}
