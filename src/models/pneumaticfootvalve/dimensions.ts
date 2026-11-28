import {
  type PneumaticFootValveModelPropsInput,
  pneumaticFootValveModelPropsSchema,
} from "./schema"

export function getPneumaticFootValveDimensions(
  input: PneumaticFootValveModelPropsInput = {},
) {
  const p = pneumaticFootValveModelPropsSchema.parse(input)
  return {
    ...p,
    baseEdgeMarginX: (p.length - p.holePitchX) / 2,
  }
}
