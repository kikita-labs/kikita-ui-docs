# Command Palette

> Searchable command overlay for application actions.

- Status: available
- Route: /components/command-palette
- Package: @kikita-labs/ui@2.3.0
- Import: KuiCommandPalette from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/command-palette.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<button kuiButton type="button" (click)="open.set(true)">Open command palette</button>

<kui-command-palette
  [(open)]="open"
  [groups]="groups"
  [(query)]="query"
  (selected)="runCommand($event)"
/>
```

```ts
readonly open = signal(false);
readonly query = signal('');

readonly groups: readonly KuiCommandGroup[] = [
  {
    heading: 'Navigation',
    items: [
      {
        id: 'projects',
        label: 'Open projects',
        shortcut: ['G', 'P'],
        keywords: ['workspace'],
      },
    ],
  },
];
```

## Examples

Rendered at /components/command-palette:

### basic-command-palette-example

#### basic-command-palette-example.html

```html
<div class="basic-command-palette-example">
  <button kuiButton type="button" (click)="open.set(true)">Open command palette</button>

  @if (selectedCommand(); as command) {
    <p class="basic-command-palette-example__selection">Selected: {{ command }}</p>
  }

  <kui-command-palette
    [(open)]="open"
    [(query)]="query"
    [groups]="groups"
    (selected)="runCommand($event)"
  />
</div>
```

#### basic-command-palette-example.ts

```ts
import { Component, signal } from '@angular/core';

import {
  KuiButton,
  type KuiCommandGroup,
  type KuiCommandItem,
  KuiCommandPalette,
} from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-command-palette-example',
  imports: [KuiButton, KuiCommandPalette],
  templateUrl: './basic-command-palette-example.html',
  styleUrl: './basic-command-palette-example.scss',
})
export class BasicCommandPaletteExample {
  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly selectedCommand = signal<string | null>(null);

  protected readonly groups: readonly KuiCommandGroup[] = [
    {
      heading: 'Navigation',
      items: [
        {
          id: 'projects',
          label: 'Open projects',
          description: 'Go to the project overview.',
          shortcut: ['G', 'P'],
          keywords: ['workspace'],
        },
        {
          id: 'components',
          label: 'Browse components',
          description: 'Open the component index.',
          shortcut: ['G', 'C'],
          keywords: ['docs', 'ui'],
        },
      ],
    },
    {
      heading: 'Project',
      items: [
        {
          id: 'create',
          label: 'Create project',
          glyph: {
            node: [
              ['path', { d: 'M5 12h14' }],
              ['path', { d: 'M12 5v14' }],
            ],
          },
        },
        {
          id: 'rename',
          label: 'Rename project',
          description: 'Update the display name.',
          meta: 'Project',
          badge: 'New',
          shortcut: ['F2'],
          icon: 'R',
          keywords: ['edit', 'title'],
        },
        {
          id: 'delete',
          label: 'Delete project',
          danger: true,
          disabled: true,
        },
      ],
    },
  ];

  protected runCommand(item: KuiCommandItem): void {
    this.selectedCommand.set(item.label);
  }
}
```

#### basic-command-palette-example.scss

```scss
.basic-command-palette-example {
  display: grid;
  gap: var(--kui-space-3, 12px);
  justify-items: center;
}

.basic-command-palette-example__selection {
  margin: 0;
  color: var(--kui-color-text-muted);
  font-size: var(--kui-text-sm-size, 13px);
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open | ModelSignal<boolean> | - | Two-way model controlling overlay visibility. |
| groups | readonly KuiCommandGroup[] | - | Command groups rendered in the list. |
| loading | boolean | - | Renders skeleton rows and sets aria-busy. |
| placeholder | string \| undefined | - | Search input placeholder. Undefined when omitted: the text comes from the commandPalette.placeholder message. |
| label | string \| undefined | - | Accessible label for the modal dialog and search input. Defaults to the commandPalette.label message. |
| emptyText | string \| undefined | - | Empty-state title when no command matches. Defaults to the commandPalette.empty message. |
| query | ModelSignal<string> | - | Two-way model for the current search value. |
| selected | OutputEmitterRef<KuiCommandItem> | - | Emits the selected command item. |
| messages | Partial<KuiCommandPaletteMessages> \| undefined | undefined | Per-instance text overrides (placeholder, label, empty, emptyDescription, clearSearch, key hints and the rest). They win over scoped and root messages. |
| KuiCommandItem.id | string | - | Required stable key, unique across every group of one palette. Development builds report empty, whitespace-containing and duplicate ids. |
| KuiCommandItem.icon | string \| undefined | - | Decorative icon as text or a symbol, such as an emoji. |
| KuiCommandItem.glyph | KuiIconGlyph \| undefined | - | Decorative SVG icon as glyph data. It wins over icon. |

## Accessibility

- Uses a CDK overlay with scroll blocking.
- Uses a modal dialog container with CDK focus trap.
- Focus moves to the search input after the overlay has rendered, on every open, including when another control had focus.
- The search input exposes combobox/listbox relationships through `aria-controls` and
  `aria-activedescendant`.
- Arrow keys move the active option, Enter selects it, Escape closes the palette.
- Disabled commands are skipped by keyboard navigation and cannot be selected.

## Playground

Available at /components/command-palette/playground.
