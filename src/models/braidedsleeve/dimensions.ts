import {
  type BraidedSleeveModelPropsInput,
  braidedSleeveModelPropsSchema,
} from "./schema"

export function getBraidedSleeveDimensions(
  input: BraidedSleeveModelPropsInput = {},
) {
  const p = braidedSleeveModelPropsSchema.parse(input)
  return {
    ...p,
    radialWall: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
