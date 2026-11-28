import {
  type PushFitElbowModelPropsInput,
  pushFitElbowModelPropsSchema,
} from "./schema"

export function getPushFitElbowDimensions(
  input: PushFitElbowModelPropsInput = {},
) {
  const p = pushFitElbowModelPropsSchema.parse(input)
  return {
    ...p,
    colletHousingMargin: (p.bodyOuterDiameter - p.releaseRingOuterDiameter) / 2,
  }
}
