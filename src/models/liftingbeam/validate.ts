import type { z } from "zod"

export interface LiftingBeamShape {
  span: number
  beamHeight: number
  beamWidth: number
  webThickness: number
  flangeThickness: number
  upperHoleDiameter: number
  lowerHoles: number
  lowerHoleDiameter: number
  lowerPitch: number
  lugThickness: number
  lugHeight: number
}

export function validateLiftingBeamProps(
  p: LiftingBeamShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.webThickness >= p.beamWidth - 8 ||
    2 * p.flangeThickness >= p.beamHeight - 20
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["webThickness"],
      message: "I-beam web or flange thickness invalid for beam cross-section",
    })
  }
  if (p.lowerPitch + p.lowerHoleDiameter > p.span - 20) {
    ctx.addIssue({
      code: "custom",
      path: ["lowerPitch"],
      message: "Lower spreader shackle pitch exceeds lifting beam span",
    })
  }
  if (Math.max(p.upperHoleDiameter, p.lowerHoleDiameter) >= p.lugHeight - 12) {
    ctx.addIssue({
      code: "custom",
      path: ["lugHeight"],
      message: "Padeye shackle hole breaks through lifting lug height",
    })
  }
}
