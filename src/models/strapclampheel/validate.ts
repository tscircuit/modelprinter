import type { z } from "zod"

export interface StrapClampHeelShape {
  baseLength: number
  baseWidth: number
  height: number
  seatRadius: number
  seatDepth: number
  keyWidth: number
  keyHeight: number
  keyLength: number
}

export function validateStrapClampHeelProps(
  p: StrapClampHeelShape,
  ctx: z.RefinementCtx,
): void {
  if (p.keyWidth >= p.baseWidth || p.keyLength > p.baseLength) {
    ctx.addIssue({
      code: "custom",
      path: ["keyWidth"],
      message: "Underside T-slot key exceeds heel base footprint",
    })
  }
  if (p.seatDepth >= p.height - 5) {
    ctx.addIssue({
      code: "custom",
      path: ["seatDepth"],
      message: "Upper saddle recess breaks through heel block height",
    })
  }
}
