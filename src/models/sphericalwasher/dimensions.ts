import {
  type SphericalWasherModelPropsInput,
  sphericalWasherModelPropsSchema,
} from "./schema"

export function getSphericalWasherDimensions(
  input: SphericalWasherModelPropsInput = {},
) {
  const p = sphericalWasherModelPropsSchema.parse(input)
  return {
    ...p,
    annularBearingWidth: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
