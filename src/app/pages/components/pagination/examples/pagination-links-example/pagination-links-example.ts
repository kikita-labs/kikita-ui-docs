import { Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

import { KuiPagination } from '@kikita-labs/ui';

@Component({
  selector: 'app-pagination-links-example',
  imports: [KuiPagination],
  templateUrl: './pagination-links-example.html',
  styleUrl: './pagination-links-example.scss',
})
export class PaginationLinksExample {
  private readonly urls = inject(Location);

  protected readonly page = signal(3);
  /** Adds the base href, so the link also works in a new tab. */
  protected readonly pageHref = (page: number): string =>
    this.urls.prepareExternalUrl(`/components/pagination?page=${page}`);
}
