import { Component, DestroyRef, inject, signal } from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { type Observable, timer } from 'rxjs';

import { KuiButton, kuiConfirm } from '@kikita-labs/ui';

@Component({
  selector: 'app-dialog-async-confirm-example',
  imports: [KuiButton],
  templateUrl: './dialog-async-confirm-example.html',
  styleUrl: './dialog-async-confirm-example.scss',
})
export class DialogAsyncConfirmExample {
  private readonly destroyRef = inject(DestroyRef);
  private readonly confirm = kuiConfirm();

  protected readonly deleted = signal(false);

  protected deleteProject(): void {
    this.confirm({
      title: 'Delete project?',
      message: 'All its files are deleted too.',
      appearance: 'danger',
      confirmLabel: 'Delete',
      onConfirm: () => this.sendDeleteRequest(),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((ok) => this.deleted.set(ok === true));
  }

  /** Stands in for an HTTP request that takes two seconds. */
  private sendDeleteRequest(): Observable<unknown> {
    return timer(2000);
  }
}
