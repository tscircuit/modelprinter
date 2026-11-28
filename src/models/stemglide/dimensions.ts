import {
  type StemGlideModelPropsInput,
  stemGlideModelPropsSchema,
} from "./schema"

export function getStemGlideDimensions(input: StemGlideModelPropsInput = {}) {
  const p = stemGlideModelPropsSchema.parse(input)
  return {
    ...p,
    overallHeight: p.padHeight + p.stemLength,
  }
}
