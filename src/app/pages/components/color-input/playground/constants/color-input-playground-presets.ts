import { type KuiColorPreset } from '@kikita-labs/ui';

/** Choices of the `presets` control; `theme` keeps the built-in seeds and `none` hides the row. */
export const COLOR_INPUT_PLAYGROUND_PRESETS: Readonly<
  Record<'theme' | 'named colors' | 'none', readonly KuiColorPreset[] | undefined>
> = {
  theme: undefined,
  'named colors': [
    { value: '#d92d20', name: 'Urgent' },
    { value: '#f79009', name: 'In review' },
  ],
  none: [],
};
