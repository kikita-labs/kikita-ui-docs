import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const RADIO_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'size',
    type: `'xs' | 'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Radio size. Without it: the size set on the parent kui-field, then defaults.radio.size, then the size the field resolves from its own defaults, then the global defaults.size, then md.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Marks the radio invalid outside a kui-field error state. With [formField] the Field state wins.',
  },
  {
    name: 'id',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description:
      'Explicit id override. Inside kui-field only the first radio without its own id takes the id the field label points at.',
  },
  {
    name: 'KuiRadioOptions',
    type: 'interface',
    defaultValue: '-',
    description: 'Shape of defaults.radio: size.',
  },
];
