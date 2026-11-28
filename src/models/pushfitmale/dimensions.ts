import {
  type PushFitMaleModelPropsInput,
  pushFitMaleModelPropsSchema,
} from "./schema"

export function getPushFitMaleDimensions(
  input: PushFitMaleModelPropsInput = {},
) {
  const p = pushFitMaleModelPropsSchema.parse(input)
  return {
    ...p,
    colletAnnularLip: (p.releaseRingOuterDiameter - p.tubeOuterDiameter) / 2,
  }
}
