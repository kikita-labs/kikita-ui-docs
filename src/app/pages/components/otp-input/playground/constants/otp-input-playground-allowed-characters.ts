/** The expressions behind the `allowedCharacters` control; letters also need `integerOnly` off. */
export const OTP_INPUT_PLAYGROUND_ALLOWED_CHARACTERS = {
  any: undefined,
  '0-9 A-F': /[0-9A-F]/,
  '1-9': /[1-9]/,
} as const;
