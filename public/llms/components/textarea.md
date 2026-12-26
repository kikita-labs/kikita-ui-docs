# Textarea

> Native multiline input styling with field integration.

- Status: available
- Route: /components/textarea
- Package: @kikita-labs/ui@2.3.0
- Import: KuiTextarea from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/textarea.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-field label="Notes" hint="Internal project note">
  <textarea kuiTextarea rows="4" placeholder="Write a note"></textarea>
</kui-field>
```

## Examples

Rendered at /components/textarea:

### basic-textarea-example

#### basic-textarea-example.html

```html
<div class="basic-textarea-example">
  <kui-field label="Notes" hint="Internal project note">
    <textarea kuiTextarea rows="4" placeholder="Write a note"></textarea>
  </kui-field>
</div>
```

#### basic-textarea-example.ts

```ts
import { Component } from '@angular/core';

import { KuiField, KuiTextarea } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-textarea-example',
  imports: [KuiField, KuiTextarea],
  templateUrl: './basic-textarea-example.html',
  styleUrl: './basic-textarea-example.scss',
})
export class BasicTextareaExample {}
```

#### basic-textarea-example.scss

```scss
.basic-textarea-example {
  display: grid;
  inline-size: min(100%, 360px);
  gap: var(--kui-space-4, 16px);
}
```

### textarea-auto-height-example

#### textarea-auto-height-example.html

```html
<kui-field label="Comment" hint="Type a few lines to see it grow">
  <textarea kuiTextarea class="auto-height"></textarea>
</kui-field>
```

#### textarea-auto-height-example.ts

```ts
import { Component } from '@angular/core';

import { KuiField, KuiTextarea } from '@kikita-labs/ui';

@Component({
  selector: 'app-textarea-auto-height-example',
  imports: [KuiField, KuiTextarea],
  templateUrl: './textarea-auto-height-example.html',
  styleUrl: './textarea-auto-height-example.scss',
})
export class TextareaAutoHeightExample {}
```

#### textarea-auto-height-example.scss

```scss
:host {
  display: block;
  inline-size: min(100%, 360px);
}

.auto-height {
  field-sizing: content;
  min-block-size: 5rem;
  max-block-size: 12rem;
  resize: none;
}
```

### textarea-invalid-example

#### textarea-invalid-example.html

```html
<div class="textarea-invalid-example">
  <kui-field label="Summary" error="Summary must be at least 20 characters" required>
    <textarea kuiTextarea rows="3" placeholder="Describe the change"></textarea>
  </kui-field>

  <kui-field label="Notes" hint="Standalone invalid state outside field error wiring">
    <textarea kuiTextarea invalid rows="3" placeholder="Write a note"></textarea>
  </kui-field>
</div>
```

#### textarea-invalid-example.ts

```ts
import { Component } from '@angular/core';

import { KuiField, KuiTextarea } from '@kikita-labs/ui';

@Component({
  selector: 'app-textarea-invalid-example',
  imports: [KuiField, KuiTextarea],
  templateUrl: './textarea-invalid-example.html',
  styleUrl: './textarea-invalid-example.scss',
})
export class TextareaInvalidExample {}
```

#### textarea-invalid-example.scss

```scss
.textarea-invalid-example {
  display: grid;
  inline-size: min(100%, 360px);
  gap: var(--kui-space-4, 16px);
}
```

### textarea-size-example

#### textarea-size-example.html

```html
<div class="textarea-size-example">
  <label class="textarea-size-example__option">
    <span>Extra small</span>
    <textarea kuiTextarea size="xs" rows="2" placeholder="Extra small"></textarea>
  </label>
  <label class="textarea-size-example__option">
    <span>Small</span>
    <textarea kuiTextarea size="sm" rows="2" placeholder="Small"></textarea>
  </label>
  <label class="textarea-size-example__option">
    <span>Medium</span>
    <textarea kuiTextarea size="md" rows="2" placeholder="Medium (default)"></textarea>
  </label>
  <label class="textarea-size-example__option">
    <span>Large</span>
    <textarea kuiTextarea size="lg" rows="2" placeholder="Large"></textarea>
  </label>
</div>
```

#### textarea-size-example.ts

```ts
import { Component } from '@angular/core';

import { KuiTextarea } from '@kikita-labs/ui';

@Component({
  selector: 'app-textarea-size-example',
  imports: [KuiTextarea],
  templateUrl: './textarea-size-example.html',
  styleUrl: './textarea-size-example.scss',
})
export class TextareaSizeExample {}
```

#### textarea-size-example.scss

```scss
.textarea-size-example {
  display: grid;
  inline-size: min(100%, 360px);
  gap: var(--kui-space-4, 16px);
}

.textarea-size-example__option {
  display: grid;
  gap: var(--kui-space-2, 8px);
  color: var(--kui-color-text-secondary);
  font-size: var(--kui-text-sm-size, 13px);
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| undefined | undefined | Textarea height and spacing. Without it: the size set on the parent kui-field, then defaults.textarea.size, then the size the field resolves from its own defaults, then the global defaults.size, then md. |
| invalid | boolean | false | Marks the textarea invalid outside a kui-field error state. With [formField] the Field state wins. |
| id | string \| undefined | undefined | Explicit id override. Inside kui-field, the field id is used when omitted. |
| KuiTextareaOptions | interface | - | Shape of defaults.textarea: size. |

## Accessibility

Rendered documentation, interactive examples, and the playground live at the HTML route above.

## Playground

Available at /components/textarea/playground.
