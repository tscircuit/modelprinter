import type { z } from "zod"

export interface PushCapShape {
  shaftDiameter: number
  rootInnerDiameter: number
  outerDiameter: number
  height: number
  wallThickness: number
  teeth: number
  toothLength: number
  toothAngle: number
  closedCap: boolean
}

export function validatePushCapProps(
  p: PushCapShape,
  ctx: z.RefinementCtx,
): void {
  if (p.rootInnerDiameter >= p.outerDiameter - 2 * p.wallThickness + 0.01) {
    ctx.addIssue({
      code: "custom",
      path: ["rootInnerDiameter"],
      message: "Tooth root diameter exceeds cylindrical cap inner wall",
    })
  }
  if (p.shaftDiameter >= p.rootInnerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["shaftDiameter"],
      message: "Shaft diameter exceeds internal spring-tooth root bore",
    })
  }
}
