import { Component, signal } from '@angular/core';

import { KuiNumberInput } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-number-input-example',
  imports: [KuiNumberInput],
  templateUrl: './basic-number-input-example.html',
  styleUrl: './basic-number-input-example.scss',
})
export class BasicNumberInputExample {
  protected readonly quantity = signal<number | null>(4);
}
