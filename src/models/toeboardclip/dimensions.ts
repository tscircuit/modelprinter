import {
  type ToeboardClipModelPropsInput,
  toeboardClipModelPropsSchema,
} from "./schema"

export function getToeboardClipDimensions(
  input: ToeboardClipModelPropsInput = {},
) {
  const p = toeboardClipModelPropsSchema.parse(input)
  return {
    ...p,
    outerSaddleDiameter: p.postOuterDiameter + 2 * p.stripThickness,
  }
}
