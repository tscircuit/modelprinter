import {
  type CrossSlideViseModelPropsInput,
  crossSlideViseModelPropsSchema,
} from "./schema"

export function getCrossSlideViseDimensions(
  input: CrossSlideViseModelPropsInput = {},
) {
  const p = crossSlideViseModelPropsSchema.parse(input)
  return {
    ...p,
    slideStackHeight: p.height - p.jawHeight,
  }
}
