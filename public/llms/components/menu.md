# Menu

> Anchored command menu with keyboard focus behavior.

- Status: available
- Route: /components/menu
- Package: @kikita-labs/ui@2.3.0
- Import: KuiMenu from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/menu.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<button kuiButton type="button" [kuiMenuFor]="actionsMenu">Actions</button>

<kui-menu #actionsMenu ariaLabel="Project actions">
  <button type="button" kuiMenuItem>
    <span class="kui-menu-item__label">Edit</span>
  </button>
  <button type="button" kuiMenuItem>
    <span class="kui-menu-item__label">Copy</span>
  </button>
  <hr kuiSeparator spacing="xs" />
  <button type="button" kuiMenuItem appearance="destructive">
    <span class="kui-menu-item__label">Delete</span>
  </button>
</kui-menu>
```

## Examples

Rendered at /components/menu:

### basic-menu-example

#### basic-menu-example.html

```html
<div class="basic-menu-example">
  <button kuiButton type="button" [kuiMenuFor]="actionsMenu">Actions</button>

  <kui-menu #actionsMenu ariaLabel="Project actions">
    <button type="button" kuiMenuItem>
      <span class="kui-menu-item__label">Edit</span>
    </button>
    <button type="button" kuiMenuItem>
      <span class="kui-menu-item__label">Copy</span>
    </button>
    <hr kuiSeparator spacing="xs" />
    <button type="button" kuiMenuItem appearance="destructive">
      <span class="kui-menu-item__label">Delete</span>
    </button>
  </kui-menu>
</div>
```

#### basic-menu-example.ts

```ts
import { Component } from '@angular/core';

import { KuiButton, KuiMenu, KuiMenuFor, KuiMenuItem, KuiSeparator } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-menu-example',
  imports: [KuiButton, KuiMenu, KuiMenuFor, KuiMenuItem, KuiSeparator],
  templateUrl: './basic-menu-example.html',
  styleUrl: './basic-menu-example.scss',
})
export class BasicMenuExample {}
```

#### basic-menu-example.scss

```scss
.basic-menu-example {
  display: flex;
  justify-content: center;
}
```

### menu-content-example

#### menu-content-example.html

```html
<div class="menu-content-example">
  <button kuiButton type="button" shape="outline" [kuiMenuFor]="rowMenu">Row actions</button>

  <kui-menu #rowMenu ariaLabel="Row actions" menuAlign="end" minWidth="220px">
    <div kuiMenuHeader>Project</div>
    <button type="button" kuiMenuItem>
      <span class="kui-menu-item__icon" aria-hidden="true">E</span>
      <span class="kui-menu-item__label">Rename</span>
      <span class="kui-menu-item__shortcut">F2</span>
    </button>
    <button type="button" kuiMenuItem>
      <span class="kui-menu-item__icon" aria-hidden="true">C</span>
      <span class="kui-menu-item__label">Copy link</span>
      <span class="kui-menu-item__shortcut">Ctrl C</span>
    </button>
    <hr kuiSeparator spacing="xs" />
    <button type="button" kuiMenuItem disabled>
      <span class="kui-menu-item__label">Archive</span>
    </button>
  </kui-menu>
</div>
```

#### menu-content-example.ts

```ts
import { Component } from '@angular/core';

import {
  KuiButton,
  KuiMenu,
  KuiMenuFor,
  KuiMenuHeader,
  KuiMenuItem,
  KuiSeparator,
} from '@kikita-labs/ui';

@Component({
  selector: 'app-menu-content-example',
  imports: [KuiButton, KuiMenu, KuiMenuFor, KuiMenuHeader, KuiMenuItem, KuiSeparator],
  templateUrl: './menu-content-example.html',
  styleUrl: './menu-content-example.scss',
})
export class MenuContentExample {}
```

#### menu-content-example.scss

```scss
.menu-content-example {
  display: flex;
  justify-content: center;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| ariaLabel | string \| undefined | undefined | Accessible name for the menu panel. Falls back to the menu.label message (Actions). |
| placement | 'top' \| 'bottom' \| 'left' \| 'right' \| undefined | undefined | Preferred side of the trigger the menu opens on. Falls back to defaults.menu.placement, then bottom. A menu that does not fit flips to the opposite side; left and right go below the trigger, then above it, when neither side has room. |
| menuAlign | 'start' \| 'end' \| undefined | undefined | Alignment along the trigger edge (defaults.menu.menuAlign, then start). For top/bottom placement, start is left-aligned and end is right-aligned. For left/right placement, start is top-aligned and end is bottom-aligned. A top or bottom menu that does not fit takes the opposite alignment; one that fits at no alignment moves sideways to stay on the screen. |
| offset | number \| undefined | undefined | Pixel gap between the trigger and the menu panel. Falls back to defaults.menu.offset, then 4. A static numeric string is coerced. |
| minWidth | string \| null \| undefined | undefined | Optional minimum inline size, applied to the visible panel as well as its overlay pane. Falls back to defaults.menu.minWidth, then none. |
| [(open)] | boolean | false | Two-way open state. Writing true opens the menu at its [kuiMenuFor] trigger (the one used last, or the first one) and writing false closes it. Without a trigger call openFor(element). |
| [kuiMenuFor] | KuiMenu \| undefined | - | Wires a native trigger to a menu instance and manages trigger ARIA state. |
| kuiMenuHeader | - | - | Marks a non-interactive group heading inside the menu panel. Renders with role="presentation". |
| kuiSeparator | - | - | Native hr[kuiSeparator] divider between menu item groups. See the Separator page for spacing and appearance inputs. |
| kuiMenuItem.appearance | 'neutral' \| 'destructive' | 'neutral' | Visual treatment for an action item. Use destructive for dangerous actions. |
| kuiMenuItem.disabled | boolean | false | Prevents activation, including (click) handlers of an anchor item, and applies disabled/aria-disabled semantics. Disabled items are skipped by keyboard navigation. |
| isOpen | ModelSignal<boolean> | false | Whether the menu is currently open. The same signal as open. Read it from a template reference. |
| openFor(anchor, focus?) | (anchor: HTMLElement, focus?: 'first' \| 'last' \| 'none') => void | - | Opens the menu for a trigger element and chooses which item gets focus. |
| toggleFor(anchor) | (anchor: HTMLElement) => void | - | Opens or closes the menu for a trigger element. Opens it again while its exit animation runs. |
| close(restoreFocus?) | (restoreFocus?: boolean) => void | - | Closes the menu, optionally returning focus to the trigger. |
| KuiMenuOptions | interface | - | Shape of defaults.menu: placement, offset, menuAlign and minWidth. |

## Accessibility

- The panel uses `role="menu"`.
- Items use `role="menuitem"`.
- Separators use native `hr[kuiSeparator]`.
- Group headers use `role="presentation"`.
- Disabled items expose `aria-disabled="true"`.
- `ArrowDown` / `ArrowUp` opens from the trigger and focuses first/last item.
- Inside the menu, `ArrowDown`, `ArrowUp`, `Home`, and `End` move focus.
- Typing the first letters of an item moves focus to it.
- `Escape` closes the menu and returns focus to the trigger.
- Closing with `open` returns focus to the trigger unless the user already moved it out of the menu.
- `Tab` closes the menu and moves on to the element next to the trigger.
- When `prefers-reduced-motion: reduce` is active, closing completes without waiting for an exit
  animation.

## Playground

Available at /components/menu/playground.
