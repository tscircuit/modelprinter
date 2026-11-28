import {
  type SanitaryBlankCapModelPropsInput,
  sanitaryBlankCapModelPropsSchema,
} from "./schema"

export function getSanitaryBlankCapDimensions(
  input: SanitaryBlankCapModelPropsInput = {},
) {
  const p = sanitaryBlankCapModelPropsSchema.parse(input)
  return {
    ...p,
    rimRadialWidth: (p.flangeOuterDiameter - p.gasketSeatDiameter) / 2,
  }
}
