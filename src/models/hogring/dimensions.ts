import { type HogRingModelPropsInput, hogRingModelPropsSchema } from "./schema"

export function getHogRingDimensions(input: HogRingModelPropsInput = {}) {
  const p = hogRingModelPropsSchema.parse(input)
  return {
    ...p,
    innerClearSpan: p.width - 2 * p.wireDiameter,
  }
}
