import {
  type DuctGrilleModelPropsInput,
  ductGrilleModelPropsSchema,
} from "./schema"

export function getDuctGrilleDimensions(input: DuctGrilleModelPropsInput = {}) {
  const p = ductGrilleModelPropsSchema.parse(input)
  return {
    ...p,
    flangeMarginX: (p.faceWidth - p.neckWidth) / 2,
  }
}
