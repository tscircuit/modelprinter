import {
  type CeilingAnchorModelPropsInput,
  ceilingAnchorModelPropsSchema,
} from "./schema"

export function getCeilingAnchorDimensions(
  input: CeilingAnchorModelPropsInput = {},
) {
  const p = ceilingAnchorModelPropsSchema.parse(input)
  return {
    ...p,
    eyeOuterDiameter: p.eyeInnerDiameter + 2 * p.eyeWireDiameter,
  }
}
