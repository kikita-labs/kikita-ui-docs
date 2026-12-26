import { type ApiTableRow } from '@shared/docs-ui/api-table';

export const CALENDAR_API_ROWS: readonly ApiTableRow[] = [
  {
    name: '[(value)]',
    type: 'Date | null',
    defaultValue: 'null',
    description:
      'Selected date. For a start and end pair use kui-calendar-range, whose value is a KuiDateRange | null. Next to input[kuiDatePicker] in the same field the directive wires it for you.',
  },
  {
    name: 'messages',
    type: 'Partial<KuiCalendarMessages> | undefined',
    defaultValue: 'undefined',
    description:
      'Per-instance text overrides (label, today, previousMonth, nextMonth, previousYear, nextYear, previousDecade, nextDecade). They win over scoped and root messages.',
  },
  {
    name: '[(viewDate)]',
    type: 'Date',
    defaultValue: 'current month',
    description:
      'First-of-month date that controls the visible month. Left unbound it follows the month of value until the user navigates, and defaults to the current month.',
  },
  {
    name: 'size',
    type: `'md' | 'sm'`,
    defaultValue: `'md'`,
    description: 'Calendar density. Use sm when embedding in tighter sidebars or panels.',
  },
  {
    name: 'flat',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Removes the calendar frame for dropdown or popover panel composition.',
  },
  {
    name: 'showWeekend',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'Mutes the weekend days of the locale (Saturday and Sunday in en-US) when enabled.',
  },
  {
    name: 'showFooter',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Shows the built-in value summary and Today shortcut.',
  },
  {
    name: '[(minDate)] / [(maxDate)]',
    type: 'Date | undefined',
    defaultValue: 'undefined',
    description:
      'Inclusive lower and upper bounds for selectable days. Months and years with no day inside them are disabled in the month and year views. Models, so a paired input[kuiDatePicker] can wire them from its own bounds.',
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
      'KuiCalendarDayClass, a function (date: Date) => string | null | undefined that returns extra CSS classes for a day button.',
  },
  {
    name: 'firstDayOfWeek',
    type: 'number | undefined',
    defaultValue: 'undefined',
    description:
      'First day of the week, from 0 (Sunday) to 6 (Saturday). Falls back to defaults.calendar.firstDayOfWeek, then the week start of the locale.',
  },
  {
    name: 'locale',
    type: 'string | undefined',
    defaultValue: 'KUI_LOCALE',
    description:
      'BCP 47 locale override for month names, weekday names, the heading, week start and weekend. firstDayOfWeek overrides the week start. It wins over the locale of the nearest KuiI18n level.',
  },
  {
    name: 'showPrevNav / showNextNav',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Hide one header navigation control for linked multi-calendar layouts.',
  },
  {
    name: '[kuiCalendarHeader] / [kuiCalendarFooter]',
    type: 'projected content',
    defaultValue: '-',
    description: 'Replace the default header or footer with consumer-owned content.',
  },
  {
    name: 'ng-template[kuiCalendarDay]',
    type: 'KuiCalendarDay',
    defaultValue: '-',
    description:
      'Draws the content of every day cell in place of the number. The button keeps its states, keyboard and accessible name, and the content becomes its description. No interactive elements inside.',
  },
  {
    name: 'KuiCalendarDayContext',
    type: 'interface',
    defaultValue: '-',
    description:
      'Context of the day template: $implicit (Date), day (string), selected, disabled, today and outside (boolean).',
  },
  {
    name: 'provideKuiLocale(locale)',
    type: 'Provider[]',
    defaultValue: '-',
    description:
      'Sets the locale of a subtree (a tag, a Signal or a function). Use provideKikitaUi({ locale }) for the whole application.',
  },
  {
    name: '--kui-calendar-width',
    type: 'CSS custom property',
    defaultValue: '296px',
    description: 'Overrides the fixed calendar width while keeping the day grid predictable.',
  },
  {
    name: 'KuiCalendarOptions / KuiCalendarViewOptions',
    type: 'interfaces',
    defaultValue: '-',
    description:
      'Shape of defaults.calendar (size, flat, firstDayOfWeek, showWeekend, showFooter, showPrevNav, showNextNav, previousIcon, nextIcon), shared with kui-calendar-range.',
  },
  {
    name: 'KuiCalendarMessages',
    type: 'interface',
    defaultValue: '-',
    description: 'Typed messages of the calendar and the calendar range, with English defaults.',
  },
  {
    name: 'kui-picked',
    type: 'DOM event',
    defaultValue: '-',
    description:
      'Bubbling event the calendar dispatches after a date pick, so an enclosing kui-dropdown can close.',
  },
];
