import {
  type PinchValveModelPropsInput,
  pinchValveModelPropsSchema,
} from "./schema"

export function getPinchValveDimensions(input: PinchValveModelPropsInput = {}) {
  const p = pinchValveModelPropsSchema.parse(input)
  return {
    ...p,
    radialTubeClearance: (p.tubeChannelDiameter - p.hoseOuterDiameter) / 2,
  }
}
