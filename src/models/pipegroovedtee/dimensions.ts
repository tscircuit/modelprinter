import {
  type PipeGroovedTeeModelPropsInput,
  pipeGroovedTeeModelPropsSchema,
} from "./schema"

export function getPipeGroovedTeeDimensions(
  input: PipeGroovedTeeModelPropsInput = {},
) {
  const p = pipeGroovedTeeModelPropsSchema.parse(input)
  return {
    ...p,
    innerRunBore: p.pipeOuterDiameter - 2 * p.wallThickness,
  }
}
