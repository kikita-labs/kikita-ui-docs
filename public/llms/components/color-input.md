# Color Input

> Color value input.

- Status: available
- Route: /components/color-input
- Package: @kikita-labs/ui@2.2.0
- Import: KuiColorInput from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.2.0/docs/color-input.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-field label="Primary seed" hint="Hex or oklch().">
  <input kuiColorInput value="#5b4fe0" />
</kui-field>
```

OKLCH values are accepted as text seed values:

```html
<kui-field label="Primary seed">
  <input kuiColorInput value="oklch(0.52 0.25 285)" />
</kui-field>
```

The value may be a hex color as well:

```html
<kui-field label="Danger seed">
  <input kuiColorInput value="#e0002a" />
</kui-field>
```

## Examples

Rendered at /components/color-input:

### basic-color-input-example

#### basic-color-input-example.html

```html
<div class="basic-color-input-example">
  <kui-field label="Primary seed" hint="Hex and OKLCH values are supported.">
    <input
      kuiColorInput
      value="#5b4fe0"
      autocomplete="off"
      swatchLabel="Open primary seed color picker"
    />
  </kui-field>
</div>
```

#### basic-color-input-example.ts

```ts
import { Component } from '@angular/core';

import { KuiColorInput, KuiField } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-color-input-example',
  imports: [KuiColorInput, KuiField],
  templateUrl: './basic-color-input-example.html',
  styleUrl: './basic-color-input-example.scss',
})
export class BasicColorInputExample {}
```

#### basic-color-input-example.scss

```scss
.basic-color-input-example {
  display: grid;
  max-width: 28rem;
  min-width: 0;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| kuiColorInput | directive | - | Applies Kikita color-input styling and picker affordances to a native input. |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| undefined | undefined | Control height. Without it: the size set on the parent kui-field, then defaults.colorInput.size, then the size the field resolves from its own defaults, then the global defaults.size, then md. |
| invalid | boolean | false | Applies an error border and inherits invalid state from parent kui-field. |
| id | string \| undefined | field id | Native input id override. |
| swatchLabel | string \| undefined | colorInput.openPicker message | Accessible label for the swatch button. Undefined when omitted: the rendered text comes from the colorInput.openPicker message (Open color picker). |
| messages | Partial<KuiColorInputMessages> \| undefined | undefined | Per-instance text overrides (openPicker, pickerLabel, and the other picker labels). They win over scoped and root messages. |
| KuiColorInputOptions | interface | - | Shape of defaults.colorInput: size and chevronIcon (takes precedence over defaults.icons.pickerChevron). |

## Accessibility

- The control uses a native text input for editable value semantics.
- The swatch is a native button with an accessible name containing the current
  value.
- The chevron is a native button and rotates while the picker is open.
- The 2D surface exposes slider semantics and supports arrow-key changes.
- The hue control is a native range input.
- The swatch focus ring is visible and does not shift layout.
- Invalid state is exposed through `aria-invalid`.
- Place the input inside `kui-field` for label and description wiring.

## Playground

Available at /components/color-input/playground.
