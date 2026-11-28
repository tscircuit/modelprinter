import {
  type ThreadedPipeUnionModelPropsInput,
  threadedPipeUnionModelPropsSchema,
} from "./schema"

export function getThreadedPipeUnionDimensions(
  input: ThreadedPipeUnionModelPropsInput = {},
) {
  const p = threadedPipeUnionModelPropsSchema.parse(input)
  return {
    ...p,
    exposedTailpieceSpan: p.overallLength - p.unionNutLength,
  }
}
