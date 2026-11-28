import type { z } from "zod"

export interface CrossedRollerBearingShape {
  innerDiameter: number
  outerDiameter: number
  width: number
  rows: number
  boltPcd: number
  holeDiameter: number
  faceHoles: boolean
}

export function validateCrossedRollerBearingProps(
  p: CrossedRollerBearingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.outerDiameter <= p.innerDiameter + 8) {
    ctx.addIssue({
      code: "custom",
      path: ["outerDiameter"],
      message: "Bearing outer diameter leaves insufficient ring section",
    })
  }
  if (
    p.boltPcd - p.holeDiameter <= p.innerDiameter + 2 ||
    p.boltPcd + p.holeDiameter >= p.outerDiameter - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boltPcd"],
      message: "Mounting bolt circle breaks through bearing raceway rings",
    })
  }
}
