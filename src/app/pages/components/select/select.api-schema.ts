import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const SELECT_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'value',
    type: 'T | readonly T[] | null',
    defaultValue: 'null',
    description: 'Selected value. In multiple mode this is an array.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Disables the native input and prevents opening the dropdown.',
  },
  {
    name: 'readonly',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Prevents opening the dropdown while keeping the field visually enabled.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Validation state set by Signal Forms or direct input binding.',
  },
  {
    name: 'errors',
    type: 'readonly ValidationError[]',
    defaultValue: '[]',
    description: 'Validation errors consumed by kui-field for automatic error text.',
  },
  {
    name: 'touched',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Touched state set by Signal Forms.',
  },
  {
    name: 'id',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description: 'Explicit id override. Inside kui-field, the field id is used when omitted.',
  },
  {
    name: 'multiple',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Enables array values and keeps the dropdown open on option selection.',
  },
  {
    name: 'maxVisibleChips',
    type: 'number | undefined',
    defaultValue: 'undefined',
    description:
      'Maximum selected chips shown before collapsed +N overflow. Falls back to defaults.select.maxVisibleChips, then 3.',
  },
  {
    name: 'multipleDisplay',
    type: `'chips' | 'text' | undefined`,
    defaultValue: 'undefined',
    description:
      'Renders multiple selections as field chips or plain joined text. Falls back to defaults.select.multipleDisplay, then chips.',
  },
  {
    name: 'multipleTextFn',
    type: '(items: readonly T[]) => string',
    defaultValue: 'undefined',
    description: 'Formats native input text when multipleDisplay is text.',
  },
  {
    name: 'kuiLabelFn',
    type: '(item: T) => string',
    defaultValue: 'undefined',
    description: 'Maps selected object values to display text.',
  },
  {
    name: 'compareWith',
    type: '(option: T, selected: T) => boolean',
    defaultValue: '===',
    description:
      'Tells whether an option value and a selected value are the same. Use it for objects that are loaded separately, for example (a, b) => a.id === b.id.',
  },
  {
    name: 'placeholder',
    type: 'string',
    defaultValue: `''`,
    description: 'Placeholder on the readonly input.',
  },
  {
    name: 'messages',
    type: 'Partial<KuiSelectMessages> | undefined',
    defaultValue: 'undefined',
    description:
      'Per-instance text overrides (openOptions, closeOptions, removeItem). They win over scoped and root messages.',
  },
  {
    name: 'clearable',
    type: 'boolean | undefined',
    defaultValue: 'undefined',
    description:
      'Shows a clear button when a value is selected. Resolved as local input, defaults.select.clearable, defaults.field.clearable, then false.',
  },
  {
    name: 'touch',
    type: 'output: void',
    defaultValue: '-',
    description:
      'Emitted when the dropdown closes or focus leaves the control; marks the control touched for Signal Forms.',
  },
  {
    name: 'ng-template[kuiSelectValue]',
    type: 'context: { $implicit: T; label: string; remove: () => void }',
    defaultValue: '-',
    description:
      'Draws the selected value. In multiple mode it replaces the default chip of each visible item, and remove makes the item removable from a native button. In a single select it replaces the visible text and takes no clicks, so do not put controls into it.',
  },
  {
    name: '[kuiOptionGroup]',
    type: 'directive, label: string (required)',
    defaultValue: '-',
    description:
      'Groups the options inside it under a visible label, which is also the accessible name of the group.',
  },
  {
    name: 'KuiSelectOptions',
    type: 'interface',
    defaultValue: '-',
    description:
      'Shape of defaults.select: clearable, multipleDisplay, maxVisibleChips, chevronIcon and clearIcon.',
  },
];
