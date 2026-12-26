import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const TOAST_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'title',
    type: 'string',
    defaultValue: '-',
    description: 'Required headline text passed to open().',
  },
  {
    name: 'message',
    type: 'string | undefined',
    defaultValue: '-',
    description: 'Optional supporting text below the title.',
  },
  {
    name: 'template',
    type: 'TemplateRef<KuiToastTemplateContext> | undefined',
    defaultValue: '-',
    description:
      'Content shown in place of message. The title, icon, action and close button stay.',
  },
  {
    name: 'appearance',
    type: `'neutral' | 'success' | 'warning' | 'danger' | 'info'`,
    defaultValue: `'neutral'`,
    description:
      'Visual intent. Controls the accent bar and icon color; neutral renders no icon unless icon is set.',
  },
  {
    name: 'actionLabel',
    type: 'string | undefined',
    defaultValue: '-',
    description:
      'Label for the inline action button. Clicking it emits on KuiToastRef.action$ and closes the toast.',
  },
  {
    name: 'duration',
    type: 'number',
    defaultValue: '5000',
    description:
      'Auto-dismiss delay in ms; Infinity keeps the toast open. Ignored when persistent is true. App-wide default overridable via defaults.toast.',
  },
  {
    name: 'persistent',
    type: 'boolean | Signal<boolean>',
    defaultValue: 'false',
    description:
      'Keeps the toast open until it is closed explicitly. A signal can start or pause the auto-dismiss timer reactively.',
  },
  {
    name: 'closable',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Shows the close button. App-wide default overridable via defaults.toast.',
  },
  {
    name: 'icon',
    type: 'KuiIconGlyph | undefined',
    defaultValue: '-',
    description:
      'Icon of this toast in place of the icon of its appearance; also shown for neutral. Hidden by showIcon: false.',
  },
  {
    name: 'showIcon',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Shows the icon. App-wide default overridable via defaults.toast.',
  },
  {
    name: 'showProgress',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Shows a progress bar tracking time until auto-dismiss. App-wide default overridable via defaults.toast.',
  },
  {
    name: 'kuiToast()',
    type: '() => KuiToast',
    defaultValue: '-',
    description:
      'Inject-function returning a reusable opener bound to the current injector scope. Call once per component; prefer over injecting KuiToast directly.',
  },
  {
    name: 'KuiToast.open(config)',
    type: '(config: KuiToastConfig) => KuiToastRef',
    defaultValue: '-',
    description: 'Shows a toast notification and returns a ref for programmatic control.',
  },
  {
    name: 'KuiToast.setPosition(position)',
    type: '(position: KuiToastPosition) => void',
    defaultValue: '-',
    description:
      'Changes the shared toast region position at runtime. Intended for interactive demos; prefer defaults.toast for app-level configuration.',
  },
  {
    name: 'KuiToastRef.close()',
    type: '() => void',
    defaultValue: '-',
    description: 'Closes this toast programmatically and plays the exit animation.',
  },
  {
    name: 'KuiToastRef.id',
    type: 'number',
    defaultValue: '-',
    description: 'Stable identifier for this toast within its owning toast service.',
  },
  {
    name: 'KuiToastRef.update(config)',
    type: '(config: Partial<KuiToastConfig>) => void',
    defaultValue: '-',
    description: 'Updates this toast in place and re-evaluates its auto-dismiss timer.',
  },
  {
    name: 'KuiToastRef.closed$',
    type: 'Observable<void>',
    defaultValue: '-',
    description: 'Emits once after the close animation finishes, then completes.',
  },
  {
    name: 'KuiToastRef.action$',
    type: 'Observable<void>',
    defaultValue: '-',
    description:
      'Emits once when the action button is clicked, then completes, and the toast closes. A handler that calls update() right away keeps the toast open and action$ active.',
  },
  {
    name: 'KuiToastTemplateContext',
    type: 'interface',
    defaultValue: '-',
    description:
      'Context of template: $implicit is the KuiToastRef of the toast, for example to close it from a link (let-toast).',
  },
  {
    name: 'KuiToast.dismiss(id)',
    type: '(id: number) => void',
    defaultValue: '-',
    description: 'Dismisses one toast created by this service using its stable reference id.',
  },
  {
    name: 'KuiToast.dismissAll()',
    type: '() => void',
    defaultValue: '-',
    description: 'Dismisses all active toasts created by this service.',
  },
  {
    name: 'provideKuiDefaults({ toast })',
    type: '(defaults: KuiComponentDefaults) => Provider',
    defaultValue: '-',
    description:
      'App or route-level provider for toast defaults: position, duration, maxVisible, showProgress, closable, showIcon and closeIcon.',
  },
  {
    name: 'position',
    type: `'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'`,
    defaultValue: `'bottom-center'`,
    description:
      'Global region position. Set app-wide via defaults.toast, or at runtime via KuiToast.setPosition for demos.',
  },
  {
    name: 'maxVisible',
    type: 'number',
    defaultValue: '3',
    description:
      'Max simultaneous toasts, set via defaults.toast. The oldest visible toast is evicted when exceeded. It follows runtime changes of the default.',
  },
  {
    name: 'KuiToastOptions',
    type: 'interface',
    defaultValue: '-',
    description:
      'Shape of defaults.toast: position, duration, maxVisible, showProgress, closable, showIcon and closeIcon.',
  },
  {
    name: 'provideKuiToastOptions(options)',
    type: '(opts: KuiToastOptions) => Provider[]',
    defaultValue: '-',
    description: 'Deprecated, removed in 3.0. Use provideKuiDefaults({ toast }).',
  },
];
