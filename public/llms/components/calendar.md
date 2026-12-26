# Calendar

> Date grid.

- Status: available
- Route: /components/calendar
- Package: @kikita-labs/ui@2.3.0
- Import: KuiCalendar from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/calendar.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-calendar [(value)]="selectedDate" />
```

`value` is a two-way model holding a `Date | null`.

Placed as a sibling of `input[kuiDatePicker]` inside the same `kui-field`, the directive
auto-wires this calendar's `value`/`viewDate` for you — see [Date Picker](./date-picker.md),
which is the recommended way to pair the two.

### Disabled Dates

```html
<kui-calendar [minDate]="today" [(value)]="selectedDate" />
<kui-calendar [disabledDates]="[holiday1, holiday2]" [(value)]="selectedDate" />
<kui-calendar [disabledDates]="isWeekend" [(value)]="selectedDate" />
```

### Per-Date Classes

`dayClass` adds CSS classes to single days, for example to mark holidays or shortened working days.

```ts
import { type KuiCalendarDayClass } from '@kikita-labs/ui';

protected readonly dayClass: KuiCalendarDayClass = (date) =>
  this.isHoliday(date) ? 'app-day--holiday' : undefined;
```

```html
<kui-calendar [dayClass]="dayClass" [(value)]="selectedDate" />
```

```css
/* A global stylesheet: component-scoped styles do not reach the day buttons. */
.app-day--holiday:not(.kui-calendar-day--selected) .kui-calendar-day-inner {
  background: var(--kui-color-danger-soft-bg);
  color: var(--kui-color-danger-soft-text);
}
```

The function is called with every rendered date, including the muted days of the neighbouring
months, and returns the class names separated by spaces or an empty string. Signals read inside it
are tracked, so the grid updates when they change. Unlayered application styles win over the
calendar's own `kui.components` layer, so exclude the states you want to keep, as
`:not(.kui-calendar-day--selected)` does above. A class is not announced by assistive technology:
do not let colour be the only way to learn what a date means.

### Day Template

`ng-template[kuiCalendarDay]` draws the content of every day cell, for example a price or the number of
free places. It works in `kui-calendar` and `kui-calendar-range`.

```ts
import { KuiCalendar, KuiCalendarDay } from '@kikita-labs/ui';
```

```html
<kui-calendar [(value)]="selectedDate">
  <ng-template kuiCalendarDay let-date let-day="day" let-outside="outside">
    <span class="app-day">
      <span aria-hidden="true">{{ day }}</span>
      @if (!outside) {
      <small>{{ priceOf(date) }}</small>
      }
    </span>
  </ng-template>
</kui-calendar>
```

```css
.app-day {
  display: grid;
  justify-items: center;
  line-height: 1.1;
}
```

| Variable    | Type      | Description                                                               |
| ----------- | --------- | ------------------------------------------------------------------------- |
| `$implicit` | `Date`    | The date of the cell                                                      |
| `day`       | `string`  | The day of the month, as drawn without a template                         |
| `selected`  | `boolean` | The selected day; in `kui-calendar-range`, the start and end of the range |
| `disabled`  | `boolean` | The day cannot be picked (`minDate`, `maxDate`, `disabledDates`)          |
| `today`     | `boolean` | The current day                                                           |
| `outside`   | `boolean` | The day belongs to the previous or the next month                         |

The template replaces the number only: the button around it keeps its states, colours, keyboard and
accessible name. Wrap the content in one element, because the cell lays its children out in a row. The
cell keeps its size, about 37px in a calendar of the default width, so widen the calendar with
`--kui-calendar-width` when the content needs more room. Do not put links, buttons or other interactive
elements inside, since the cell is already a button.

A screen reader reads the full date as the name of the button and then the content of the template as its
description. Hide the number with `aria-hidden="true"`, as above, so that it is not read twice, and write
marks as text: a coloured dot alone says nothing.

### Footer

```html
<kui-calendar showFooter [(value)]="selectedDate" />
```

Off by default. When enabled, adds a footer with the current value and a "Today" shortcut button — useful when the calendar is the whole surface (e.g. inside a popover), but usually skipped for bare inline placements (sidebars, filter panels).

### Custom Header / Footer

The header (month/year title + nav arrows) and footer are both replaceable through content projection. Project an element with `kuiCalendarHeader` or `kuiCalendarFooter` to fully replace the corresponding default block; the built-in one (including the `showFooter` toggle) only renders when nothing is projected.

```html
<kui-calendar [(value)]="selectedDate">
  <div kuiCalendarFooter class="my-footer">
    <button type="button" (click)="clearSelection()">Clear</button>
  </div>
</kui-calendar>
```

Projected content is compiled against the host template, not `kui-calendar`'s internal state — it replaces the block rather than augmenting it.

### Compact Size

```html
<kui-calendar size="sm" [(value)]="selectedDate" />
```

`sm` drops the border and padding, for embedding directly inside a sidebar or panel.

### Width

The calendar has a fixed width (`296px`) so its day grid always has enough room, regardless of
how wide whatever's anchoring it (a field, a dropdown trigger) happens to be. Override it with
the `--kui-calendar-width` custom property:

```html
<kui-calendar style="--kui-calendar-width: 340px" [(value)]="selectedDate" />
```

### Flat (No Own Chrome)

```html
<kui-calendar flat [(value)]="selectedDate" />
```

Strips the calendar's own background/border/padding. Use this when nesting it inside chrome
that already draws those — a `kui-dropdown`/`kui-popover` panel in a date picker — so the two
don't stack into a double frame. See [Date Picker](./date-picker.md).

### Controlling The Displayed Month

```html
<kui-calendar [(value)]="selectedDate" [(viewDate)]="viewDate" />
```

`viewDate` (a first-of-month `Date`, two-way) drives which month the grid shows. Bind it when
an external control needs to move the calendar to a specific month manually. Left unbound, it
defaults to today's month, or the bound `value`'s month at construction time. When paired with
`input[kuiDatePicker]` inside the same `kui-field`, this is wired automatically — see
[Date Picker](./date-picker.md).

`showPrevNav`/`showNextNav` (`boolean`, default `true`) hide the previous/next nav button. This
is for pairing two linked calendars a month apart (one showing month N with only a "previous"
button, the other month N+1 with only "next") — not yet wired up as a built-in range popover,
but available for custom layouts.

### Locale

`kui-calendar` resolves month names, weekday names, the heading, the first day of the week and the weekend purely from `Intl` — there is no bundled locale data to keep in sync. The heading is one `Intl` month-and-year format, so its order follows the locale (`October 2026`, `2026年10月`). The first day and the weekend come from `Intl.Locale#getWeekInfo()` (`he-IL` has a Friday and Saturday weekend), with a static table for engines that lack it. Names use the Gregorian calendar and Latin digits whatever the locale's default is.

By default it uses the locale of the nearest `KuiI18n` level, which starts from the app-wide `KUI_LOCALE` (in the browser `navigator.language`, on the server the request's `Accept-Language`, both falling back to `en-US`; see `KUI_LOCALE` for the server-to-browser hand-off). See [Internationalization](./i18n.md).

Set the locale for the whole app or a subtree:

```ts
// app.config.ts
import { provideKikitaUi } from '@kikita-labs/ui';

provideKikitaUi({ locale: 'ru-RU' });

// a subtree: provideKuiLocale('ru-RU') in the component's providers
```

Or override it for a single instance with the `locale` input, which takes precedence over the level:

```html
<kui-calendar locale="ru-RU" [(value)]="selectedDate" />
```

## Examples

Rendered at /components/calendar:

### basic-calendar-example

#### basic-calendar-example.html

```html
<div class="basic-calendar-example">
  <kui-calendar [(value)]="selectedDate" [minDate]="minDate" showFooter />

  <kui-calendar size="sm" flat [(value)]="selectedDate" />
</div>
```

#### basic-calendar-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiCalendar } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-calendar-example',
  imports: [KuiCalendar],
  templateUrl: './basic-calendar-example.html',
  styleUrl: './basic-calendar-example.scss',
})
export class BasicCalendarExample {
  protected readonly selectedDate = signal<Date | null>(new Date(2026, 6, 14));
  protected readonly minDate = new Date(2026, 6, 1);
}
```

#### basic-calendar-example.scss

```scss
.basic-calendar-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-5, 20px);
  align-items: flex-start;
}
```

### calendar-states-example

#### calendar-states-example.html

```html
<div class="calendar-states-example">
  <kui-calendar
    [(value)]="selectedDate"
    [minDate]="minDate"
    [maxDate]="maxDate"
    [disabledDates]="holidays"
  />

  <kui-calendar [(value)]="selectedDate" [disabledDates]="isWeekend" [showWeekend]="false" />
</div>
```

#### calendar-states-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiCalendar } from '@kikita-labs/ui';

@Component({
  selector: 'app-calendar-states-example',
  imports: [KuiCalendar],
  templateUrl: './calendar-states-example.html',
  styleUrl: './calendar-states-example.scss',
})
export class CalendarStatesExample {
  protected readonly selectedDate = signal<Date | null>(new Date(2026, 6, 14));
  protected readonly minDate = new Date(2026, 6, 6);
  protected readonly maxDate = new Date(2026, 6, 24);
  protected readonly holidays = [new Date(2026, 6, 15), new Date(2026, 6, 20)];

  protected readonly isWeekend = (date: Date): boolean =>
    date.getDay() === 0 || date.getDay() === 6;
}
```

#### calendar-states-example.scss

```scss
.calendar-states-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-5, 20px);
  align-items: flex-start;
}
```

### calendar-day-class-example

#### calendar-day-class-example.html

```html
<kui-calendar [dayClass]="dayClass" [(value)]="selectedDate" [(viewDate)]="viewDate" />
```

#### calendar-day-class-example.ts

```ts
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
```

#### calendar-day-class-example.scss

```scss
.calendar-day-class-example__holiday:not(.kui-calendar-day--selected) .kui-calendar-day-inner {
  background: var(--kui-color-danger-soft-bg);
  color: var(--kui-color-danger-soft-text);
}
```

### calendar-day-template-example

#### calendar-day-template-example.html

```html
<kui-calendar [(value)]="selectedDate" [(viewDate)]="viewDate">
  <ng-template kuiCalendarDay let-date let-day="day" let-outside="outside">
    <span class="booking-day">
      <span aria-hidden="true">{{ day }}</span>
      @if (!outside) {
        <small>{{ priceOf(date) }}</small>
      }
    </span>
  </ng-template>
</kui-calendar>
```

#### calendar-day-template-example.ts

```ts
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
```

#### calendar-day-template-example.scss

```scss
.booking-day {
  display: grid;
  justify-items: center;
  line-height: 1.1;
}
```

### calendar-locale-example

#### calendar-locale-example.html

```html
<div class="calendar-locale-example">
  <kui-calendar locale="ja-JP" size="sm" [(value)]="selectedDate" />

  <kui-calendar
    locale="de-DE"
    size="sm"
    showFooter
    [messages]="messages"
    [(value)]="selectedDate"
  />
</div>
```

#### calendar-locale-example.ts

```ts
import { Component, signal } from '@angular/core';

import { KuiCalendar, type KuiCalendarMessages } from '@kikita-labs/ui';

@Component({
  selector: 'app-calendar-locale-example',
  imports: [KuiCalendar],
  templateUrl: './calendar-locale-example.html',
  styleUrl: './calendar-locale-example.scss',
})
export class CalendarLocaleExample {
  protected readonly selectedDate = signal<Date | null>(new Date(2026, 9, 3));
  protected readonly messages: Partial<KuiCalendarMessages> = {
    label: 'Booking calendar',
    today: 'Jump to today',
  };
}
```

#### calendar-locale-example.scss

```scss
.calendar-locale-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-5, 20px);
  align-items: flex-start;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| [(value)] | Date \| null | null | Selected date. For a start and end pair use kui-calendar-range, whose value is a KuiDateRange \| null. Next to input[kuiDatePicker] in the same field the directive wires it for you. |
| messages | Partial<KuiCalendarMessages> \| undefined | undefined | Per-instance text overrides (label, today, previousMonth, nextMonth, previousYear, nextYear, previousDecade, nextDecade). They win over scoped and root messages. |
| [(viewDate)] | Date | current month | First-of-month date that controls the visible month. Left unbound it follows the month of value until the user navigates, and defaults to the current month. |
| size | 'md' \| 'sm' | 'md' | Calendar density. Use sm when embedding in tighter sidebars or panels. |
| flat | boolean | false | Removes the calendar frame for dropdown or popover panel composition. |
| showWeekend | boolean | true | Mutes the weekend days of the locale (Saturday and Sunday in en-US) when enabled. |
| showFooter | boolean | false | Shows the built-in value summary and Today shortcut. |
| [(minDate)] / [(maxDate)] | Date \| undefined | undefined | Inclusive lower and upper bounds for selectable days. Months and years with no day inside them are disabled in the month and year views. Models, so a paired input[kuiDatePicker] can wire them from its own bounds. |
| disabledDates | readonly Date[] \| ((date: Date) => boolean) \| undefined | undefined | Individual disabled dates or a predicate evaluated for each rendered date. |
| dayClass | KuiCalendarDayClass \| undefined | undefined | KuiCalendarDayClass, a function (date: Date) => string \| null \| undefined that returns extra CSS classes for a day button. |
| firstDayOfWeek | number \| undefined | undefined | First day of the week, from 0 (Sunday) to 6 (Saturday). Falls back to defaults.calendar.firstDayOfWeek, then the week start of the locale. |
| locale | string \| undefined | KUI_LOCALE | BCP 47 locale override for month names, weekday names, the heading, week start and weekend. firstDayOfWeek overrides the week start. It wins over the locale of the nearest KuiI18n level. |
| showPrevNav / showNextNav | boolean | true | Hide one header navigation control for linked multi-calendar layouts. |
| [kuiCalendarHeader] / [kuiCalendarFooter] | projected content | - | Replace the default header or footer with consumer-owned content. |
| ng-template[kuiCalendarDay] | KuiCalendarDay | - | Draws the content of every day cell in place of the number. The button keeps its states, keyboard and accessible name, and the content becomes its description. No interactive elements inside. |
| KuiCalendarDayContext | interface | - | Context of the day template: $implicit (Date), day (string), selected, disabled, today and outside (boolean). |
| provideKuiLocale(locale) | Provider[] | - | Sets the locale of a subtree (a tag, a Signal or a function). Use provideKikitaUi({ locale }) for the whole application. |
| --kui-calendar-width | CSS custom property | 296px | Overrides the fixed calendar width while keeping the day grid predictable. |
| KuiCalendarOptions / KuiCalendarViewOptions | interfaces | - | Shape of defaults.calendar (size, flat, firstDayOfWeek, showWeekend, showFooter, showPrevNav, showNextNav, previousIcon, nextIcon), shared with kui-calendar-range. |
| KuiCalendarMessages | interface | - | Typed messages of the calendar and the calendar range, with English defaults. |
| kui-picked | DOM event | - | Bubbling event the calendar dispatches after a date pick, so an enclosing kui-dropdown can close. |

## Accessibility

- The day grid is a complete ARIA grid: `role="grid"` containing the weekday header `role="row"` (with `role="columnheader"` cells that carry the full weekday name as `abbr`) and a `role="rowgroup"` of six `role="row"` week rows, each holding seven `role="gridcell"` elements. Each gridcell wraps one day `<button>`.
- `aria-selected` on the selected gridcell (not on the button), `aria-current="date"` on today, `aria-disabled` on disabled dates.
- In the month and year views, a month or year with no day between `minDate` and `maxDate` has `aria-disabled` and does nothing when activated. It stays focusable, like a disabled day. `disabledDates` does not affect these views.
- Roving tabindex: one day cell is in the tab order at a time (the focused date). On initial render, the selected date receives focus when it is in the displayed month; otherwise today is used when visible, then the first day of the displayed month. Arrow keys, `Home`/`End`, and `PageUp`/`PageDown` move DOM focus to the new roving cell without leaving the grid.
- With `ng-template[kuiCalendarDay]`, `aria-describedby` of each day button points to the drawn content; the full date stays its name.
- Month/year changes are announced through an `aria-live="polite"` region.

### Keyboard

- `ArrowLeft` / `ArrowRight`: previous/next day
- `ArrowUp` / `ArrowDown`: previous/next week
- `Home` / `End`: start/end of the focused week
- `PageUp` / `PageDown`: previous/next month
- `Shift+PageUp` / `Shift+PageDown`: previous/next year
- `Enter` / `Space`: select the focused date

## Playground

Available at /components/calendar/playground.
