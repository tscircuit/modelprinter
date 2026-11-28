import {
  type WeldonToolholderModelPropsInput,
  weldonToolholderModelPropsSchema,
} from "./schema"

export function getWeldonToolholderDimensions(
  input: WeldonToolholderModelPropsInput = {},
) {
  const p = weldonToolholderModelPropsSchema.parse(input)
  return {
    ...p,
    noseWallThickness: (p.bodyDiameter - p.boreDiameter) / 2,
  }
}
