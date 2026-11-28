import {
  type UCupRodSealModelPropsInput,
  uCupRodSealModelPropsSchema,
} from "./schema"

export function getUCupRodSealDimensions(
  input: UCupRodSealModelPropsInput = {},
) {
  const p = uCupRodSealModelPropsSchema.parse(input)
  return {
    ...p,
    radialCrossSection: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
