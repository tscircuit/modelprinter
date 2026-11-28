import {
  type ViseQuickChangeReceiverModelPropsInput,
  viseQuickChangeReceiverModelPropsSchema,
} from "./schema"

export function getViseQuickChangeReceiverDimensions(
  input: ViseQuickChangeReceiverModelPropsInput = {},
) {
  const p = viseQuickChangeReceiverModelPropsSchema.parse(input)
  return {
    ...p,
    pocketFloorWeb: p.height - p.dovetailDepth,
  }
}
