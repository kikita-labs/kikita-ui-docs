import { Component, type TemplateRef, viewChild } from '@angular/core';

import {
  KuiButton,
  KuiIcon,
  KuiIconButton,
  kuiMediaViewer,
  type KuiMediaViewerActionsContext,
  type KuiMediaViewerItem,
} from '@kikita-labs/ui';

function photoSource(label: string, color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="${color}"/><text x="600" y="420" font-size="96" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

@Component({
  selector: 'app-media-viewer-actions-example',
  imports: [KuiButton, KuiIcon, KuiIconButton],
  templateUrl: './media-viewer-actions-example.html',
  styleUrl: './media-viewer-actions-example.scss',
})
export class MediaViewerActionsExample {
  private readonly photos: readonly KuiMediaViewerItem[] = [
    { id: 'sunset', src: photoSource('Sunset', '#f59e0b'), alt: 'Sunset over the bay' },
    { id: 'skyline', src: photoSource('Skyline', '#6366f1'), alt: 'City skyline at night' },
  ];
  private readonly photoActions =
    viewChild.required<TemplateRef<KuiMediaViewerActionsContext>>('photoActions');
  private readonly openViewer = kuiMediaViewer();

  protected open(): void {
    this.openViewer({ items: this.photos, actions: this.photoActions() });
  }
}
