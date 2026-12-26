import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const CALENDAR_RANGE_API_ROWS: readonly ApiTableRow[] = [
  {
    name: '[(value)]',
    type: 'KuiDateRange | null',
    defaultValue: 'null',
    description:
      'Selected range, { start: Date; end: Date | null }. end is null while only the start has been picked; the first click after a committed range starts a new one.',
  },
  {
    name: '[(viewDate)]',
    type: 'Date',
    defaultValue: 'current month',
    description:
      'First-of-month date that controls the visible month. Left unbound it follows the month of value.start until the user navigates, and defaults to the current month.',
  },
  {
    name: 'size',
    type: `'md' | 'sm' | undefined`,
    defaultValue: 'undefined',
    description:
      'Calendar density. sm drops the border and padding for sidebars. Falls back to defaults.calendarRange.size, then the global defaults.size, then md.',
  },
  {
    name: 'flat',
    type: 'boolean | undefined',
    defaultValue: 'undefined',
    description:
      'Strips the calendar background, border and padding, for dropdown or popover panels. Falls back to defaults.calendarRange.flat, then false.',
  },
  {
    name: 'showWeekend',
    type: 'boolean | undefined',
    defaultValue: 'undefined',
    description:
      'Mutes the weekend days of the locale. Falls back to defaults.calendarRange.showWeekend, then true.',
  },
  {
    name: 'showFooter',
    type: 'boolean | undefined',
    defaultValue: 'undefined',
    description:
      'Shows the built-in footer with the current value and the Today shortcut. Falls back to defaults.calendarRange.showFooter, then false.',
  },
  {
    name: 'showPrevNav / showNextNav',
    type: 'boolean | undefined',
    defaultValue: 'undefined',
    description:
      'Hide the previous or next header navigation control, for two linked calendars a month apart. Fall back to defaults.calendarRange, then true.',
  },
  {
    name: 'minDate / maxDate',
    type: 'Date | undefined',
    defaultValue: 'undefined',
    description:
      'Inclusive lower and upper bounds. Dates outside them are disabled. Months and years with no day inside them are disabled in the month and year views.',
  },
  {
    name: 'disabledDates',
    type: 'readonly Date[] | ((date: Date) => boolean) | undefined',
    defaultValue: 'undefined',
    description: 'Individual disabled dates or a predicate evaluated for each rendered date.',
  },
  {
    name: 'dayClass',
    type: 'KuiCalendarDayClass | undefined',
    defaultValue: 'undefined',
    description:
      'Function (date: Date) => string | null | undefined that returns extra CSS classes for a day button, the same as for kui-calendar.',
  },
  {
    name: 'firstDayOfWeek',
    type: 'number | undefined',
    defaultValue: 'undefined',
    description:
      'First day of the week, from 0 (Sunday) to 6 (Saturday). Falls back to defaults.calendarRange.firstDayOfWeek, then the week start of the locale.',
  },
  {
    name: 'locale',
    type: 'string | undefined',
    defaultValue: 'undefined',
    description:
      'BCP 47 locale for month and weekday names, heading order, week start and weekend. firstDayOfWeek overrides the week start. It overrides the locale of the nearest KuiI18n level for this instance.',
  },
  {
    name: 'messages',
    type: 'Partial<KuiCalendarMessages> | undefined',
    defaultValue: 'undefined',
    description:
      'Per-instance text overrides, the same group as the calendar. They win over scoped and root messages.',
  },
  {
    name: '[kuiCalendarHeader] / [kuiCalendarFooter]',
    type: 'projected content',
    defaultValue: '-',
    description:
      'Replace the default header or footer entirely; the built-in block (and the showFooter toggle) renders only when nothing is projected.',
  },
  {
    name: 'ng-template[kuiCalendarDay]',
    type: 'KuiCalendarDay',
    defaultValue: '-',
    description:
      'Draws the content of every day cell in place of the number, the same as for kui-calendar. The button keeps its states, keyboard and accessible name.',
  },
  {
    name: 'KuiCalendarDayContext',
    type: 'interface',
    defaultValue: '-',
    description:
      'Context of the day template: $implicit (Date), day (string), selected, disabled, today and outside (boolean). selected is true for the start and the end of the range.',
  },
  {
    name: '--kui-calendar-width',
    type: 'CSS custom property',
    defaultValue: '296px',
    description: 'Overrides the fixed calendar width, as for kui-calendar.',
  },
  {
    name: 'KuiDateRange',
    type: 'interface',
    defaultValue: '-',
    description: 'The value shape: { start: Date; end: Date | null }.',
  },
  {
    name: 'KuiCalendarOptions / KuiCalendarViewOptions',
    type: 'interfaces',
    defaultValue: '-',
    description:
      'Shape of defaults.calendarRange (size, flat, firstDayOfWeek, showWeekend, showFooter, showPrevNav, showNextNav, previousIcon, nextIcon), shared with kui-calendar.',
  },
];
