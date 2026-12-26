# Segmented

> Compact single-choice control rendered as adjacent segment buttons.

- Status: available
- Route: /components/segmented
- Package: @kikita-labs/ui@2.2.0
- Import: KuiSegmented from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.2.0/docs/segmented.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-segmented [(value)]="view">
  <button kuiSegment value="list">List</button>
  <button kuiSegment value="grid">Grid</button>
  <button kuiSegment value="calendar">Calendar</button>
</kui-segmented>
```

### Sizes

```html
<kui-segmented size="sm" [(value)]="view">...</kui-segmented>
```

### Signal Forms

`kui-segmented` implements `FormValueControl<string>`, so it takes `[formField]` directly
(it is not a native element, so `[formField]` goes on `kui-segmented` itself, not on `kui-field`):

```html
<kui-field label="View">
  <kui-segmented [formField]="myForm.view">
    <button kuiSegment value="list">List</button>
    <button kuiSegment value="grid">Grid</button>
  </kui-segmented>
</kui-field>
```

## Examples

Rendered at /components/segmented:

### basic-segmented-example

#### basic-segmented-example.html

```html
<div class="basic-segmented-example">
  <kui-segmented [(value)]="view" aria-label="Project view">
    <button kuiSegment value="list">List</button>
    <button kuiSegment value="board">Board</button>
    <button kuiSegment value="timeline">Timeline</button>
  </kui-segmented>

  <p>Selected view: {{ view() }}</p>
</div>
```

#### basic-segmented-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiSegment, KuiSegmented } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-segmented-example',
  imports: [KuiSegment, KuiSegmented],
  templateUrl: './basic-segmented-example.html',
  styleUrl: './basic-segmented-example.scss',
})
export class BasicSegmentedExample {
  protected readonly view = signal('list');
}
```

#### basic-segmented-example.scss

```scss
.basic-segmented-example {
  display: grid;
  gap: var(--kui-space-3, 12px);
  justify-items: center;
}

.basic-segmented-example p {
  margin: 0;
  color: var(--kui-color-text-muted);
  font-size: var(--kui-font-size-sm);
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| [(value)] | string | '' | Selected segment value. Implements FormValueControl for [formField] integration, or bind directly for standalone use. |
| [(selected)] | string | '' | Deprecated alias for value, kept in sync with it. Use value instead; planned for removal in 3.0. |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| undefined | undefined | Control height and spacing for the whole segmented group. Falls back to defaults.segmented.size, then the global defaults.size, then md. |
| disabled | boolean | false | Disables every segment. Set by [formField] or directly. |
| invalid | boolean | false | Marks the control as having validation errors. Set by [formField]. |
| errors | readonly WithOptionalFieldTree<ValidationError>[] | [] | Current validation errors. Set by [formField]. |
| touched | boolean | false | Whether the control has been touched. Set by [formField]. |
| (touch) | void | - | Emitted whenever an enabled segment is selected, including one that was already selected; marks the control as touched in the form system. Focus and blur alone do not emit it. |
| button[kuiSegment].value | string | '' | Value emitted when the segment is selected. |
| button[kuiSegment].disabled | boolean | false | Disables one segment and removes it from keyboard selection. |
| focus(options?) | (options?: FocusOptions) => void | - | Focuses the selected segment, or the first enabled one when nothing is selected, so Signal Forms focusBoundControl() reaches the control. Does nothing while every segment is disabled. |
| required | - | - | Not available: a segmented control always shows one active segment, so it exposes no required state. |
| KuiSegmentedOptions | interface | - | Shape of defaults.segmented: size. |

## Accessibility

- `role="radiogroup"` on `kui-segmented`
- Inside `kui-field` the group takes the label as its name and the hint and error as its description;
  an `aria-label` or `aria-labelledby` of its own wins. Outside a field, set `aria-label`
- `role="radio"` and `aria-checked` on each segment
- Roving `tabindex`

## Playground

Available at /components/segmented/playground.
