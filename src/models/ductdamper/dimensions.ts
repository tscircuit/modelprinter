import {
  type DuctDamperModelPropsInput,
  ductDamperModelPropsSchema,
} from "./schema"

export function getDuctDamperDimensions(input: DuctDamperModelPropsInput = {}) {
  const p = ductDamperModelPropsSchema.parse(input)
  return {
    ...p,
    innerBoreDiameter: p.outerDiameter - 2 * p.wallThickness,
  }
}
