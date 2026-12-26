import { type KuiOtpInputMessages } from '@kikita-labs/ui';

/** The message overrides the playground applies when its `messages` control is `custom`. */
export const OTP_INPUT_PLAYGROUND_MESSAGES: Partial<KuiOtpInputMessages> = {
  label: 'Login code',
  digit: ({ index, total }) => `Character ${index} of ${total}`,
  verifying: 'Checking the code',
};
