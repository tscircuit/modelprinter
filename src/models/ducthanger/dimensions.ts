import {
  type DuctHangerModelPropsInput,
  ductHangerModelPropsSchema,
} from "./schema"

export function getDuctHangerDimensions(input: DuctHangerModelPropsInput = {}) {
  const p = ductHangerModelPropsSchema.parse(input)
  return {
    ...p,
    totalSuspensionSpan: p.dropLength + p.ductOuterDiameter,
  }
}
