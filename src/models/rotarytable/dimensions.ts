import {
  type RotaryTableModelPropsInput,
  rotaryTableModelPropsSchema,
} from "./schema"

export function getRotaryTableDimensions(
  input: RotaryTableModelPropsInput = {},
) {
  const p = rotaryTableModelPropsSchema.parse(input)
  return {
    ...p,
    radialSlotSpan: p.slotRadiusEnd - p.slotRadiusStart,
  }
}
