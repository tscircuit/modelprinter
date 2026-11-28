import {
  type MachineViseModelPropsInput,
  machineViseModelPropsSchema,
} from "./schema"

export function getMachineViseDimensions(
  input: MachineViseModelPropsInput = {},
) {
  const p = machineViseModelPropsSchema.parse(input)
  return {
    ...p,
    bedBaseHeight: p.overallHeight - p.jawHeight,
  }
}
