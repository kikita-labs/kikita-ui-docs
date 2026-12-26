import { type KuiStepperMessages } from '@kikita-labs/ui';

/** The message overrides the playground applies when its `messages` control is `custom`. */
export const STEPPER_PLAYGROUND_MESSAGES: Partial<KuiStepperMessages> = {
  backToStep: ({ label }) => `Return to ${label}`,
  goToStep: ({ label }) => `Open ${label}`,
};
