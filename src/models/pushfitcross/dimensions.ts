import {
  type PushFitCrossModelPropsInput,
  pushFitCrossModelPropsSchema,
} from "./schema"

export function getPushFitCrossDimensions(
  input: PushFitCrossModelPropsInput = {},
) {
  const p = pushFitCrossModelPropsSchema.parse(input)
  return {
    ...p,
    singleArmReach: p.armSpan / 2,
  }
}
