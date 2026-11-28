import {
  type ShelfCrossBraceModelPropsInput,
  shelfCrossBraceModelPropsSchema,
} from "./schema"

export function getShelfCrossBraceDimensions(
  input: ShelfCrossBraceModelPropsInput = {},
) {
  const p = shelfCrossBraceModelPropsSchema.parse(input)
  return {
    ...p,
    diagonalCenterSpan: Math.hypot(p.bayWidth, p.bayHeight),
  }
}
