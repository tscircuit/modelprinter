import {
  type AnchorPlateModelPropsInput,
  anchorPlateModelPropsSchema,
} from "./schema"

export function getAnchorPlateDimensions(
  input: AnchorPlateModelPropsInput = {},
) {
  const p = anchorPlateModelPropsSchema.parse(input)
  return {
    ...p,
    totalEmbedmentDepth: p.plateThickness + p.studLength,
  }
}
