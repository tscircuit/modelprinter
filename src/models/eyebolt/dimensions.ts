import { type EyeBoltModelPropsInput, eyeBoltModelPropsSchema } from "./schema"

export function getEyeBoltDimensions(input: EyeBoltModelPropsInput = {}) {
  const p = eyeBoltModelPropsSchema.parse(input)
  return {
    ...p,
    eyeOuterDiameter: p.eyeInnerDiameter + 2 * p.eyeSectionDiameter,
  }
}
