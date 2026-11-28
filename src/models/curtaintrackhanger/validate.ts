import type { z } from "zod"

export interface CurtainTrackHangerShape {
  insideWidth: number
  insideHeight: number
  overallWidth: number
  overallHeight: number
  thickness: number
  forkGap: number
  eyeHoleDiameter: number
  eyeOuterDiameter: number
  eyeThickness: number
}

export function validateCurtainTrackHangerProps(
  p: CurtainTrackHangerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.eyeHoleDiameter >= p.eyeOuterDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["eyeHoleDiameter"],
      message: "Suspension eye bore leaves insufficient eye ring ligament",
    })
  }
  if (
    p.forkGap >= p.insideWidth - 6 ||
    p.overallWidth <= p.insideWidth + 2 * p.thickness
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["forkGap"],
      message:
        "Fork throat gap drops track or yoke outer width is narrower than saddle",
    })
  }
}
