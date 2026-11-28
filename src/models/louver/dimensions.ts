import { type LouverModelPropsInput, louverModelPropsSchema } from "./schema"

export function getLouverDimensions(input: LouverModelPropsInput = {}) {
  const p = louverModelPropsSchema.parse(input)
  return {
    ...p,
    flangeBorderWidth: (p.faceWidth - p.neckWidth) / 2,
  }
}
