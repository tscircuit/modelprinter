import type { z } from "zod"

export interface ExpandingMandrelShape {
  shankDiameter: number
  shankLength: number
  length: number
  gripOuterDiameter: number
  gripLength: number
  segments: number
  slotWidth: number
  coneHalfAngle: number
  coneLength: number
  drawThreadDiameter: number
}

export function validateExpandingMandrelProps(
  p: ExpandingMandrelShape,
  ctx: z.RefinementCtx,
): void {
  if (p.drawThreadDiameter >= p.gripOuterDiameter - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["drawThreadDiameter"],
      message: "Internal drawbar thread breaks through segmented collet sleeve",
    })
  }
  if (p.shankLength + p.gripLength >= p.length) {
    ctx.addIssue({
      code: "custom",
      path: ["length"],
      message:
        "Shank and expanding collet sleeve exceed overall mandrel length",
    })
  }
}
