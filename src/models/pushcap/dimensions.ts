import { type PushCapModelPropsInput, pushCapModelPropsSchema } from "./schema"

export function getPushCapDimensions(input: PushCapModelPropsInput = {}) {
  const p = pushCapModelPropsSchema.parse(input)
  return {
    ...p,
    radialRimClearance: (p.outerDiameter - p.rootInnerDiameter) / 2,
  }
}
