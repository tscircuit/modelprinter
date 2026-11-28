import {
  type VentHoodModelPropsInput,
  ventHoodModelPropsSchema,
} from "./schema"

export function getVentHoodDimensions(input: VentHoodModelPropsInput = {}) {
  const p = ventHoodModelPropsSchema.parse(input)
  return {
    ...p,
    totalFrontToBackEnvelope: p.hoodDepth + p.neckLength,
  }
}
