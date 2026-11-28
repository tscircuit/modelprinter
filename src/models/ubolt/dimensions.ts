import { type UBoltModelPropsInput, uBoltModelPropsSchema } from "./schema"

export function getUBoltDimensions(input: UBoltModelPropsInput = {}) {
  const p = uBoltModelPropsSchema.parse(input)
  return {
    ...p,
    insidePipeClearance: p.legCenterSpan - p.rodThreadDiameter,
  }
}
