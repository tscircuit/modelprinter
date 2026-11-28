import {
  type CartonFlowLaneGuideModelPropsInput,
  cartonFlowLaneGuideModelPropsSchema,
} from "./schema"

export function getCartonFlowLaneGuideDimensions(
  input: CartonFlowLaneGuideModelPropsInput = {},
) {
  const p = cartonFlowLaneGuideModelPropsSchema.parse(input)
  return {
    ...p,
    straightGuideRunLength: p.length - p.entryLength,
  }
}
