import {
  type RodEndBearingModelPropsInput,
  rodEndBearingModelPropsSchema,
} from "./schema"

export function getRodEndBearingDimensions(
  input: RodEndBearingModelPropsInput = {},
) {
  const p = rodEndBearingModelPropsSchema.parse(input)
  return {
    ...p,
    eyeRingRadialWall: (p.housingOuterWidth - p.boreDiameter) / 2,
  }
}
