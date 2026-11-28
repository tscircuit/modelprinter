import {
  type ExpandingMandrelModelPropsInput,
  expandingMandrelModelPropsSchema,
} from "./schema"

export function getExpandingMandrelDimensions(
  input: ExpandingMandrelModelPropsInput = {},
) {
  const p = expandingMandrelModelPropsSchema.parse(input)
  return {
    ...p,
    workingBodyLength: p.length - p.shankLength,
  }
}
