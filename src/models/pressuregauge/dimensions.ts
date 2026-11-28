import {
  type PressureGaugeModelPropsInput,
  pressureGaugeModelPropsSchema,
} from "./schema"

export function getPressureGaugeDimensions(
  input: PressureGaugeModelPropsInput = {},
) {
  const p = pressureGaugeModelPropsSchema.parse(input)
  return {
    ...p,
    bezelRadialOverhang: (p.bezelOuterDiameter - p.dialOuterDiameter) / 2,
  }
}
