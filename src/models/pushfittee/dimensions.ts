import {
  type PushFitTeeModelPropsInput,
  pushFitTeeModelPropsSchema,
} from "./schema"

export function getPushFitTeeDimensions(input: PushFitTeeModelPropsInput = {}) {
  const p = pushFitTeeModelPropsSchema.parse(input)
  return {
    ...p,
    housingRadialMargin: (p.bodyOuterDiameter - p.releaseRingOuterDiameter) / 2,
  }
}
