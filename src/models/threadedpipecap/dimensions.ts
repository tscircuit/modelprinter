import {
  type ThreadedPipeCapModelPropsInput,
  threadedPipeCapModelPropsSchema,
} from "./schema"

export function getThreadedPipeCapDimensions(
  input: ThreadedPipeCapModelPropsInput = {},
) {
  const p = threadedPipeCapModelPropsSchema.parse(input)
  return {
    ...p,
    internalSocketDepth: p.overallHeight - p.closedEndThickness,
  }
}
