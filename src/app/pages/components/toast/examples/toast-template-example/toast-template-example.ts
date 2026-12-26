import { Component, type TemplateRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  KuiButton,
  type KuiIconGlyph,
  KuiLink,
  kuiToast,
  type KuiToastTemplateContext,
} from '@kikita-labs/ui';

const FILE_ICON: KuiIconGlyph = {
  node: [
    ['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }],
    ['path', { d: 'M14 2v6h6' }],
  ],
};

@Component({
  selector: 'app-toast-template-example',
  imports: [KuiButton, KuiLink, RouterLink],
  templateUrl: './toast-template-example.html',
})
export class ToastTemplateExample {
  private readonly toast = kuiToast();
  private readonly exported = viewChild.required<TemplateRef<KuiToastTemplateContext>>('exported');

  protected exportReport(): void {
    this.toast.open({
      title: 'Export finished',
      template: this.exported(),
      icon: FILE_ICON,
    });
  }
}
