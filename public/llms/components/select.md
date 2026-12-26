# Select

> Dropdown-backed selection control for single and multiple values.

- Status: available
- Route: /components/select
- Package: @kikita-labs/ui@2.3.0
- Import: KuiSelect from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/select.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-field label="Role">
  <input kuiSelect [(value)]="role" placeholder="Select a role..." />
  <kui-dropdown>
    <div kuiOption value="engineer">Software Engineer</div>
    <div kuiOption value="designer">Designer</div>
  </kui-dropdown>
</kui-field>
```

```ts
role = signal<string | null>(null);
```

## Examples

Rendered at /components/select:

### basic-select-example

#### basic-select-example.html

```html
<kui-field label="Role" hint="Pick one role for the user">
  <input kuiSelect [(value)]="role" placeholder="Select a role..." [clearable]="true" />
  <kui-dropdown>
    <div kuiOption value="engineer">Software Engineer</div>
    <div kuiOption value="designer">Designer</div>
    <div kuiOption value="manager">Product Manager</div>
  </kui-dropdown>
</kui-field>
```

#### basic-select-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiDropdown, KuiField, KuiOption, KuiSelect } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-select-example',
  imports: [KuiDropdown, KuiField, KuiOption, KuiSelect],
  templateUrl: './basic-select-example.html',
  styleUrl: './basic-select-example.scss',
})
export class BasicSelectExample {
  protected readonly role = signal<string | null>(null);
}
```

#### basic-select-example.scss

```scss
:host {
  display: block;
  inline-size: min(100%, 360px);
}
```

### multiple-select-example

#### multiple-select-example.html

```html
<kui-field label="Roles" hint="Multiple mode renders selected values as chips">
  <input
    kuiSelect
    multiple
    [(value)]="roles"
    [kuiLabelFn]="roleLabel"
    [maxVisibleChips]="3"
    placeholder="Select roles..."
    [clearable]="true"
  />
  <kui-dropdown>
    @for (role of roleOptions; track role.value) {
      <div kuiOption [value]="role.value">{{ role.label }}</div>
    }
  </kui-dropdown>
</kui-field>
```

#### multiple-select-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiDropdown, KuiField, KuiOption, KuiSelect } from '@kikita-labs/ui';

interface RoleOption {
  readonly label: string;
  readonly value: string;
}

@Component({
  selector: 'app-multiple-select-example',
  imports: [KuiDropdown, KuiField, KuiOption, KuiSelect],
  templateUrl: './multiple-select-example.html',
  styleUrl: './multiple-select-example.scss',
})
export class MultipleSelectExample {
  protected readonly roles = signal<readonly string[]>(['engineer']);

  protected readonly roleOptions: readonly RoleOption[] = [
    { label: 'Software Engineer', value: 'engineer' },
    { label: 'Designer', value: 'designer' },
    { label: 'Product Manager', value: 'manager' },
    { label: 'Support Lead', value: 'support' },
  ];

  protected readonly roleLabel = (value: string): string =>
    this.roleOptions.find((role) => role.value === value)?.label ?? value;
}
```

#### multiple-select-example.scss

```scss
:host {
  display: block;
  inline-size: min(100%, 420px);
}
```

### object-value-select-example

#### object-value-select-example.html

```html
<kui-field label="Role" hint="The saved role is a separate object, matched by id">
  <input
    kuiSelect
    [(value)]="role"
    [kuiLabelFn]="roleLabel"
    [compareWith]="isSameRole"
    placeholder="Select a role..."
  />
  <kui-dropdown>
    @for (role of roles; track role.id) {
      <div kuiOption [value]="role">{{ role.label }}</div>
    }
  </kui-dropdown>
</kui-field>
```

#### object-value-select-example.ts

```ts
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
```

#### object-value-select-example.scss

```scss

```

### custom-value-select-example

#### custom-value-select-example.html

```html
<kui-field label="Roles" hint="A kuiSelectValue template replaces the default chip">
  <input kuiSelect multiple [(value)]="roles" [kuiLabelFn]="roleLabel" />

  <ng-template kuiSelectValue let-label="label" let-remove="remove">
    <span kuiChip appearance="primary" size="sm">
      <span class="kui-chip-label">{{ label }}</span>
      <button kuiChipRemove type="button" [attr.aria-label]="'Remove ' + label" (click)="remove()">
        x
      </button>
    </span>
  </ng-template>

  <kui-dropdown>
    @for (role of roleOptions; track role.value) {
      <div kuiOption [value]="role.value">{{ role.label }}</div>
    }
  </kui-dropdown>
</kui-field>
```

#### custom-value-select-example.ts

```ts
import { Component, signal } from '@angular/core';

import {
  KuiChip,
  KuiChipRemove,
  KuiDropdown,
  KuiField,
  KuiOption,
  KuiSelect,
  KuiSelectValue,
} from '@kikita-labs/ui';

interface RoleOption {
  readonly label: string;
  readonly value: string;
}

@Component({
  selector: 'app-custom-value-select-example',
  imports: [KuiChip, KuiChipRemove, KuiDropdown, KuiField, KuiOption, KuiSelect, KuiSelectValue],
  templateUrl: './custom-value-select-example.html',
  styleUrl: './custom-value-select-example.scss',
})
export class CustomValueSelectExample {
  protected readonly roles = signal<readonly string[]>(['engineer', 'designer']);

  protected readonly roleOptions: readonly RoleOption[] = [
    { label: 'Software Engineer', value: 'engineer' },
    { label: 'Designer', value: 'designer' },
    { label: 'Product Manager', value: 'manager' },
  ];

  protected readonly roleLabel = (value: string): string =>
    this.roleOptions.find((role) => role.value === value)?.label ?? value;
}
```

#### custom-value-select-example.scss

```scss

```

### single-value-select-example

#### single-value-select-example.html

```html
<kui-field label="Owner">
  <input
    kuiSelect
    [(value)]="owner"
    [kuiLabelFn]="ownerName"
    placeholder="Select an owner..."
    clearable
  />

  <ng-template kuiSelectValue let-label="label">
    <kui-avatar size="xs" [name]="label" />
    <span>{{ label }}</span>
  </ng-template>

  <kui-dropdown>
    @for (person of people; track person.id) {
      <div kuiOption [value]="person">{{ person.name }}</div>
    }
  </kui-dropdown>
</kui-field>
```

#### single-value-select-example.ts

```ts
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
```

#### single-value-select-example.scss

```scss
:host {
  display: block;
  inline-size: min(100%, 360px);
}
```

### grouped-select-example

#### grouped-select-example.html

```html
<kui-field label="Skill">
  <input kuiSelect [(value)]="skill" placeholder="Select a skill..." />
  <kui-dropdown>
    @for (group of skillGroups; track group.name) {
      <div kuiOptionGroup [label]="group.name">
        @for (item of group.items; track item) {
          <div kuiOption [value]="item">{{ item }}</div>
        }
      </div>
    }
  </kui-dropdown>
</kui-field>
```

#### grouped-select-example.ts

```ts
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
```

#### grouped-select-example.scss

```scss
:host {
  display: block;
  inline-size: min(100%, 360px);
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | T \| readonly T[] \| null | null | Selected value. In multiple mode this is an array. |
| disabled | boolean | false | Disables the native input and prevents opening the dropdown. |
| readonly | boolean | false | Prevents opening the dropdown while keeping the field visually enabled. |
| invalid | boolean | false | Validation state set by Signal Forms or direct input binding. |
| errors | readonly ValidationError[] | [] | Validation errors consumed by kui-field for automatic error text. |
| touched | boolean | false | Touched state set by Signal Forms. |
| id | string \| undefined | undefined | Explicit id override. Inside kui-field, the field id is used when omitted. |
| multiple | boolean | false | Enables array values and keeps the dropdown open on option selection. |
| maxVisibleChips | number \| undefined | undefined | Maximum selected chips shown before collapsed +N overflow. Falls back to defaults.select.maxVisibleChips, then 3. |
| multipleDisplay | 'chips' \| 'text' \| undefined | undefined | Renders multiple selections as field chips or plain joined text. Falls back to defaults.select.multipleDisplay, then chips. |
| multipleTextFn | (items: readonly T[]) => string | undefined | Formats native input text when multipleDisplay is text. |
| kuiLabelFn | (item: T) => string | undefined | Maps selected object values to display text. |
| compareWith | (option: T, selected: T) => boolean | === | Tells whether an option value and a selected value are the same. Use it for objects that are loaded separately, for example (a, b) => a.id === b.id. |
| placeholder | string | '' | Placeholder on the readonly input. |
| messages | Partial<KuiSelectMessages> \| undefined | undefined | Per-instance text overrides (openOptions, closeOptions, removeItem). They win over scoped and root messages. |
| clearable | boolean \| undefined | undefined | Shows a clear button when a value is selected. Resolved as local input, defaults.select.clearable, defaults.field.clearable, then false. |
| touch | output: void | - | Emitted when the dropdown closes or focus leaves the control; marks the control touched for Signal Forms. |
| ng-template[kuiSelectValue] | context: { $implicit: T; label: string; remove: () => void } | - | Draws the selected value. In multiple mode it replaces the default chip of each visible item, and remove makes the item removable from a native button. In a single select it replaces the visible text and takes no clicks, so do not put controls into it. |
| [kuiOptionGroup] | directive, label: string (required) | - | Groups the options inside it under a visible label, which is also the accessible name of the group. |
| KuiSelectOptions | interface | - | Shape of defaults.select: clearable, multipleDisplay, maxVisibleChips, chevronIcon and clearIcon. |

## Accessibility

- The input uses `role="combobox"`, `aria-haspopup="listbox"`, and `aria-expanded`.
- The dropdown panel uses `role="listbox"`.
- A `kuiOptionGroup` uses `role="group"` and is named by its visible label.
- Each `kuiOption` uses `role="option"`, `aria-selected`, and `aria-disabled`.
- The clear button is a native button with `aria-label="Clear"`.
- Multiple selected values render as chips with a remove button inside the field. A disabled or
  read-only select has no remove buttons.
- The listbox of a multiple select has `aria-multiselectable="true"`.
- Custom selected value templates receive `item`, `label`, and `remove` context values.
- The template of a single select is hidden from assistive technology; the input holds the text.
- `maxVisibleChips` is count-based. It does not currently auto-measure field width.
- Use `kui-field` for label, hint, error, `aria-describedby`, and `aria-invalid` wiring.

## Playground

Available at /components/select/playground.
