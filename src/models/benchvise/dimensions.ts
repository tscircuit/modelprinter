import {
  type BenchViseModelPropsInput,
  benchViseModelPropsSchema,
} from "./schema"

export function getBenchViseDimensions(input: BenchViseModelPropsInput = {}) {
  const p = benchViseModelPropsSchema.parse(input)
  return {
    ...p,
    baseRadialMargin: (p.swivelBaseDiameter - p.mountBoltCircle) / 2,
  }
}
