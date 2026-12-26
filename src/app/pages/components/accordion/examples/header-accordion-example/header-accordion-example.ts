import { Component } from '@angular/core';

import { KuiAccordion, KuiAccordionHeader, KuiAccordionItem, KuiBadge } from '@kikita-labs/ui';

@Component({
  selector: 'app-header-accordion-example',
  imports: [KuiAccordion, KuiAccordionHeader, KuiAccordionItem, KuiBadge],
  templateUrl: './header-accordion-example.html',
  styleUrl: './header-accordion-example.scss',
})
export class HeaderAccordionExample {}
