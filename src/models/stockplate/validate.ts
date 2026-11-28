import type { z } from "zod"

export interface StockPlateShape {
  length: number
  width: number
  thickness: number
  edgeRadius: number
}

export function validateStockPlateProps(
  p: StockPlateShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.edgeRadius >= Math.min(p.length, p.width, p.thickness)) {
    ctx.addIssue({
      code: "custom",
      path: ["edgeRadius"],
      message: "Edge radius consumes flat stock face or plate thickness",
    })
  }
}
