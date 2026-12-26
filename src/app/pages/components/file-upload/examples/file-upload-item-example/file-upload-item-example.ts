import { Component, signal } from '@angular/core';

import {
  KuiButton,
  KuiFileUpload,
  KuiFileUploadItem,
  KuiInput,
  type KuiUploadFile,
} from '@kikita-labs/ui';

@Component({
  selector: 'app-file-upload-item-example',
  imports: [KuiButton, KuiFileUpload, KuiFileUploadItem, KuiInput],
  templateUrl: './file-upload-item-example.html',
  styleUrl: './file-upload-item-example.scss',
})
export class FileUploadItemExample {
  protected readonly files = signal<readonly KuiUploadFile[]>([
    this.entry('plan.pdf', 'success'),
    this.entry('notes.txt', 'error'),
  ]);

  protected handleRetry(file: KuiUploadFile): void {
    this.files.update((files) =>
      files.map((entry) => (entry.id === file.id ? { ...entry, status: 'pending' } : entry)),
    );
  }

  private entry(name: string, status: KuiUploadFile['status']): KuiUploadFile {
    const file = new File(['Example'], name);

    return { id: name, file, name, size: file.size, type: file.type, status };
  }
}
