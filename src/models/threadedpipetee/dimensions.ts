import {
  type ThreadedPipeTeeModelPropsInput,
  threadedPipeTeeModelPropsSchema,
} from "./schema"

export function getThreadedPipeTeeDimensions(
  input: ThreadedPipeTeeModelPropsInput = {},
) {
  const p = threadedPipeTeeModelPropsSchema.parse(input)
  return {
    ...p,
    teeWallThickness: (p.bodyOuterDiameter - p.flowBoreDiameter) / 2,
  }
}
