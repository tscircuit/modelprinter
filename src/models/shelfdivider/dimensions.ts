import {
  type ShelfDividerModelPropsInput,
  shelfDividerModelPropsSchema,
} from "./schema"

export function getShelfDividerDimensions(
  input: ShelfDividerModelPropsInput = {},
) {
  const p = shelfDividerModelPropsSchema.parse(input)
  return {
    ...p,
    endOverhangPerSide: (p.depth - p.hookGap) / 2,
  }
}
