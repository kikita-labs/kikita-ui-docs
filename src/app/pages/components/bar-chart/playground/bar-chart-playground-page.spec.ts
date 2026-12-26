import { signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { provideKikitaUi } from '@kikita-labs/ui';

import { DocsClipboardService } from '@core/platform/clipboard';
import { DocsPointerDragService } from '@core/platform/pointer';
import { DocsThemeService } from '@core/theme';
import { CodeHighlighterService } from '@shared/docs-ui/code-tabs';
import { expectNoAxeViolations } from '@shared/docs-ui/testing';

import { BarChartPlaygroundPage } from './bar-chart-playground-page';

describe('BarChartPlaygroundPage', () => {
  let fixture: ComponentFixture<BarChartPlaygroundPage>;

  function option(label: string, control?: string): HTMLButtonElement | undefined {
    const root = fixture.nativeElement as HTMLElement;
    const group = control
      ? [...root.querySelectorAll<HTMLElement>('.api-playground__group')].find((candidate) =>
          candidate.textContent?.trim().startsWith(control),
        )
      : root;

    return [...(group?.querySelectorAll<HTMLButtonElement>('[role="radio"]') ?? [])].find(
      (button) => button.textContent?.trim() === label,
    );
  }

  function toggle(label: string): HTMLInputElement | undefined {
    const row = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLLabelElement>(
        '.api-playground__toggle-row',
      ),
    ].find((candidate) => candidate.querySelector('span')?.textContent?.trim() === label);

    return row?.querySelector<HTMLInputElement>('input') ?? undefined;
  }

  function snippet(): string {
    return (
      (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.code-tabs__fallback code')
        ?.textContent ?? ''
    );
  }

  function preview(): HTMLElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
      '.api-playground-viewport__resizable kui-bar-chart',
    );
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarChartPlaygroundPage],
      providers: [
        provideKikitaUi(),
        { provide: DocsPointerDragService, useValue: { start: vi.fn() } },
        {
          provide: CodeHighlighterService,
          useValue: { highlight: vi.fn().mockRejectedValue(new Error('fallback')) },
        },
        {
          provide: DocsClipboardService,
          useValue: { writeText: vi.fn().mockResolvedValue({ ok: true, value: undefined }) },
        },
        { provide: DocsThemeService, useValue: { codeThemeId: signal('github-dark-default') } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BarChartPlaygroundPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('starts from the runtime defaults, so the snippet only binds the data', () => {
    expect(snippet()).toContain('<kui-bar-chart [series]="series"');
    expect(snippet()).not.toContain('size=');
    expect(preview()?.querySelector('svg[role="graphics-document"]')).not.toBeNull();
  });

  it('switches the size and the legend in the preview and the snippet', () => {
    option('lg')?.click();
    option('hide')?.click();
    fixture.detectChanges();

    expect(snippet()).toContain('size="lg"');
    expect(snippet()).toContain('[legend]="false"');
    expect(preview()?.querySelector('.kui-chart__legend')).toBeNull();
  });

  it('sets the height in pixels only when it is positive', () => {
    const root = fixture.nativeElement as HTMLElement;
    const group = [
      ...root.querySelectorAll<HTMLElement>(
        '.api-playground__text-controls .api-playground__group',
      ),
    ].find((candidate) => candidate.textContent?.trim().startsWith('height'));
    const height = group?.querySelector<HTMLInputElement>('input');

    expect(height).toBeTruthy();
    expect(snippet()).not.toContain('[height]');

    height!.value = '160';
    height!.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(snippet()).toContain('[height]="160"');
  });

  it('hides the table button and logs the chosen mark', () => {
    const mark = preview()?.querySelector<SVGElement>('[role~="button"][aria-label]');

    mark?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    toggle('tableToggle')?.click();
    fixture.detectChanges();

    expect(mark).toBeTruthy();
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('app-playground-event-log')?.textContent,
    ).toContain('pointClick');
    expect(snippet()).toContain('[tableToggle]="false"');
  });

  it('shows the empty composition and the loading state', () => {
    toggle('empty data')?.click();
    fixture.detectChanges();

    expect(preview()?.textContent).toContain('No data');

    toggle('empty data')?.click();
    toggle('loading')?.click();
    fixture.detectChanges();

    expect(snippet()).toContain('loading');
  });

  it('applies the custom messages to the empty state and the snippet', () => {
    toggle('empty data')?.click();
    option('custom', 'messages')?.click();
    fixture.detectChanges();

    expect(preview()?.textContent).toContain('Nothing to show yet');
    expect(snippet()).toContain('[messages]="messages"');
  });

  it('has no automated accessibility violations', async () => {
    await expectNoAxeViolations(fixture.nativeElement as HTMLElement);
  });
});
