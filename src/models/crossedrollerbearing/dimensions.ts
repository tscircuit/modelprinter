import {
  type CrossedRollerBearingModelPropsInput,
  crossedRollerBearingModelPropsSchema,
} from "./schema"

export function getCrossedRollerBearingDimensions(
  input: CrossedRollerBearingModelPropsInput = {},
) {
  const p = crossedRollerBearingModelPropsSchema.parse(input)
  return {
    ...p,
    radialSectionThickness: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
