import type { z } from "zod"

export interface WireCornerCollarShape {
  bottomInnerDiameter: number
  topInnerDiameter: number
  height: number
  wallThickness: number
  arms: number
  armLength: number
  wireDiameter: number
  armAngle: number
  armZ: number
}

export function validateWireCornerCollarProps(
  p: WireCornerCollarShape,
  ctx: z.RefinementCtx,
): void {
  if (p.topInnerDiameter >= p.bottomInnerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["topInnerDiameter"],
      message:
        "Tapered post socket top inner diameter must be smaller than bottom inner diameter",
    })
  }
  if (
    p.armZ - p.wireDiameter / 2 <= 0 ||
    p.armZ + p.wireDiameter / 2 >= p.height
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["armZ"],
      message: "Welded wire arm elevation breaks outside collar height",
    })
  }
  if (p.wireDiameter >= p.topInnerDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["wireDiameter"],
      message: "Wire rod diameter exceeds collar wall curvature",
    })
  }
}
