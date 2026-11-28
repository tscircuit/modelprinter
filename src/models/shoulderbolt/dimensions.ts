import {
  type ShoulderBoltModelPropsInput,
  shoulderBoltModelPropsSchema,
} from "./schema"

export function getShoulderBoltDimensions(
  input: ShoulderBoltModelPropsInput = {},
) {
  const p = shoulderBoltModelPropsSchema.parse(input)
  return {
    ...p,
    underHeadBearingAnnulus: (p.headOuterDiameter - p.shoulderDiameter) / 2,
  }
}
