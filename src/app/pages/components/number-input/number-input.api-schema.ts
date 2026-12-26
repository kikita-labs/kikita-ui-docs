import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const NUMBER_INPUT_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'size',
    type: `'xs' | 'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Control height from --kui-control-height-*, the same as kuiInput; the generated buttons scale to match. Without it: the size set on the parent kui-field, then defaults.numberInput.size, then the size the field resolves from its own defaults, then the global defaults.size, then md.',
  },
  {
    name: 'variant',
    type: `'stacked' | 'split' | undefined`,
    defaultValue: 'undefined',
    description:
      'Button layout. split places minus/plus controls on the sides (recommended); stacked stacks compact arrows on the right. Falls back to defaults.numberInput.variant, then split.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Applies an error border. Also inherited automatically from a parent kui-field with an error.',
  },
  {
    name: 'id',
    type: 'string | undefined',
    defaultValue: '-',
    description: 'Id override for the native input. Falls back to the parent kui-field control id.',
  },
  {
    name: 'messages',
    type: 'Partial<KuiNumberInputMessages> | undefined',
    defaultValue: 'undefined',
    description:
      'Per-instance text overrides (decrease, increase). They win over scoped and root messages.',
  },
  {
    name: 'min',
    type: 'string | number',
    defaultValue: '-',
    description:
      'Native HTML attribute placed directly on the input. Decrement stops at this value and its button becomes aria-disabled.',
  },
  {
    name: 'max',
    type: 'string | number',
    defaultValue: '-',
    description:
      'Native HTML attribute placed directly on the input. Increment stops at this value and its button becomes aria-disabled.',
  },
  {
    name: 'step',
    type: 'string | number',
    defaultValue: '1',
    description: 'Native HTML attribute. Amount the generated buttons and arrow keys step by.',
  },
  {
    name: '[(value)] / (valueChange)',
    type: 'number | null',
    defaultValue: '-',
    description:
      'The native value property plus an output that emits the number after every edit and step, null when the field is empty. Use it with a signal; with [formField] or [(ngModel)] the form owns the value. Text that is not a number yet, such as -, is not emitted while typing.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Native HTML attribute. Sets data-kui-disabled on the container and disables both generated buttons.',
  },
  {
    name: 'readonly',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Native HTML attribute. Sets data-kui-readonly on the container and disables both generated buttons.',
  },
  {
    name: '--kui-input-height',
    type: 'CSS custom property',
    defaultValue: '--kui-control-height-md',
    description: 'Shared control height; the -xs, -sm and -lg variants set the other sizes.',
  },
  {
    name: '--kui-input-bg',
    type: 'CSS custom property',
    defaultValue: '--kui-color-surface',
    description: 'Shared control background color.',
  },
  {
    name: '--kui-input-bg-disabled',
    type: 'CSS custom property',
    defaultValue: '--kui-color-surface-sunken',
    description: 'Shared background color used for disabled and readonly states.',
  },
  {
    name: '--kui-number-input-border',
    type: 'CSS custom property',
    defaultValue: '--kui-input-border',
    description: 'Optional number-input border override; falls back to the shared input border.',
  },
  {
    name: '--kui-number-input-divider',
    type: 'CSS custom property',
    defaultValue: '--kui-color-border',
    description: 'Divider color between the buttons and the native input.',
  },
  {
    name: '--kui-number-input-btn-bg',
    type: 'CSS custom property',
    defaultValue: 'transparent',
    description: 'Generated button background in the default state.',
  },
  {
    name: '--kui-number-input-btn-bg-hover',
    type: 'CSS custom property',
    defaultValue: '--kui-color-surface-elevated',
    description: 'Generated button background on hover.',
  },
  {
    name: '--kui-number-input-btn-text',
    type: 'CSS custom property',
    defaultValue: '--kui-color-text-secondary',
    description: 'Generated button icon color.',
  },
  {
    name: 'KuiNumberInputOptions',
    type: 'interface',
    defaultValue: '-',
    description: 'Shape of defaults.numberInput: size and variant.',
  },
];
