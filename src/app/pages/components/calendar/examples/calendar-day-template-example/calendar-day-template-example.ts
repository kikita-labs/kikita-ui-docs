import { Component, signal } from '@angular/core';

import { KuiCalendar, KuiCalendarDay } from '@kikita-labs/ui';

@Component({
  selector: 'app-calendar-day-template-example',
  imports: [KuiCalendar, KuiCalendarDay],
  templateUrl: './calendar-day-template-example.html',
  styleUrl: './calendar-day-template-example.scss',
})
export class CalendarDayTemplateExample {
  protected readonly selectedDate = signal<Date | null>(new Date(2026, 6, 14));
  protected readonly viewDate = signal(new Date(2026, 6, 1));

  protected priceOf(date: Date): string {
    const weekend = date.getDay() === 0 || date.getDay() === 6;

    return weekend ? '$120' : '$90';
  }
}
