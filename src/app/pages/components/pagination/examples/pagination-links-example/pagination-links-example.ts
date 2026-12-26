import { Component, signal } from '@angular/core';

import { KuiPagination } from '@kikita-labs/ui';

@Component({
  selector: 'app-pagination-links-example',
  imports: [KuiPagination],
  templateUrl: './pagination-links-example.html',
  styleUrl: './pagination-links-example.scss',
})
export class PaginationLinksExample {
  protected readonly page = signal(3);
  protected readonly pageHref = (page: number): string => `/components/pagination?page=${page}`;
}
