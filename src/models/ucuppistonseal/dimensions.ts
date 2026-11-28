import {
  type UCupPistonSealModelPropsInput,
  uCupPistonSealModelPropsSchema,
} from "./schema"

export function getUCupPistonSealDimensions(
  input: UCupPistonSealModelPropsInput = {},
) {
  const p = uCupPistonSealModelPropsSchema.parse(input)
  return {
    ...p,
    radialCrossSection: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
