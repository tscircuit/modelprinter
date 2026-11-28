import {
  type WeldonLiftingTrunnionModelPropsInput,
  weldonLiftingTrunnionModelPropsSchema,
} from "./schema"

export function getWeldonLiftingTrunnionDimensions(
  input: WeldonLiftingTrunnionModelPropsInput = {},
) {
  const p = weldonLiftingTrunnionModelPropsSchema.parse(input)
  return {
    ...p,
    capRadialLip: (p.capDiameter - p.pinDiameter) / 2,
  }
}
