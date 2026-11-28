import {
  type RackCaseModelPropsInput,
  rackCaseModelPropsSchema,
} from "./schema"

export function getRackCaseDimensions(input: RackCaseModelPropsInput = {}) {
  const p = rackCaseModelPropsSchema.parse(input)
  return {
    ...p,
    singleEarProjectionWidth: (p.panelSpanWidth - p.chassisBodyWidth) / 2,
  }
}
