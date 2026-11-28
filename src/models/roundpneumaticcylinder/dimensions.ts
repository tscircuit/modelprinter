import {
  type RoundPneumaticCylinderModelPropsInput,
  roundPneumaticCylinderModelPropsSchema,
} from "./schema"

export function getRoundPneumaticCylinderDimensions(
  input: RoundPneumaticCylinderModelPropsInput = {},
) {
  const p = roundPneumaticCylinderModelPropsSchema.parse(input)
  return {
    ...p,
    barrelWallThickness: (p.barrelOuterDiameter - p.boreDiameter) / 2,
  }
}
