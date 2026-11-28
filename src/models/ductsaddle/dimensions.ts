import {
  type DuctSaddleModelPropsInput,
  ductSaddleModelPropsSchema,
} from "./schema"

export function getDuctSaddleDimensions(input: DuctSaddleModelPropsInput = {}) {
  const p = ductSaddleModelPropsSchema.parse(input)
  return {
    ...p,
    baseEndMargin: (p.baseLength - p.holePitch) / 2,
  }
}
