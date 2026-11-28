import type { z } from "zod"

export interface ScaffoldRightAngleCouplerShape {
  tubeOuterDiameter: number
  wrapAngle: number
  saddleThickness: number
  saddleWidth: number
  centerGap: number
  crossingAngle: number
  hingePinDiameter: number
  clampThreadDiameter: number
}

export function validateScaffoldRightAngleCouplerProps(
  p: ScaffoldRightAngleCouplerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.centerGap <= p.tubeOuterDiameter + p.saddleThickness / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["centerGap"],
      message:
        "Orthogonal tube center distance causes tube-to-tube interference",
    })
  }
  if (p.hingePinDiameter >= p.saddleWidth / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["hingePinDiameter"],
      message: "Hinge pin diameter exceeds saddle knuckle width",
    })
  }
}
