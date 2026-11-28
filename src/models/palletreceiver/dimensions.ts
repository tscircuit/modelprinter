import {
  type PalletReceiverModelPropsInput,
  palletReceiverModelPropsSchema,
} from "./schema"

export function getPalletReceiverDimensions(
  input: PalletReceiverModelPropsInput = {},
) {
  const p = palletReceiverModelPropsSchema.parse(input)
  return {
    ...p,
    baseBodyHeight: p.height - p.railHeight,
  }
}
