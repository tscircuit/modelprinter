import {
  type RollerSprocketModelPropsInput,
  rollerSprocketModelPropsSchema,
} from "./schema"

export function getRollerSprocketDimensions(
  input: RollerSprocketModelPropsInput = {},
) {
  const p = rollerSprocketModelPropsSchema.parse(input)
  return {
    ...p,
    radialToothHeight: (p.tipOuterDiameter - p.rootDiameter) / 2,
  }
}
