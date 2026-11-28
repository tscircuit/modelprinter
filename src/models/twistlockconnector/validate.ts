import type { z } from "zod"

export interface TwistLockConnectorShape {
  bodyOuterDiameter: number
  overallLength: number
  flangeOuterDiameter: number
  flangeThickness: number
  blades: number
  mountHoleDiameter: number
  mountBoltCircle: number
  panelFlange: boolean
}

export function validateTwistLockConnectorProps(
  p: TwistLockConnectorShape,
  ctx: z.RefinementCtx,
): void {
  if (p.mountBoltCircle + p.mountHoleDiameter >= p.flangeOuterDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["mountBoltCircle"],
      message: "Mounting bolt circle breaks through outer panel flange rim",
    })
  }
  if (p.bodyOuterDiameter >= p.mountBoltCircle - p.mountHoleDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["bodyOuterDiameter"],
      message: "Inlet housing barrel encroaches on flange mounting holes",
    })
  }
}
