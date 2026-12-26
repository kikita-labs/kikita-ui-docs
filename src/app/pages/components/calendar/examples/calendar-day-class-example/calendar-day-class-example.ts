import { Component, signal, ViewEncapsulation } from '@angular/core';

import { KuiCalendar, type KuiCalendarDayClass } from '@kikita-labs/ui';

@Component({
  selector: 'app-calendar-day-class-example',
  imports: [KuiCalendar],
  templateUrl: './calendar-day-class-example.html',
  styleUrl: './calendar-day-class-example.scss',
  // The day buttons belong to kui-calendar, so component-scoped styles would not reach them.
  encapsulation: ViewEncapsulation.None,
})
export class CalendarDayClassExample {
  protected readonly selectedDate = signal<Date | null>(null);
  protected readonly viewDate = signal(new Date(2026, 6, 1));
  private readonly holidays = new Set([10, 24]);

  protected readonly dayClass: KuiCalendarDayClass = (date) =>
    date.getMonth() === 6 && this.holidays.has(date.getDate())
      ? 'calendar-day-class-example__holiday'
      : undefined;
}
