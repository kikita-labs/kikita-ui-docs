# File Upload

> Controlled file picker.

- Status: available
- Route: /components/file-upload
- Package: @kikita-labs/ui@2.3.0
- Import: KuiFileUpload from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/file-upload.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-file-upload
  acceptLabel="PNG, JPG up to 10 MB"
  [accept]="['image/png', 'image/jpeg']"
  [maxSize]="10 * 1024 * 1024"
  [maxCount]="5"
  [(files)]="files"
  (retry)="onRetry($event)"
/>
```

```ts
protected readonly files = signal<KuiUploadFile[]>([]);

protected onRetry(entry: KuiUploadFile): void {
  this.startUpload(entry);
}

private startUpload(entry: KuiUploadFile): void {
  this.files.update((list) =>
    list.map((f) => (f.id === entry.id ? { ...f, status: 'uploading', progress: 0 } : f)),
  );

  // Drive `entry.file` through your own transport, updating `progress` as it
  // advances and setting `status` to 'success' or 'error' (with `errorMsg`)
  // when it settles.
}
```

A newly picked or dropped file lands in the model as `pending`; wire a
`files` effect (or watch `filesChange` via two-way binding) to notice new
`pending` entries and call `startUpload` on them the same way `onRetry` does.

## Examples

Rendered at /components/file-upload:

### basic-file-upload-example

#### basic-file-upload-example.html

```html
<div class="basic-file-upload-example">
  <kui-file-upload
    acceptLabel="PNG, JPG, or PDF up to 10 MB"
    [accept]="['image/png', 'image/jpeg', 'application/pdf']"
    [maxSize]="10 * 1024 * 1024"
    [maxCount]="3"
    [(files)]="files"
    (retry)="handleRetry($event)"
  />
</div>
```

#### basic-file-upload-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiFileUpload, type KuiUploadFile } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-file-upload-example',
  imports: [KuiFileUpload],
  templateUrl: './basic-file-upload-example.html',
  styleUrl: './basic-file-upload-example.scss',
})
export class BasicFileUploadExample {
  protected readonly files = signal<readonly KuiUploadFile[]>([]);

  protected handleRetry(file: KuiUploadFile): void {
    this.files.update((files) =>
      files.map((entry) =>
        entry.id === file.id ? { ...entry, status: 'pending', progress: 0 } : entry,
      ),
    );
  }
}
```

#### basic-file-upload-example.scss

```scss
.basic-file-upload-example {
  display: grid;
  min-width: 0;
  max-width: 32rem;
}
```

### file-upload-item-example

#### file-upload-item-example.html

```html
<div class="file-upload-item-example">
  <kui-file-upload variant="compact" [(files)]="files" (retry)="handleRetry($event)">
    <ng-template kuiFileUploadItem let-file let-remove="remove" let-retry="retry">
      <span>{{ file.name }}</span>
      @if (file.status === 'error') {
        <button
          kuiButton
          type="button"
          size="sm"
          shape="outline"
          [attr.aria-label]="'Retry ' + file.name"
          (click)="retry()"
        >
          Retry
        </button>
      } @else {
        <input
          kuiInput
          class="caption"
          size="sm"
          placeholder="Caption"
          [attr.aria-label]="'Caption of ' + file.name"
        />
      }
      <button
        kuiButton
        type="button"
        size="sm"
        shape="ghost"
        [attr.aria-label]="'Remove ' + file.name"
        (click)="remove()"
      >
        Remove
      </button>
    </ng-template>
  </kui-file-upload>
</div>
```

#### file-upload-item-example.ts

```ts
import { Component, signal } from '@angular/core';

import {
  KuiButton,
  KuiFileUpload,
  KuiFileUploadItem,
  KuiInput,
  type KuiUploadFile,
} from '@kikita-labs/ui';

@Component({
  selector: 'app-file-upload-item-example',
  imports: [KuiButton, KuiFileUpload, KuiFileUploadItem, KuiInput],
  templateUrl: './file-upload-item-example.html',
  styleUrl: './file-upload-item-example.scss',
})
export class FileUploadItemExample {
  protected readonly files = signal<readonly KuiUploadFile[]>([
    this.entry('plan.pdf', 'success'),
    this.entry('notes.txt', 'error'),
  ]);

  protected handleRetry(file: KuiUploadFile): void {
    this.files.update((files) =>
      files.map((entry) => (entry.id === file.id ? { ...entry, status: 'pending' } : entry)),
    );
  }

  private entry(name: string, status: KuiUploadFile['status']): KuiUploadFile {
    const file = new File(['Example'], name);

    return { id: name, file, name, size: file.size, type: file.type, status };
  }
}
```

#### file-upload-item-example.scss

```scss
.file-upload-item-example {
  display: grid;
  min-width: 0;
  max-width: 32rem;
}

.caption {
  flex: 1;
  min-inline-size: 0;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | 'dropzone' \| 'compact' | 'dropzone' | Renders the full drag-and-drop zone or a compact attach button. |
| mode | 'single' \| 'multiple' | 'multiple' | Controls whether a new selection replaces or appends to the file list. |
| accept | readonly string[] \| undefined | undefined | Allowed files by the rules of the native accept attribute: MIME types (image/png), wildcards (image/*) and extensions (.pdf). Omit it to accept any file type. |
| acceptLabel | string \| undefined | undefined | Human-readable format and limit hint shown near the picker. |
| maxSize | number \| undefined | undefined | Maximum file size in bytes. |
| maxCount | number \| undefined | undefined | Maximum number of files in multiple mode. |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| undefined | undefined | Controls row height, thumbnail scale, and trigger density; only sm, md and lg have their own styling. Falls back to defaults.fileUpload.size, then the global defaults.size, then md. |
| disabled | boolean | false | Stops drag, click, and keyboard file-picking interactions. |
| [(files)] | readonly KuiUploadFile[] | [] | Controlled file list. Consumers own upload status and progress after picking. |
| (retry) | KuiUploadFile | - | Emits when an errored item retry action is activated. |
| (rejected) | readonly KuiFileRejection[] | - | Emits the files of one pick or drop that broke accept, maxSize or maxCount. |
| KuiFileRejection.reason | 'type' \| 'size' \| 'count' | - | The limit the native file of the entry broke. type and size files stay in the list as errors; count files (over maxCount, or more than one in single mode) are not added. |
| KuiUploadFile.status | 'pending' \| 'uploading' \| 'success' \| 'error' | - | Per-file state written by the component initially and then by the consumer. |
| messages | Partial<KuiFileUploadMessages> \| undefined | undefined | Per-instance text overrides: prompt, buttons, statuses and errors. Sizes and percentages are formatted with the locale (2.5 MB, 340 kB). They win over scoped and root messages. |
| KuiUploadFile.errorKind | 'type' \| 'size' | - | Set by the component when client-side validation rejects a file; the displayed text then follows the active messages. Omit it for errors you set yourself. |
| ng-template[kuiFileUploadItem] | context: { $implicit: KuiUploadFile; previewUrl: string \| null; remove: () => void; retry: () => void } | - | Draws the content of every file row in place of the name, size, progress, error text and remove button. previewUrl is an object URL of an image file, which the component revokes. The row keeps its border, focus and keys. |
| KuiFileUploadOptions | interface | - | Shape of defaults.fileUpload: size, variant, mode and removeIcon (takes precedence over defaults.icons.remove). |

## Accessibility

The visible dropzone/button controls a visually hidden native
`<input type="file">` — drag-and-drop is never the only way to select a
file. The native input is `aria-hidden` and out of the tab order; the dropzone
(or the compact "Attach file" button) is the control. The dropzone is
`role="button"` with an `aria-label` made of the `dropzoneLabel` message, the visible prompt and
`acceptLabel` when set, so voice control finds it by the text on screen. The
small "Choose file" label inside it is presentational (`aria-hidden`), not a
second button, so a click on it reaches the dropzone and no interactive control
is nested inside another. Upload progress reuses `kui-progress`
(`role="progressbar"`, `aria-valuenow`) with an
`aria-label="Uploading {name}"`. The file list is wrapped in
`aria-live="polite"` so additions/removals are announced, and the
`maxCount` form error is its own `aria-live="polite"` region. The remove
button has `aria-label="Remove {name}"`.

Inside `kui-field` the component is a `role="group"` named by the field label, and the dropzone or
button is described by the hint and error.

The errored-item Retry control is a native `button[kuiLink]` with caption
typography and an always-visible underline. It remains an action: it has
`type="button"`, does not navigate or submit a surrounding form, and emits the
same `retry` payload for the consumer-owned upload restart.

With `kuiFileUploadItem` the content is yours: keep the file name in it, because the row has no other
text, and give every control a name that contains the file. The list is a polite live region, so text
that changes often inside a row, such as a percentage, is announced on each change; use `kui-progress` for it.

## Playground

Available at /components/file-upload/playground.
