import {
  type FoldedFinHeatsinkModelPropsInput,
  foldedFinHeatsinkModelPropsSchema,
} from "./schema"

export function getFoldedFinHeatsinkDimensions(
  input: FoldedFinHeatsinkModelPropsInput = {},
) {
  const p = foldedFinHeatsinkModelPropsSchema.parse(input)
  return {
    ...p,
    finHeight: p.height - p.baseThickness,
  }
}
