import {
  type SpiralRingModelPropsInput,
  spiralRingModelPropsSchema,
} from "./schema"

export function getSpiralRingDimensions(input: SpiralRingModelPropsInput = {}) {
  const p = spiralRingModelPropsSchema.parse(input)
  return {
    ...p,
    radialSectionWidth: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
