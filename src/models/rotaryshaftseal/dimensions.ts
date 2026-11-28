import {
  type RotaryShaftSealModelPropsInput,
  rotaryShaftSealModelPropsSchema,
} from "./schema"

export function getRotaryShaftSealDimensions(
  input: RotaryShaftSealModelPropsInput = {},
) {
  const p = rotaryShaftSealModelPropsSchema.parse(input)
  return {
    ...p,
    elastomerRadialCavity:
      (p.outerDiameter - 2 * p.caseThickness - p.lipOuterDiameter) / 2,
  }
}
