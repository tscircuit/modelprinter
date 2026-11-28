import {
  type BevelGearModelPropsInput,
  bevelGearModelPropsSchema,
} from "./schema"

export function getBevelGearDimensions(input: BevelGearModelPropsInput = {}) {
  const p = bevelGearModelPropsSchema.parse(input)
  return {
    ...p,
    pitchDiameter: p.teeth * p.module,
  }
}
