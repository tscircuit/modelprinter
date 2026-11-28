import { type DuctTeeModelPropsInput, ductTeeModelPropsSchema } from "./schema"

export function getDuctTeeDimensions(input: DuctTeeModelPropsInput = {}) {
  const p = ductTeeModelPropsSchema.parse(input)
  return {
    ...p,
    branchTipRadiusFromAxis: p.mainOuterDiameter / 2 + p.branchLength,
  }
}
