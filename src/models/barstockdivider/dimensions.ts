import {
  type BarStockDividerModelPropsInput,
  barStockDividerModelPropsSchema,
} from "./schema"

export function getBarStockDividerDimensions(
  input: BarStockDividerModelPropsInput = {},
) {
  const p = barStockDividerModelPropsSchema.parse(input)
  return {
    ...p,
    clearBayBetweenLoops: p.loopPitch - p.loopWidth,
  }
}
