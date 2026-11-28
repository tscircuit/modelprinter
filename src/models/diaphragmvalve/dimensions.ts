import {
  type DiaphragmValveModelPropsInput,
  diaphragmValveModelPropsSchema,
} from "./schema"

export function getDiaphragmValveDimensions(
  input: DiaphragmValveModelPropsInput = {},
) {
  const p = diaphragmValveModelPropsSchema.parse(input)
  return {
    ...p,
    spigotWallThickness: (p.spigotOuterDiameter - p.boreDiameter) / 2,
  }
}
