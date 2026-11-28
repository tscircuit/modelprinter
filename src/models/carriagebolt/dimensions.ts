import {
  type CarriageBoltModelPropsInput,
  carriageBoltModelPropsSchema,
} from "./schema"

export function getCarriageBoltDimensions(
  input: CarriageBoltModelPropsInput = {},
) {
  const p = carriageBoltModelPropsSchema.parse(input)
  return {
    ...p,
    unthreadedGripLength: p.overallShankLength - p.neckLength - p.threadLength,
  }
}
