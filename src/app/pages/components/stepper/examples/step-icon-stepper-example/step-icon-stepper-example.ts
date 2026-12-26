import { Component, signal } from '@angular/core';

import { KuiIcon, KuiStep, KuiStepIcon, KuiStepper } from '@kikita-labs/ui';

@Component({
  selector: 'app-step-icon-stepper-example',
  imports: [KuiIcon, KuiStep, KuiStepIcon, KuiStepper],
  templateUrl: './step-icon-stepper-example.html',
  styleUrl: './step-icon-stepper-example.scss',
})
export class StepIconStepperExample {
  protected readonly currentIndex = signal(1);
}
