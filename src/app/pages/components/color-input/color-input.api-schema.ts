import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const COLOR_INPUT_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'kuiColorInput',
    type: 'directive',
    defaultValue: '-',
    description: 'Applies Kikita color-input styling and picker affordances to a native input.',
  },
  {
    name: 'size',
    type: `'xs' | 'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Control height. Without it: the size set on the parent kui-field, then defaults.colorInput.size, then the size the field resolves from its own defaults, then the global defaults.size, then md.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Applies an error border and inherits invalid state from parent kui-field.',
  },
  {
    name: 'id',
    type: 'string | undefined',
    defaultValue: 'field id',
    description: 'Native input id override.',
  },
  {
    name: 'swatchLabel',
    type: 'string | undefined',
    defaultValue: 'colorInput.openPicker message',
    description:
      'Accessible label for the swatch button. Undefined when omitted: the rendered text comes from the colorInput.openPicker message (Open color picker).',
  },
  {
    name: 'presets',
    type: 'readonly (string | KuiColorPreset)[] | undefined',
    defaultValue: 'seeds of the default theme',
    description:
      'Swatches at the end of the picker, as hex or oklch() text or as { value, name }. An empty list hides the row; an unsupported value is skipped. Falls back to defaults.colorInput.presets.',
  },
  {
    name: 'messages',
    type: 'Partial<KuiColorInputMessages> | undefined',
    defaultValue: 'undefined',
    description:
      'Per-instance text overrides (openPicker, pickerLabel, and the other picker labels). They win over scoped and root messages.',
  },
  {
    name: 'KuiColorInputOptions',
    type: 'interface',
    defaultValue: '-',
    description:
      'Shape of defaults.colorInput: size, presets and chevronIcon (takes precedence over defaults.icons.pickerChevron).',
  },
];
