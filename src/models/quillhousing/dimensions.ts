import {
  type QuillHousingModelPropsInput,
  quillHousingModelPropsSchema,
} from "./schema"

export function getQuillHousingDimensions(
  input: QuillHousingModelPropsInput = {},
) {
  const p = quillHousingModelPropsSchema.parse(input)
  return {
    ...p,
    barrelWallThickness: (p.outerDiameter - p.boreDiameter) / 2,
  }
}
