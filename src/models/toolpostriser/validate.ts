import type { z } from "zod"

export interface ToolpostRiserShape {
  width: number
  length: number
  height: number
  topRegisterDiameter: number
  registerHeight: number
  dovetailWidth: number
  dovetailHeight: number
  dovetailAngle: number
  baseSlotWidth: number
  baseSlotLength: number
}

export function validateToolpostRiserProps(
  p: ToolpostRiserShape,
  ctx: z.RefinementCtx,
): void {
  if (p.topRegisterDiameter >= Math.min(p.width, p.length) - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["topRegisterDiameter"],
      message: "Top locating boss exceeds riser deck footprint",
    })
  }
  if (p.baseSlotWidth >= p.width - 10 || p.baseSlotLength > p.length) {
    ctx.addIssue({
      code: "custom",
      path: ["baseSlotWidth"],
      message: "Underside T-slot keyway breaks through riser base",
    })
  }
}
