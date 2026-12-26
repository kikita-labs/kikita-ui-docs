import { Component, signal } from '@angular/core';

import {
  KuiAvatar,
  KuiDropdown,
  KuiField,
  KuiOption,
  KuiSelect,
  KuiSelectValue,
} from '@kikita-labs/ui';

interface Person {
  readonly id: number;
  readonly name: string;
}

@Component({
  selector: 'app-single-value-select-example',
  imports: [KuiAvatar, KuiDropdown, KuiField, KuiOption, KuiSelect, KuiSelectValue],
  templateUrl: './single-value-select-example.html',
  styleUrl: './single-value-select-example.scss',
})
export class SingleValueSelectExample {
  protected readonly people: readonly Person[] = [
    { id: 1, name: 'Amelia Novak' },
    { id: 2, name: 'Daniel Kowalski' },
    { id: 3, name: 'Harper Singh' },
  ];

  protected readonly owner = signal<Person | null>(this.people[0] ?? null);

  protected readonly ownerName = (person: Person): string => person.name;
}
