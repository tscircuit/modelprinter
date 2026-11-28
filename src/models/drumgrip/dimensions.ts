import {
  type DrumGripModelPropsInput,
  drumGripModelPropsSchema,
} from "./schema"

export function getDrumGripDimensions(input: DrumGripModelPropsInput = {}) {
  const p = drumGripModelPropsSchema.parse(input)
  return {
    ...p,
    innerChimeCatchSpan: p.span - 2 * p.jawLipDepth,
  }
}
