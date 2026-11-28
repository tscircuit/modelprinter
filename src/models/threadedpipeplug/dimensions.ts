import {
  type ThreadedPipePlugModelPropsInput,
  threadedPipePlugModelPropsSchema,
} from "./schema"

export function getThreadedPipePlugDimensions(
  input: ThreadedPipePlugModelPropsInput = {},
) {
  const p = threadedPipePlugModelPropsSchema.parse(input)
  return {
    ...p,
    threadedShankLength: p.overallHeight - p.headHeight,
  }
}
