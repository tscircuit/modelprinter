import {
  type CartonFlowTrackModelPropsInput,
  cartonFlowTrackModelPropsSchema,
} from "./schema"

export function getCartonFlowTrackDimensions(
  input: CartonFlowTrackModelPropsInput = {},
) {
  const p = cartonFlowTrackModelPropsSchema.parse(input)
  return {
    ...p,
    innerChannelClearWidth: p.width - 2 * p.wallThickness,
  }
}
