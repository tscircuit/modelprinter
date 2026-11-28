import {
  type FaceplateArborModelPropsInput,
  faceplateArborModelPropsSchema,
} from "./schema"

export function getFaceplateArborDimensions(
  input: FaceplateArborModelPropsInput = {},
) {
  const p = faceplateArborModelPropsSchema.parse(input)
  return {
    ...p,
    overallLength: p.shankLength + p.plateThickness,
  }
}
