import {
  type InlineCheckValveModelPropsInput,
  inlineCheckValveModelPropsSchema,
} from "./schema"

export function getInlineCheckValveDimensions(
  input: InlineCheckValveModelPropsInput = {},
) {
  const p = inlineCheckValveModelPropsSchema.parse(input)
  return {
    ...p,
    housingWallThickness: (p.bodyOuterDiameter - p.seatBoreDiameter) / 2,
  }
}
