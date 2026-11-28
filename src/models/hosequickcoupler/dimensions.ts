import {
  type HoseQuickCouplerModelPropsInput,
  hoseQuickCouplerModelPropsSchema,
} from "./schema"

export function getHoseQuickCouplerDimensions(
  input: HoseQuickCouplerModelPropsInput = {},
) {
  const p = hoseQuickCouplerModelPropsSchema.parse(input)
  return {
    ...p,
    socketHousingRadialWall:
      (p.sleeveOuterDiameter - p.matingPlugOuterDiameter) / 2,
  }
}
