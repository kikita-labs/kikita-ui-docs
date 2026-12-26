import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const DRAWER_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'kuiDrawer(component, config?)',
    type: '(component: Type<TComponent>, config?: Omit<KuiDrawerConfig, "data">) => (data: TData) => KuiDrawerRef<TResult>',
    defaultValue: '-',
    description:
      'Inject-function factory. Call once per injection context to get a typed opener bound to that component. Each call of the opener returns a KuiDrawerRef.',
  },
  {
    name: 'KuiDrawerHost<TResult, TData>',
    type: 'interface',
    defaultValue: '-',
    description:
      'Contract your drawer component implements. Requires a drawerContext property injected from KUI_DRAWER_CONTEXT.',
  },
  {
    name: 'KUI_DRAWER_CONTEXT',
    type: 'InjectionToken<KuiDrawerContext<TResult, TData>>',
    defaultValue: '-',
    description: 'Injected inside the drawer component to read data and close the drawer.',
  },
  {
    name: 'drawerContext.data',
    type: 'TData',
    defaultValue: '-',
    description: 'Data passed via the opener call, e.g. openDrawer(data).',
  },
  {
    name: 'drawerContext.side',
    type: 'KuiDrawerSide',
    defaultValue: '-',
    description: 'Drawer side resolved from KuiDrawerConfig.side, read-only.',
  },
  {
    name: 'drawerContext.size',
    type: 'KuiDrawerSize',
    defaultValue: '-',
    description: 'Drawer size preset resolved from KuiDrawerConfig.size, read-only.',
  },
  {
    name: 'drawerContext.closable',
    type: 'boolean',
    defaultValue: '-',
    description:
      'Mirrors KuiDrawerConfig.closable. Informational only -- the container renders .kui-drawer-close itself when true.',
  },
  {
    name: 'drawerContext.close(result?)',
    type: '(result?: TResult) => void',
    defaultValue: '-',
    description:
      'Closes the drawer, optionally emitting a typed result to the opener subscription.',
  },
  {
    name: 'KuiDrawerConfig.data',
    type: 'TData',
    defaultValue: 'undefined',
    description:
      'Available on the low-level config type; kuiDrawer() passes feature data through the returned opener function instead.',
  },
  {
    name: 'KuiDrawerConfig.side',
    type: `'right' | 'left' | 'bottom' | 'top'`,
    defaultValue: `'right'`,
    description: 'Edge from which the drawer enters and docks.',
  },
  {
    name: 'KuiDrawerConfig.size',
    type: `'sm' | 'md' | 'lg' | 'full' | 'auto'`,
    defaultValue: `'md'`,
    description:
      "Width for left/right drawers, height for top/bottom drawers. 'auto' sizes to content (min 320px width for left/right, min 200px height for top/bottom).",
  },
  {
    name: 'KuiDrawerConfig.closeOnBackdropClick',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Closes the drawer on backdrop click. Disable for required actions.',
  },
  {
    name: 'KuiDrawerConfig.closeOnEscape',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Closes the drawer on Escape. Disable for required actions.',
  },
  {
    name: 'KuiDrawerConfig.closable',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'Shows the .kui-drawer-close button the container renders automatically, absolutely positioned top-right of the panel.',
  },
  {
    name: 'KuiDrawerConfig.panelClass',
    type: 'string | string[] | undefined',
    defaultValue: 'undefined',
    description:
      'Class or classes for the overlay element around this drawer, for example to set --kui-drawer-* tokens for one drawer. Declare them in a global stylesheet: the overlay is outside your component.',
  },
  {
    name: 'KuiDrawerRef<TResult>',
    type: 'class extends Observable<TResult | undefined>',
    defaultValue: '-',
    description:
      'An open drawer, returned by the opener. Subscribe to it for the result: it emits once when the drawer closes, then completes.',
  },
  {
    name: 'KuiDrawerRef.close(result?)',
    type: '(result?: TResult) => void',
    defaultValue: '-',
    description:
      'Closes the drawer from the place that opened it, with an optional result. Does nothing when it is already closing.',
  },
  {
    name: 'KuiDrawerRef.afterClosed()',
    type: '() => Observable<TResult | undefined>',
    defaultValue: '-',
    description:
      'The same result as a plain observable: emits once when the drawer closes, then completes.',
  },
  {
    name: '.kui-drawer-header / .kui-drawer-title / .kui-drawer-subtitle',
    type: 'CSS classes',
    defaultValue: '-',
    description:
      'Header structure classes. .kui-drawer-title is wired as aria-labelledby automatically when present.',
  },
  {
    name: '.kui-drawer-body / .kui-drawer-footer',
    type: 'CSS classes',
    defaultValue: '-',
    description: 'Scrollable content region and action row classes.',
  },
  {
    name: '--kui-drawer-bg',
    type: 'CSS custom property',
    defaultValue: '-',
    description: 'Panel background color.',
  },
  {
    name: '--kui-drawer-border',
    type: 'CSS custom property',
    defaultValue: '-',
    description: 'Panel border color.',
  },
  {
    name: '--kui-drawer-radius',
    type: 'CSS custom property',
    defaultValue: '-',
    description: 'Panel corner radius.',
  },
  {
    name: '--kui-drawer-backdrop-bg',
    type: 'CSS custom property',
    defaultValue: '-',
    description: 'Backdrop fill color.',
  },
  {
    name: '--kui-drawer-width-sm / -md / -lg',
    type: 'CSS custom properties',
    defaultValue: '-',
    description: 'Width presets used by left/right drawers.',
  },
  {
    name: '--kui-drawer-height-sm / -md / -lg',
    type: 'CSS custom properties',
    defaultValue: '-',
    description: 'Height presets used by top/bottom drawers.',
  },
  {
    name: '--kui-drawer-duration-open / -close',
    type: 'CSS custom properties',
    defaultValue: '-',
    description: 'Enter/exit animation durations.',
  },
  {
    name: 'KuiDrawerOptions / KuiModalSurfaceOptions',
    type: 'interfaces',
    defaultValue: '-',
    description:
      'Shape of defaults.drawer (closable, side, size, closeOnBackdropClick, closeOnEscape, closeIcon), built on the base interface shared with the dialog. Options are read each time a drawer opens.',
  },
];
