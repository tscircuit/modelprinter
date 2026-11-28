import {
  type ZeroPointClampModelPropsInput,
  zeroPointClampModelPropsSchema,
} from "./schema"

export function getZeroPointClampDimensions(
  input: ZeroPointClampModelPropsInput = {},
) {
  const p = zeroPointClampModelPropsSchema.parse(input)
  return {
    ...p,
    flangeRadialOverhang: (p.flangeDiameter - p.outerDiameter) / 2,
  }
}
