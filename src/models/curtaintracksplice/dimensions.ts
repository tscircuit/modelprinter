import {
  type CurtainTrackSpliceModelPropsInput,
  curtainTrackSpliceModelPropsSchema,
} from "./schema"

export function getCurtainTrackSpliceDimensions(
  input: CurtainTrackSpliceModelPropsInput = {},
) {
  const p = curtainTrackSpliceModelPropsSchema.parse(input)
  return {
    ...p,
    outerWidth: p.insideWidth + 2 * p.thickness,
  }
}
