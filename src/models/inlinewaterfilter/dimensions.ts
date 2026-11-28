import {
  type InlineWaterFilterModelPropsInput,
  inlineWaterFilterModelPropsSchema,
} from "./schema"

export function getInlineWaterFilterDimensions(
  input: InlineWaterFilterModelPropsInput = {},
) {
  const p = inlineWaterFilterModelPropsSchema.parse(input)
  return {
    ...p,
    activeCanisterBarrelLength: p.overallLength - 2 * p.endCapLength,
  }
}
