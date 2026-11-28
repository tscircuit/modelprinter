import {
  type ThreadedPipeCouplingModelPropsInput,
  threadedPipeCouplingModelPropsSchema,
} from "./schema"

export function getThreadedPipeCouplingDimensions(
  input: ThreadedPipeCouplingModelPropsInput = {},
) {
  const p = threadedPipeCouplingModelPropsSchema.parse(input)
  return {
    ...p,
    sleeveWallThickness: (p.outerDiameter - p.boreDiameter) / 2,
  }
}
