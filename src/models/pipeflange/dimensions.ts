import {
  type PipeFlangeModelPropsInput,
  pipeFlangeModelPropsSchema,
} from "./schema"

export function getPipeFlangeDimensions(input: PipeFlangeModelPropsInput = {}) {
  const p = pipeFlangeModelPropsSchema.parse(input)
  return {
    ...p,
    outerBoltEdgeLigament:
      (p.outerDiameter - p.boltCircleDiameter - p.boltHoleDiameter) / 2,
  }
}
