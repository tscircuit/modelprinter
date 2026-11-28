import type { z } from "zod"

export interface ToolholderWedgeShape {
  length: number
  width: number
  height: number
  tipThickness: number
  wedgeAngle: number
  holes: number
  holeDiameter: number
  holePitch: number
  captiveCounterboreDiameter: number
  captiveCounterboreDepth: number
}

export function validateToolholderWedgeProps(
  p: ToolholderWedgeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.tipThickness >= p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["tipThickness"],
      message: "Tapered wedge tip must be narrower than thick heel width",
    })
  }
  if (
    p.captiveCounterboreDiameter <= p.holeDiameter ||
    p.holePitch + p.captiveCounterboreDiameter > p.length - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["captiveCounterboreDiameter"],
      message: "Captive counterbores overlap or break through wedge length",
    })
  }
}
