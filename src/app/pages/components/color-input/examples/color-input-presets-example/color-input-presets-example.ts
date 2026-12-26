import { Component } from '@angular/core';

import { KuiColorInput, type KuiColorPreset, KuiField } from '@kikita-labs/ui';

@Component({
  selector: 'app-color-input-presets-example',
  imports: [KuiColorInput, KuiField],
  templateUrl: './color-input-presets-example.html',
  styleUrl: './color-input-presets-example.scss',
})
export class ColorInputPresetsExample {
  protected readonly palette: readonly KuiColorPreset[] = [
    { value: '#d92d20', name: 'Urgent' },
    { value: '#f79009', name: 'In review' },
    { value: 'oklch(0.7 0.15 150)', name: 'Done' },
  ];
}
