import {
  type PushFitUnionModelPropsInput,
  pushFitUnionModelPropsSchema,
} from "./schema"

export function getPushFitUnionDimensions(
  input: PushFitUnionModelPropsInput = {},
) {
  const p = pushFitUnionModelPropsSchema.parse(input)
  return {
    ...p,
    housingRadialWall: (p.bodyOuterDiameter - p.tubeOuterDiameter) / 2,
  }
}
