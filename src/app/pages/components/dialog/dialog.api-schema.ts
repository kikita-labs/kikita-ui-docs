import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const DIALOG_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'kuiDialog(component, config?)',
    type: '(component: Type<TComponent>, config?: Omit<KuiDialogConfig, "data">) => (data: TData) => KuiDialogRef<TResult>',
    defaultValue: '-',
    description:
      'Inject-function factory. Call once per injection context to get a typed opener bound to that component. Each call of the opener returns a KuiDialogRef.',
  },
  {
    name: 'KuiDialogHost<TResult, TData>',
    type: 'interface',
    defaultValue: '-',
    description:
      'Contract your dialog component implements. Requires a dialogContext property injected from KUI_DIALOG_CONTEXT.',
  },
  {
    name: 'KUI_DIALOG_CONTEXT',
    type: 'InjectionToken<KuiDialogContext<TResult, TData>>',
    defaultValue: '-',
    description: 'Injected inside the dialog component to read data and close the dialog.',
  },
  {
    name: 'dialogContext.data',
    type: 'TData',
    defaultValue: '-',
    description: 'Data passed via the opener call, e.g. openDialog(data).',
  },
  {
    name: 'dialogContext.closable',
    type: 'boolean',
    defaultValue: '-',
    description:
      'Mirrors KuiDialogConfig.closable. Informational only -- the container renders .kui-dialog-close itself when true.',
  },
  {
    name: 'dialogContext.appearance',
    type: 'KuiDialogAppearance',
    defaultValue: '-',
    description: 'Mirrors KuiDialogConfig.appearance, for coloring a custom icon if needed.',
  },
  {
    name: 'dialogContext.close(result?)',
    type: '(result?: TResult) => void',
    defaultValue: '-',
    description:
      'Closes the dialog, optionally emitting a typed result to the opener subscription.',
  },
  {
    name: 'KuiDialogConfig.data',
    type: 'TData',
    defaultValue: 'undefined',
    description:
      'Available on the low-level config type; kuiDialog() passes feature data through the returned opener function instead.',
  },
  {
    name: 'KuiDialogConfig.size',
    type: `'auto' | 'sm' | 'md' | 'lg' | 'fullscreen'`,
    defaultValue: `'md'`,
    description:
      'Panel width preset: auto (min 320px), sm (400px), md (560px), lg (720px), fullscreen (fills the viewport, no border, radius or shadow). Falls back to defaults.dialog.size.',
  },
  {
    name: 'KuiDialogConfig.appearance',
    type: `'default' | 'danger' | 'warning'`,
    defaultValue: `'default'`,
    description:
      'Colors .kui-dialog-icon via a CSS variable. Has no other visual effect. Falls back to defaults.dialog.appearance.',
  },
  {
    name: 'KuiDialogConfig.dismissable',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'Allows Escape and backdrop click to close the dialog. Falls back to defaults.dialog.dismissable.',
  },
  {
    name: 'KuiDialogConfig.closable',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'Shows the .kui-dialog-close button the container renders automatically, absolutely positioned top-right of the panel.',
  },
  {
    name: 'KuiDialogConfig.panelClass',
    type: 'string | string[] | undefined',
    defaultValue: 'undefined',
    description:
      'Class or classes for the overlay element around this dialog, for example to set --kui-dialog-* tokens for one dialog. Declare them in a global stylesheet: the overlay is outside your component.',
  },
  {
    name: 'KuiDialogRef<TResult>',
    type: 'class extends Observable<TResult | undefined>',
    defaultValue: '-',
    description:
      'An open dialog, returned by the opener. Subscribe to it for the result: it emits once when the dialog closes, then completes.',
  },
  {
    name: 'KuiDialogRef.close(result?)',
    type: '(result?: TResult) => void',
    defaultValue: '-',
    description:
      'Closes the dialog from the place that opened it, with an optional result. Does nothing when it is already closing.',
  },
  {
    name: 'KuiDialogRef.afterClosed()',
    type: '() => Observable<TResult | undefined>',
    defaultValue: '-',
    description:
      'The same result as a plain observable: emits once when the dialog closes, then completes.',
  },
  {
    name: 'kuiConfirm()',
    type: '() => (config: KuiConfirmConfig) => KuiDialogRef<boolean>',
    defaultValue: '-',
    description:
      'Inject-function for a pre-built confirmation dialog. No custom component required. The ref emits true when confirmed and also has close().',
  },
  {
    name: 'KuiConfirmConfig.title',
    type: 'string',
    defaultValue: 'required',
    description: 'Header text.',
  },
  {
    name: 'KuiConfirmConfig.message',
    type: 'string | undefined',
    defaultValue: '-',
    description: 'Body text.',
  },
  {
    name: 'KuiConfirmConfig.appearance',
    type: 'KuiDialogAppearance',
    defaultValue: `'default'`,
    description: 'Icon color and button tone.',
  },
  {
    name: 'KuiConfirmConfig.confirmLabel',
    type: 'string | undefined',
    defaultValue: 'dialog.confirm message',
    description: 'Confirm button label. Defaults to the dialog.confirm message (OK).',
  },
  {
    name: 'KuiConfirmConfig.cancelLabel',
    type: 'string | undefined',
    defaultValue: 'dialog.cancel message',
    description: 'Cancel button label. Defaults to the dialog.cancel message (Cancel).',
  },
  {
    name: 'KuiConfirmConfig.onConfirm',
    type: '() => void | boolean | Promise<unknown> | Observable<unknown>',
    defaultValue: 'undefined',
    description:
      'Work to finish before the dialog closes. The dialog waits for the promise, or for the observable to complete, and then closes with true. It stays open when the (last) value is false or the work fails.',
  },
  {
    name: '.kui-dialog-icon',
    type: 'CSS class',
    defaultValue: '-',
    description:
      'Add to an SVG placed before .kui-dialog-title inside .kui-dialog-header. Fixed 20x20px, colored via appearance.',
  },
  {
    name: '--kui-dialog-bg',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-color-surface-elevated)',
    description: 'Panel background color.',
  },
  {
    name: '--kui-dialog-border',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-color-border)',
    description: 'Panel border color.',
  },
  {
    name: '--kui-dialog-radius',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-radius-lg)',
    description: 'Panel corner radius.',
  },
  {
    name: '--kui-dialog-shadow',
    type: 'CSS custom property',
    defaultValue: 'var(--kui-shadow-lg)',
    description: 'Panel elevation shadow.',
  },
  {
    name: '--kui-dialog-backdrop',
    type: 'CSS custom property',
    defaultValue: 'oklch(0 0 0 / 0.5)',
    description: 'Backdrop fill color.',
  },
  {
    name: 'KuiDialogOptions / KuiModalSurfaceOptions',
    type: 'interfaces',
    defaultValue: '-',
    description:
      'Shape of defaults.dialog (closable, size, appearance, dismissable, closeIcon), built on the base interface shared with the drawer. Options are read each time a dialog opens, so an open dialog keeps what it opened with.',
  },
];
