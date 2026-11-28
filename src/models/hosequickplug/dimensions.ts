import {
  type HoseQuickPlugModelPropsInput,
  hoseQuickPlugModelPropsSchema,
} from "./schema"

export function getHoseQuickPlugDimensions(
  input: HoseQuickPlugModelPropsInput = {},
) {
  const p = hoseQuickPlugModelPropsSchema.parse(input)
  return {
    ...p,
    radialDetentShoulderDepth:
      (p.plugOuterDiameter - p.lockingGrooveRootDiameter) / 2,
  }
}
