import {
  type StockPlateModelPropsInput,
  stockPlateModelPropsSchema,
} from "./schema"

export function getStockPlateDimensions(input: StockPlateModelPropsInput = {}) {
  const p = stockPlateModelPropsSchema.parse(input)
  return {
    ...p,
    flatTopSpanWidth: p.width - 2 * p.edgeRadius,
  }
}
