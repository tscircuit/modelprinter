import {
  type SwageNutModelPropsInput,
  swageNutModelPropsSchema,
} from "./schema"

export function getSwageNutDimensions(input: SwageNutModelPropsInput = {}) {
  const p = swageNutModelPropsSchema.parse(input)
  return {
    ...p,
    totalAxialHeight: p.bodyHeight + p.flangeHeight + p.neckLength,
  }
}
