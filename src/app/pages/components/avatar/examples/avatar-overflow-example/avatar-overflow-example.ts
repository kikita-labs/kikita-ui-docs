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
