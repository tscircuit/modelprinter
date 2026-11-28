import {
  type SafetyClipModelPropsInput,
  safetyClipModelPropsSchema,
} from "./schema"

export function getSafetyClipDimensions(input: SafetyClipModelPropsInput = {}) {
  const p = safetyClipModelPropsSchema.parse(input)
  return {
    ...p,
    outerFoldHeight: p.jawGap + 2 * p.stripThickness,
  }
}
