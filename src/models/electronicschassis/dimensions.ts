import {
  type ElectronicsChassisModelPropsInput,
  electronicsChassisModelPropsSchema,
} from "./schema"

export function getElectronicsChassisDimensions(
  input: ElectronicsChassisModelPropsInput = {},
) {
  const p = electronicsChassisModelPropsSchema.parse(input)
  return {
    ...p,
    topAccessClearOpening: p.width - 2 * p.topReturnFlangeWidth,
  }
}
