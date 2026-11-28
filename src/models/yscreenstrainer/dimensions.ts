import {
  type YScreenStrainerModelPropsInput,
  yScreenStrainerModelPropsSchema,
} from "./schema"

export function getYScreenStrainerDimensions(
  input: YScreenStrainerModelPropsInput = {},
) {
  const p = yScreenStrainerModelPropsSchema.parse(input)
  return {
    ...p,
    radialScreenClearance:
      (p.screenPocketOuterDiameter - p.nominalPipeSize) / 2,
  }
}
