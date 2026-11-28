import { type RivnutModelPropsInput, rivnutModelPropsSchema } from "./schema"

export function getRivnutDimensions(input: RivnutModelPropsInput = {}) {
  const p = rivnutModelPropsSchema.parse(input)
  return {
    ...p,
    collapsibleZoneLength: p.overallLength - p.flangeHeight - p.threadLength,
  }
}
