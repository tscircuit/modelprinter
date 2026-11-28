import {
  type FestoonEndClampModelPropsInput,
  festoonEndClampModelPropsSchema,
} from "./schema"

export function getFestoonEndClampDimensions(
  input: FestoonEndClampModelPropsInput = {},
) {
  const p = festoonEndClampModelPropsSchema.parse(input)
  return {
    ...p,
    outerTrackCollarWidth: p.trackWidth + 2 * p.clipWallThickness,
  }
}
