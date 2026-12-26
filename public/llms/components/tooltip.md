# Tooltip

> Hover and focus hint.

- Status: available
- Route: /components/tooltip
- Package: @kikita-labs/ui@2.3.0
- Import: KuiTooltip from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/tooltip.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<button kuiButton [kuiTooltip]="'Save changes'">Save</button>

<button kuiButton [kuiTooltip]="'Delete item'" placement="bottom">Delete</button>
```

The tooltip text is passed as the directive binding value. Empty or whitespace-only strings are ignored, and no tooltip is rendered. `auto` is the default trigger: it uses hover/focus for mouse input and tap for touch input while keeping the tooltip surface and `role="tooltip"`.

Pass a template instead of a string for line breaks, bold text or `<kbd>`:

```html
<button kuiButton [kuiTooltip]="shortcut">Search</button>

<ng-template #shortcut>
  <strong>Search everywhere</strong><br />
  Press <kbd>Ctrl K</kbd>
</ng-template>
```

The template keeps everything else: `role="tooltip"`, `aria-describedby`, the delay, the placement and
the trigger modes. A screen reader reads it as one flat text, so it must make sense without its
markup and must not contain links, buttons or fields. It is shown even when it renders nothing; bind
an empty string to turn the tooltip off.

For short, non-interactive information triggers, keep the tooltip surface and opt into adaptive tap behavior:

```html
<button
  kuiIconButton
  type="button"
  aria-label="Billing information"
  triggerType="auto"
  [kuiTooltip]="'Your plan renews automatically on the date shown here.'"
>
  <kui-icon name="info" />
</button>
```

Configure the default at application or component scope. The local `triggerType` input takes precedence over the provider:

```ts
// app.config.ts
providers: [
  provideKikitaUi({ defaults: { tooltip: { triggerType: KuiTooltipTriggerType.Auto } } }),
];

// A component or route subtree
providers: [provideKuiDefaults({ tooltip: { triggerType: KuiTooltipTriggerType.Hover } })];
```

Use `providers` when the default should apply to the component's subtree and projected content.
Use `viewProviders` when it should apply only to the component's own view. A nested level merges with
the parent per property, so it can change `triggerType` without resetting other tooltip defaults.

## Examples

Rendered at /components/tooltip:

### basic-tooltip-example

#### basic-tooltip-example.html

```html
<div class="basic-tooltip-example">
  <button kuiButton type="button" [kuiTooltip]="'Save the current draft'">Save</button>
  <button
    kuiButton
    type="button"
    shape="soft"
    [kuiTooltip]="'Open advanced settings'"
    placement="bottom"
  >
    Settings
  </button>
</div>
```

#### basic-tooltip-example.ts

```ts
import { Component } from '@angular/core';

import { KuiButton, KuiTooltip } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-tooltip-example',
  imports: [KuiButton, KuiTooltip],
  templateUrl: './basic-tooltip-example.html',
  styleUrl: './basic-tooltip-example.scss',
})
export class BasicTooltipExample {}
```

#### basic-tooltip-example.scss

```scss
.basic-tooltip-example {
  display: flex;
  justify-content: center;
  gap: var(--kui-space-3, 12px);
  flex-wrap: wrap;
}
```

### template-tooltip-example

#### template-tooltip-example.html

```html
<button kuiButton type="button" [kuiTooltip]="shortcut">Search</button>

<ng-template #shortcut>
  <strong>Search everywhere</strong><br />
  Press <kbd>Ctrl K</kbd>
</ng-template>
```

#### template-tooltip-example.ts

```ts
import { Component } from '@angular/core';

import { KuiButton, KuiTooltip } from '@kikita-labs/ui';

@Component({
  selector: 'app-template-tooltip-example',
  imports: [KuiButton, KuiTooltip],
  templateUrl: './template-tooltip-example.html',
})
export class TemplateTooltipExample {}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| [kuiTooltip] | string \| TemplateRef<void> | '' | Tooltip text, or a template with non-interactive content. Empty or whitespace-only text does not render a tooltip; a template always does. |
| placement | 'top' \| 'bottom' \| 'left' \| 'right' \| undefined | undefined | Preferred placement relative to the trigger (defaults.tooltip.placement, then top). The tooltip moves to the opposite side when the preferred one does not fit into the viewport. |
| offset | number \| undefined | undefined | Gap in px between the trigger and the tooltip. Falls back to defaults.tooltip.offset, then 6. A static numeric string is coerced. |
| showDelay | number \| undefined | undefined | Time in ms the pointer rests on the trigger before the tooltip shows. Falls back to defaults.tooltip.showDelay, then 0. Keyboard focus and a tap show it at once. |
| triggerType | 'auto' \| 'hover' \| 'click' \| 'none' \| undefined | undefined | Local interaction override. auto uses hover/focus for mouse input and tap for touch input. |
| KuiTooltipTriggerType | enum: Auto \| Hover \| Click \| None | Auto | Enum values accepted by triggerType and tooltip provider options. |
| KuiTooltipOptions | interface | - | Shape of defaults.tooltip: triggerType, placement, offset and showDelay, for app-wide and scoped tooltip defaults. |
| provideKuiDefaults({ tooltip }) | (defaults: KuiComponentDefaults) => Provider | - | Provides merged tooltip defaults for a component or route subtree; a local input wins and each level merges with its parent per property. |
| provideKikitaUi({ defaults: { tooltip } }) | KikitaUiOptions.defaults?: KuiComponentDefaults | - | Sets the root tooltip defaults through the main Kikita UI provider. |
| role | 'tooltip' | 'tooltip' | The floating element is exposed as a tooltip while it exists. |
| aria-describedby | string \| null | null | The tooltip id is added only while the tooltip is visible. Ids you write in the template stay in place. |
| CSS variables | --kui-tooltip-* | - | Controls padding, radius, colors, and shadow through documented tooltip tokens. |
| kuiProvideTooltipOptions(options) | (opts: KuiTooltipOptions) => Provider[] | - | Deprecated, removed in 3.0. Use provideKuiDefaults({ tooltip }). |

## Accessibility

- Use a native interactive element, normally a `<button>`, for an information trigger.
- Keep tooltip content short, supplemental, and non-interactive, also in a template: focus cannot reach it, and the description of the trigger holds only its text.
- The trigger receives `aria-describedby` only while the tooltip is rendered.
- Tap-open tooltips remain available until the user taps again, moves focus outside, taps outside, or presses Escape.

## Playground

Available at /components/tooltip/playground.
