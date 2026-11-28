import { type DuctWyeModelPropsInput, ductWyeModelPropsSchema } from "./schema"

export function getDuctWyeDimensions(input: DuctWyeModelPropsInput = {}) {
  const p = ductWyeModelPropsSchema.parse(input)
  return {
    ...p,
    mainInnerDiameter: p.mainOuterDiameter - 2 * p.wallThickness,
  }
}
