import {
  type ExpandedMetalModelPropsInput,
  expandedMetalModelPropsSchema,
} from "./schema"

export function getExpandedMetalDimensions(
  input: ExpandedMetalModelPropsInput = {},
) {
  const p = expandedMetalModelPropsSchema.parse(input)
  return {
    ...p,
    clearShortOpening: p.shortDiagonal - 2 * p.strandWidth,
  }
}
