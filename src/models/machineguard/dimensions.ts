import {
  type MachineGuardModelPropsInput,
  machineGuardModelPropsSchema,
} from "./schema"

export function getMachineGuardDimensions(
  input: MachineGuardModelPropsInput = {},
) {
  const p = machineGuardModelPropsSchema.parse(input)
  return {
    ...p,
    overallSpanWithTabs: p.width + 2 * p.tabWidth,
  }
}
