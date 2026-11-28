import {
  type SlottedLockNutModelPropsInput,
  slottedLockNutModelPropsSchema,
} from "./schema"

export function getSlottedLockNutDimensions(
  input: SlottedLockNutModelPropsInput = {},
) {
  const p = slottedLockNutModelPropsSchema.parse(input)
  return {
    ...p,
    unslottedHexBaseHeight: p.height - p.slotDepth,
  }
}
