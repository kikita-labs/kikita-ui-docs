import { Component, computed, signal } from '@angular/core';

import { KuiCombobox, KuiDropdown, KuiField, KuiOption, KuiOptionGroup } from '@kikita-labs/ui';

interface Team {
  readonly name: string;
  readonly people: readonly string[];
}

const TEAMS: readonly Team[] = [
  { name: 'Design', people: ['Amelia Novak', 'Harper Singh'] },
  { name: 'Engineering', people: ['Daniel Kowalski', 'Ines Delacroix', 'Ravi Patel'] },
];

@Component({
  selector: 'app-grouped-combobox-example',
  imports: [KuiCombobox, KuiDropdown, KuiField, KuiOption, KuiOptionGroup],
  templateUrl: './grouped-combobox-example.html',
  styleUrl: './grouped-combobox-example.scss',
})
export class GroupedComboboxExample {
  protected readonly assignee = signal<string | null>(null);
  protected readonly query = signal('');

  protected readonly filteredTeams = computed(() => {
    const q = this.query().toLocaleLowerCase();

    return TEAMS.map((team) => ({
      ...team,
      people: team.people.filter((person) => person.toLocaleLowerCase().includes(q)),
    })).filter((team) => team.people.length > 0);
  });
}
