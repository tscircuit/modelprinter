import {
  type SpindleCartridgeModelPropsInput,
  spindleCartridgeModelPropsSchema,
} from "./schema"

export function getSpindleCartridgeDimensions(
  input: SpindleCartridgeModelPropsInput = {},
) {
  const p = spindleCartridgeModelPropsSchema.parse(input)
  return {
    ...p,
    totalAxialLength: p.length + p.noseLength + p.pilotLength,
  }
}
