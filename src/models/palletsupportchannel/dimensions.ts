import {
  type PalletSupportChannelModelPropsInput,
  palletSupportChannelModelPropsSchema,
} from "./schema"

export function getPalletSupportChannelDimensions(
  input: PalletSupportChannelModelPropsInput = {},
) {
  const p = palletSupportChannelModelPropsSchema.parse(input)
  return {
    ...p,
    clearBetweenSaddles: p.length - 2 * p.saddleLength,
  }
}
