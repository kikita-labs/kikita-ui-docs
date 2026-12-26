import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const SLIDER_API_ROWS: readonly ApiTableRow[] = [
  {
    name: 'kuiSlider',
    type: 'directive',
    description:
      'Selector input[type=range][kuiSlider]. Applies Kikita UI slider styling and behavior to a native range input.',
  },
  {
    name: 'color',
    type: `'primary' | 'success' | 'danger' | 'neutral' | undefined`,
    defaultValue: 'undefined',
    description:
      'Semantic color applied to the generated slider fill and thumb. Falls back to defaults.slider.color, then primary.',
  },
  {
    name: 'size',
    type: `'sm' | 'md' | 'lg' | undefined`,
    defaultValue: 'undefined',
    description:
      'Visual size of the generated slider control. Falls back to defaults.slider.size, then the global defaults.size when the slider supports it, then md.',
  },
  {
    name: 'minLabel',
    type: 'string',
    defaultValue: `''`,
    description: 'Optional label rendered below the minimum side of the track.',
  },
  {
    name: 'maxLabel',
    type: 'string',
    defaultValue: `''`,
    description: 'Optional label rendered below the maximum side of the track.',
  },
  {
    name: 'formatValue',
    type: '((value: number) => string) | undefined',
    defaultValue: 'undefined',
    description:
      'Text of a value for the tooltip and aria-valuetext, for example with a unit or a currency. Without it the tooltip shows the plain number.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Disables the native input and mirrors the state on the generated slider wrapper.',
  },
  {
    name: 'invalid',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Applies invalid styling outside a kui-field error state.',
  },
  {
    name: 'id',
    type: 'string | undefined',
    description: 'Explicit native input id. Falls back to the parent kui-field control id.',
  },
  {
    name: '[(value)] / (valueChange)',
    type: 'number',
    defaultValue: '-',
    description:
      'The native value property plus an output that emits the number the user sets. Use it with a signal; with [formField] or [(ngModel)] the form owns the value.',
  },
  {
    name: 'min / max / step / value',
    type: 'native attributes',
    description:
      'Native range input attributes. kuiSlider reads them directly; use them (or Signal Forms min/max validators) instead of a directive input.',
  },
  {
    name: 'kuiTooltip',
    type: 'string',
    defaultValue: '-',
    description:
      'When set to a non-empty string on the same host, the static tooltip text wins over the default value tooltip. Otherwise kuiSlider shows the current value on hover, on keyboard focus and while adjusting with the keyboard.',
  },
  {
    name: '[formField]',
    type: 'FieldTree<number> (from @angular/forms/signals)',
    description:
      'Angular Signal Forms binding. Owns native value, disabled, and validation state; kuiSlider keeps the generated track and thumb visuals in sync. Do not add native min/max alongside formField; use the min(...) and max(...) schema validators instead.',
  },
  {
    name: 'KuiSliderOptions',
    type: 'interface',
    defaultValue: '-',
    description: 'Shape of defaults.slider: size and color.',
  },
];
