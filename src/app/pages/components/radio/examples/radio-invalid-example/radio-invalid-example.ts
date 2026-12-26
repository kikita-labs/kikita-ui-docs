import { Component } from '@angular/core';

import { KuiField, KuiRadio, KuiRadioGroup } from '@kikita-labs/ui';

@Component({
  selector: 'app-radio-invalid-example',
  imports: [KuiField, KuiRadio, KuiRadioGroup],
  templateUrl: './radio-invalid-example.html',
  styleUrl: './radio-invalid-example.scss',
})
export class RadioInvalidExample {}
