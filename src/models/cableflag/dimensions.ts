import {
  type CableFlagModelPropsInput,
  cableFlagModelPropsSchema,
} from "./schema"

export function getCableFlagDimensions(input: CableFlagModelPropsInput = {}) {
  const p = cableFlagModelPropsSchema.parse(input)
  return {
    ...p,
    clipOuterDiameter: p.clipInnerDiameter + 2 * p.thickness,
  }
}
