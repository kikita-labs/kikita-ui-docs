import { type KuiSelectMessages } from '@kikita-labs/ui';

/** The message overrides the playground applies when its `messages` control is `custom`. */
export const SELECT_PLAYGROUND_MESSAGES: Partial<KuiSelectMessages> = {
  openOptions: 'Show roles',
  closeOptions: 'Hide roles',
  removeItem: ({ label }) => `Unassign ${label}`,
};
