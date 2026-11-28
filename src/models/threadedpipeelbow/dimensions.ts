import {
  type ThreadedPipeElbowModelPropsInput,
  threadedPipeElbowModelPropsSchema,
} from "./schema"

export function getThreadedPipeElbowDimensions(
  input: ThreadedPipeElbowModelPropsInput = {},
) {
  const p = threadedPipeElbowModelPropsSchema.parse(input)
  return {
    ...p,
    elbowWallThickness: (p.bodyOuterDiameter - p.flowBoreDiameter) / 2,
  }
}
