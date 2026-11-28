import {
  type ShellMillArborModelPropsInput,
  shellMillArborModelPropsSchema,
} from "./schema"

export function getShellMillArborDimensions(
  input: ShellMillArborModelPropsInput = {},
) {
  const p = shellMillArborModelPropsSchema.parse(input)
  return {
    ...p,
    shoulderAnnularWidth: (p.flangeDiameter - p.pilotDiameter) / 2,
  }
}
