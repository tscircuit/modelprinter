import {
  type SpindleNoseAdapterModelPropsInput,
  spindleNoseAdapterModelPropsSchema,
} from "./schema"

export function getSpindleNoseAdapterDimensions(
  input: SpindleNoseAdapterModelPropsInput = {},
) {
  const p = spindleNoseAdapterModelPropsSchema.parse(input)
  return {
    ...p,
    totalPlateHeight: p.thickness + p.pilotHeight,
  }
}
