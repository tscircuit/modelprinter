import type { z } from "zod"

export interface ScaffoldPutlogCouplerShape {
  tubeOuterDiameter: number
  wrapAngle: number
  saddleThickness: number
  saddleWidth: number
  hingePinDiameter: number
  clampThreadDiameter: number
  bearerWidth: number
  bearerDepth: number
  hookDepth: number
}

export function validateScaffoldPutlogCouplerProps(
  p: ScaffoldPutlogCouplerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.hingePinDiameter >= p.saddleWidth / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["hingePinDiameter"],
      message: "Hinge pin diameter exceeds saddle knuckle width",
    })
  }
  if (p.hookDepth > p.bearerDepth) {
    ctx.addIssue({
      code: "custom",
      path: ["hookDepth"],
      message: "Putlog retaining lip depth exceeds bearer cradle height",
    })
  }
}
