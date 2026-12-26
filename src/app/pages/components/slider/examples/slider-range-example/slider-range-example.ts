import { Component } from '@angular/core';

import { KuiField, KuiSlider } from '@kikita-labs/ui';

@Component({
  selector: 'app-slider-range-example',
  imports: [KuiField, KuiSlider],
  templateUrl: './slider-range-example.html',
  styleUrl: './slider-range-example.scss',
})
export class SliderRangeExample {
  protected readonly asSpeed = (value: number): string => `${value}x`;
}
