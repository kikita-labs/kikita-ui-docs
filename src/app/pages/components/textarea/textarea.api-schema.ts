import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const TEXTAREA_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'size',
    type: `'xs' | 'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Textarea height and spacing. Without it: the size set on the parent kui-field, then defaults.textarea.size, then the size the field resolves from its own defaults, then the global defaults.size, then md.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Marks the textarea invalid outside a kui-field error state. With [formField] the Field state wins.',
  },
  {
    name: 'id',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description: 'Explicit id override. Inside kui-field, the field id is used when omitted.',
  },
  {
    name: 'KuiTextareaOptions',
    type: 'interface',
    defaultValue: '-',
    description: 'Shape of defaults.textarea: size.',
  },
];
