import {
  type ShelfTrussModelPropsInput,
  shelfTrussModelPropsSchema,
} from "./schema"

export function getShelfTrussDimensions(input: ShelfTrussModelPropsInput = {}) {
  const p = shelfTrussModelPropsSchema.parse(input)
  return {
    ...p,
    clearWebHeight: p.height - 2 * p.wireDiameter,
  }
}
