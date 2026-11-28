import {
  type BeamClampModelPropsInput,
  beamClampModelPropsSchema,
} from "./schema"

export function getBeamClampDimensions(input: BeamClampModelPropsInput = {}) {
  const p = beamClampModelPropsSchema.parse(input)
  return {
    ...p,
    totalJawSpan: p.beamWidth + 2 * p.hookDepth,
  }
}
