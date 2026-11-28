import { type SClipModelPropsInput, sClipModelPropsSchema } from "./schema"

export function getSClipDimensions(input: SClipModelPropsInput = {}) {
  const p = sClipModelPropsSchema.parse(input)
  return {
    ...p,
    hookOuterSpan: 2 * p.endHookRadius + p.wireDiameter,
  }
}
