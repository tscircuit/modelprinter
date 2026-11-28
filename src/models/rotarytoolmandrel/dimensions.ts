import {
  type RotaryToolMandrelModelPropsInput,
  rotaryToolMandrelModelPropsSchema,
} from "./schema"

export function getRotaryToolMandrelDimensions(
  input: RotaryToolMandrelModelPropsInput = {},
) {
  const p = rotaryToolMandrelModelPropsSchema.parse(input)
  return {
    ...p,
    clampingWasherAnnulus: (p.headDiameter - p.bossDiameter) / 2,
  }
}
