import {
  type PipeNippleModelPropsInput,
  pipeNippleModelPropsSchema,
} from "./schema"

export function getPipeNippleDimensions(input: PipeNippleModelPropsInput = {}) {
  const p = pipeNippleModelPropsSchema.parse(input)
  return {
    ...p,
    pipeScheduleWallThickness: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
