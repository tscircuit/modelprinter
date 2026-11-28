import {
  type PushFitBanjoModelPropsInput,
  pushFitBanjoModelPropsSchema,
} from "./schema"

export function getPushFitBanjoDimensions(
  input: PushFitBanjoModelPropsInput = {},
) {
  const p = pushFitBanjoModelPropsSchema.parse(input)
  return {
    ...p,
    banjoAnnularWall: (p.banjoEyeOuterDiameter - p.boltThreadDiameter) / 2,
  }
}
