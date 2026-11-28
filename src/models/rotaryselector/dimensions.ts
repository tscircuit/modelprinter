import {
  type RotarySelectorModelPropsInput,
  rotarySelectorModelPropsSchema,
} from "./schema"

export function getRotarySelectorDimensions(
  input: RotarySelectorModelPropsInput = {},
) {
  const p = rotarySelectorModelPropsSchema.parse(input)
  return {
    ...p,
    totalAngularSweep: (p.positions - 1) * p.throwAngle,
  }
}
