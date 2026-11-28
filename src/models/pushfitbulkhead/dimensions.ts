import {
  type PushFitBulkheadModelPropsInput,
  pushFitBulkheadModelPropsSchema,
} from "./schema"

export function getPushFitBulkheadDimensions(
  input: PushFitBulkheadModelPropsInput = {},
) {
  const p = pushFitBulkheadModelPropsSchema.parse(input)
  return {
    ...p,
    panelLocknutFlangeAnnulus:
      (p.locknutAcrossFlats - p.panelThreadDiameter) / 2,
  }
}
