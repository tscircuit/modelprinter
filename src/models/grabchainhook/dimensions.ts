import {
  type GrabChainHookModelPropsInput,
  grabChainHookModelPropsSchema,
} from "./schema"

export function getGrabChainHookDimensions(
  input: GrabChainHookModelPropsInput = {},
) {
  const p = grabChainHookModelPropsSchema.parse(input)
  return {
    ...p,
    eyeRingWall: (p.eyeOuterDiameter - p.eyeInnerDiameter) / 2,
  }
}
