import {
  type CurtainTrackCeilingClipModelPropsInput,
  curtainTrackCeilingClipModelPropsSchema,
} from "./schema"

export function getCurtainTrackCeilingClipDimensions(
  input: CurtainTrackCeilingClipModelPropsInput = {},
) {
  const p = curtainTrackCeilingClipModelPropsSchema.parse(input)
  return {
    ...p,
    lowerThroatOpening: p.trackWidth - 2 * p.returnLipWidth,
  }
}
