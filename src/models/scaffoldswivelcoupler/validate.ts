import type { z } from "zod"

export interface ScaffoldSwivelCouplerShape {
  tubeOuterDiameter: number
  wrapAngle: number
  saddleThickness: number
  saddleWidth: number
  centerGap: number
  swivelPinDiameter: number
  hingePinDiameter: number
  clampThreadDiameter: number
  swivelAngle: number
}

export function validateScaffoldSwivelCouplerProps(
  p: ScaffoldSwivelCouplerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.centerGap <= p.tubeOuterDiameter + p.saddleThickness / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["centerGap"],
      message: "Swivel tube center spacing causes saddle interference",
    })
  }
  if (p.swivelPinDiameter >= p.saddleWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["swivelPinDiameter"],
      message: "Central swivel pin breaks through saddle width",
    })
  }
}
