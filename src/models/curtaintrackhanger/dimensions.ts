import {
  type CurtainTrackHangerModelPropsInput,
  curtainTrackHangerModelPropsSchema,
} from "./schema"

export function getCurtainTrackHangerDimensions(
  input: CurtainTrackHangerModelPropsInput = {},
) {
  const p = curtainTrackHangerModelPropsSchema.parse(input)
  return {
    ...p,
    eyeRadialWall: (p.eyeOuterDiameter - p.eyeHoleDiameter) / 2,
  }
}
