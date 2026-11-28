import type { z } from "zod"

export interface BarStockDividerShape {
  railLength: number
  loopHeight: number
  loopWidth: number
  loops: number
  loopPitch: number
  wireDiameter: number
  hookDepth: number
  hookThroat: number
  hookWidth: number
}

export function validateBarStockDividerProps(
  p: BarStockDividerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.loopWidth >= p.loopPitch) {
    ctx.addIssue({
      code: "custom",
      path: ["loopWidth"],
      message: "Divider U-loop width overlaps adjacent loop station",
    })
  }
  if ((p.loops - 1) * p.loopPitch + p.loopWidth > p.railLength) {
    ctx.addIssue({
      code: "custom",
      path: ["loops"],
      message: "Total divider loop array exceeds support rail length",
    })
  }
  if (p.wireDiameter * 3 >= p.loopWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["wireDiameter"],
      message:
        "Wire diameter leaves no inner bend clearance across divider loop",
    })
  }
}
