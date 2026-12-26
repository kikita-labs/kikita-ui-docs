# Avatar

> User or entity identity with image, initials, and status.

- Status: available
- Route: /components/avatar
- Package: @kikita-labs/ui@2.3.0
- Import: KuiAvatar from @kikita-labs/ui
- Source docs: https://github.com/kikita-labs/kikita-ui/blob/v2.3.0/docs/avatar.md

## Install

```bash
pnpm add @kikita-labs/ui
ng add @kikita-labs/ui
```

## Usage

```html
<kui-avatar src="/users/nikita.png" name="Nikita Repin" status="online" />
<kui-avatar name="Anya Murashova" />
<kui-avatar />
```

Image avatars render a native `<img>`. If the image fails to load, the component falls back to an
[own icon](#own-icon) when there is one, then to initials generated from `name`, then to the icon
fallback when no initials are available.

In a long list, `imageLoading="lazy"` leaves the images outside the viewport for later. It is the native
`loading` attribute; `loading` on the avatar itself is the skeleton state. `kui-avatar-group` takes the same
input for all its images.

```html
<kui-avatar src="/users/nikita.png" name="Nikita Repin" imageLoading="lazy" />
```

## Examples

Rendered at /components/avatar:

### avatar-button-example

#### avatar-button-example.html

```html
<div class="avatar-button-example">
  <button class="kui-avatar-action" type="button" aria-label="Open Nikita Repin profile">
    <kui-avatar src="https://i.pravatar.cc/64?img=12" name="Nikita Repin" />
  </button>
</div>
```

#### avatar-button-example.ts

```ts
import { Component } from '@angular/core';

import { KuiAvatar } from '@kikita-labs/ui';

@Component({
  selector: 'app-avatar-button-example',
  imports: [KuiAvatar],
  templateUrl: './avatar-button-example.html',
  styleUrl: './avatar-button-example.scss',
})
export class AvatarButtonExample {}
```

#### avatar-button-example.scss

```scss
.avatar-button-example {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### avatar-group-example

#### avatar-group-example.html

```html
<div class="avatar-group-example">
  <kui-avatar-group [avatars]="members" [max]="4" size="sm" label="Project participants" />
</div>
```

#### avatar-group-example.ts

```ts
import { Component } from '@angular/core';

import { KuiAvatarGroup, type KuiAvatarItem } from '@kikita-labs/ui';

const MEMBERS: readonly KuiAvatarItem[] = [
  { src: 'https://i.pravatar.cc/64?img=12', name: 'Nikita Repin', status: 'online' },
  { name: 'Anya Murashova', status: 'away' },
  { name: 'Timur Ognev' },
  { name: 'Vera Saltykova' },
  { name: 'Ilya Denisov' },
];

@Component({
  selector: 'app-avatar-group-example',
  imports: [KuiAvatarGroup],
  templateUrl: './avatar-group-example.html',
  styleUrl: './avatar-group-example.scss',
})
export class AvatarGroupExample {
  protected readonly members = MEMBERS;
}
```

#### avatar-group-example.scss

```scss
.avatar-group-example {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### avatar-icon-example

#### avatar-icon-example.html

```html
<div class="avatar-icon-example">
  <kui-avatar name="Design team" shape="square">
    <kui-icon kuiAvatarIcon name="users" />
  </kui-avatar>
  <kui-avatar name="Release bot" shape="square">
    <kui-icon kuiAvatarIcon name="bot" />
  </kui-avatar>
</div>
```

#### avatar-icon-example.ts

```ts
import { Component } from '@angular/core';

import { KuiAvatar, KuiAvatarIcon, KuiIcon } from '@kikita-labs/ui';

@Component({
  selector: 'app-avatar-icon-example',
  imports: [KuiAvatar, KuiAvatarIcon, KuiIcon],
  templateUrl: './avatar-icon-example.html',
  styleUrl: './avatar-icon-example.scss',
})
export class AvatarIconExample {}
```

#### avatar-icon-example.scss

```scss
.avatar-icon-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-3, 12px);
  align-items: center;
  justify-content: center;
}
```

### avatar-overflow-example

#### avatar-overflow-example.html

```html
<div class="avatar-overflow-example">
  <kui-avatar-group [avatars]="members" [max]="visible" label="Project participants">
    <ng-template kuiAvatarOverflow let-count>
      <button type="button" [kuiPopoverFor]="rest" [attr.aria-label]="'+' + count + ' more people'">
        +{{ count }}
      </button>
    </ng-template>
  </kui-avatar-group>

  <kui-popover #rest ariaLabel="Other participants">
    @for (member of members.slice(visible); track member.name) {
      <div>{{ member.name }}</div>
    }
  </kui-popover>
</div>
```

#### avatar-overflow-example.ts

```ts
import { Component } from '@angular/core';

import {
  KuiAvatarGroup,
  type KuiAvatarItem,
  KuiAvatarOverflow,
  KuiPopover,
  KuiPopoverFor,
} from '@kikita-labs/ui';

const MEMBERS: readonly KuiAvatarItem[] = [
  { name: 'Nikita Repin' },
  { name: 'Anya Murashova' },
  { name: 'Timur Ognev' },
  { name: 'Vera Saltykova' },
  { name: 'Ilya Denisov' },
];

@Component({
  selector: 'app-avatar-overflow-example',
  imports: [KuiAvatarGroup, KuiAvatarOverflow, KuiPopover, KuiPopoverFor],
  templateUrl: './avatar-overflow-example.html',
  styleUrl: './avatar-overflow-example.scss',
})
export class AvatarOverflowExample {
  protected readonly members = MEMBERS;
  protected readonly visible = 3;
}
```

#### avatar-overflow-example.scss

```scss
.avatar-overflow-example {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### avatar-sizes-shapes-example

#### avatar-sizes-shapes-example.html

```html
<div class="avatar-sizes-shapes-example">
  <div class="avatar-sizes-shapes-example__row">
    <kui-avatar name="Nikita Repin" size="xs" />
    <kui-avatar name="Nikita Repin" size="sm" />
    <kui-avatar name="Nikita Repin" size="md" />
    <kui-avatar name="Nikita Repin" size="lg" />
    <kui-avatar name="Nikita Repin" size="xl" />
    <kui-avatar name="Nikita Repin" size="2xl" />
  </div>
  <div class="avatar-sizes-shapes-example__row">
    <kui-avatar name="Design Bot" shape="square" />
    <kui-avatar name="Release Team" shape="square" size="lg" />
  </div>
</div>
```

#### avatar-sizes-shapes-example.ts

```ts
import { Component } from '@angular/core';

import { KuiAvatar } from '@kikita-labs/ui';

@Component({
  selector: 'app-avatar-sizes-shapes-example',
  imports: [KuiAvatar],
  templateUrl: './avatar-sizes-shapes-example.html',
  styleUrl: './avatar-sizes-shapes-example.scss',
})
export class AvatarSizesShapesExample {}
```

#### avatar-sizes-shapes-example.scss

```scss
.avatar-sizes-shapes-example {
  display: flex;
  flex-direction: column;
  gap: var(--kui-space-4, 16px);
  align-items: center;
}

.avatar-sizes-shapes-example__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-3, 12px);
  align-items: center;
  justify-content: center;
}
```

### avatar-status-example

#### avatar-status-example.html

```html
<div class="avatar-status-example">
  <kui-avatar name="Nikita Repin" status="online" />
  <kui-avatar name="Anya Murashova" status="away" />
  <kui-avatar name="Timur Ognev" status="busy" />
  <kui-avatar name="Vera Saltykova" status="offline" />
</div>
```

#### avatar-status-example.ts

```ts
import { Component } from '@angular/core';

import { KuiAvatar } from '@kikita-labs/ui';

@Component({
  selector: 'app-avatar-status-example',
  imports: [KuiAvatar],
  templateUrl: './avatar-status-example.html',
  styleUrl: './avatar-status-example.scss',
})
export class AvatarStatusExample {}
```

#### avatar-status-example.scss

```scss
.avatar-status-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-3, 12px);
  align-items: center;
  justify-content: center;
}
```

### basic-avatar-example

#### basic-avatar-example.html

```html
<div class="basic-avatar-example">
  <kui-avatar src="https://i.pravatar.cc/64?img=12" name="Nikita Repin" status="online" />
  <kui-avatar name="Anya Murashova" />
  <kui-avatar />
</div>
```

#### basic-avatar-example.ts

```ts
import { Component } from '@angular/core';

import { KuiAvatar } from '@kikita-labs/ui';

@Component({
  selector: 'app-basic-avatar-example',
  imports: [KuiAvatar],
  templateUrl: './basic-avatar-example.html',
  styleUrl: './basic-avatar-example.scss',
})
export class BasicAvatarExample {}
```

#### basic-avatar-example.scss

```scss
.basic-avatar-example {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kui-space-3, 12px);
  align-items: center;
  justify-content: center;
}
```

## API

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | string \| undefined | undefined | Image URL. Falls back to an own icon, then initials, then the person icon, on load error. |
| name | string \| undefined | undefined | Used to derive initials, the palette hash, and the accessible label. |
| initials | string \| undefined | auto | Explicit one or two character initials, overriding the value derived from name. |
| alt | string \| undefined | name | Image alt text and accessible label override. |
| size | 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' | 'md' | Fixed avatar size. Falls back to defaults.avatar.size, then the global defaults.size. |
| shape | 'circle' \| 'square' | 'circle' | circle is intended for people; square is intended for entities such as bots, teams, or projects. Falls back to defaults.avatar.shape. |
| status | 'online' \| 'away' \| 'busy' \| 'offline' \| undefined | undefined | Optional presence indicator. Appended to the accessible label; the dot itself is decorative. |
| paletteIndex | number \| undefined | auto | Palette slot from 1 to 7 used for the fallback background and text color. A static numeric attribute is coerced and finite values clamp to 1-7. |
| loading | boolean | false | Renders the avatar using the internal [kuiSkeleton] loading treatment and hides avatar content. |
| imageLoading | 'eager' \| 'lazy' \| undefined | undefined | Native loading attribute of the image. Use lazy in long lists. Not the same as loading, which is the skeleton state. |
| [kuiAvatarIcon] | directive | - | Marks an svg or a kui-icon inside kui-avatar that replaces the initials and the person icon. It gets the size and color of the built-in icon and is hidden from assistive technology. Class: KuiAvatarIcon. |
| messages | Partial<KuiAvatarMessages> \| undefined | undefined | Per-instance text overrides (fallback name and status words). They win over scoped and root messages. |
| kui-avatar-group avatars | readonly KuiAvatarItem[] | [] | Items rendered by the group. See KuiAvatarItem for the fields. |
| kui-avatar-group max | number | 4 | Maximum visible avatars before the group collapses the rest into a +N overflow avatar. Falls back to defaults.avatarGroup.max; a static numeric attribute is coerced, and an invalid or less-than-one value resolves to 1. |
| kui-avatar-group size | KuiAvatarSize | 'md' | Size applied to every avatar in the group, including the overflow avatar. Falls back to defaults.avatarGroup.size, then the global defaults.size. |
| kui-avatar-group shape | KuiAvatarShape | 'circle' | Shape applied to every avatar in the group, including the overflow avatar. Falls back to defaults.avatarGroup.shape. |
| kui-avatar-group imageLoading | 'eager' \| 'lazy' \| undefined | undefined | Native loading attribute of every image in the group. |
| ng-template[kuiAvatarOverflow] | KuiAvatarOverflowContext | - | Draws the content of the +N circle of kui-avatar-group. Context: $implicit is the number of hidden avatars, avatars is the hidden KuiAvatarItem list. Drawn only when avatars are hidden. Class: KuiAvatarOverflow. |
| kui-avatar-group label | string \| undefined | 'Avatar group' | Accessible label for the group container. Undefined when omitted: the rendered text comes from the avatarGroup.label message. |
| kui-avatar-group messages | Partial<KuiAvatarGroupMessages> \| undefined | undefined | Per-instance text overrides (label and overflow text). They win over scoped and root messages. |
| .kui-avatar-action | CSS class | - | Applied to an external native button wrapping a kui-avatar to make it interactive. kui-avatar itself must not be made clickable. |
| KuiAvatarItem | interface | - | Item of kui-avatar-group avatars: the same fields as kui-avatar (src, name, initials, alt, status, paletteIndex). |
| KuiAvatarOptions / KuiAvatarGroupOptions | interfaces | - | Shapes of defaults.avatar (size, shape) and defaults.avatarGroup (size, shape, max). |
| KuiAvatarMessages / KuiAvatarGroupMessages | interfaces | - | Typed messages of the avatar (fallback name, status words, name with status) and of the group (label, overflow text). |

## Accessibility

- Image avatars render a native `<img>` with `alt` derived from `alt`, then `name`.
- Initials, a projected icon and the icon fallback expose `role="img"` and `aria-label`.
- Status is appended to the accessible label, for example `Nikita Repin, online`.
- The status dot is decorative.
- With `kuiAvatarOverflow` the circle has no role and no name of its own. Give the button a name that
  starts with the text it shows, and keep `size` at `md` or larger so that the target is at least 24px.
- Interactive avatars must use a native `<button>` wrapper with `aria-label`.

## Playground

Available at /components/avatar/playground.
