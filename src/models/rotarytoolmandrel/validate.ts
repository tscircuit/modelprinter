import type { z } from "zod"

export interface RotaryToolMandrelShape {
  shankDiameter: number
  shankLength: number
  overallLength: number
  bossDiameter: number
  bossLength: number
  headDiameter: number
  headHeight: number
  screwThreadDiameter: number
}

export function validateRotaryToolMandrelProps(
  p: RotaryToolMandrelShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.headDiameter <= p.bossDiameter ||
    p.screwThreadDiameter >= p.bossDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["headDiameter"],
      message:
        "Clamping head must overhang boss OD and screw thread must fit inside boss",
    })
  }
  if (p.shankLength >= p.overallLength) {
    ctx.addIssue({
      code: "custom",
      path: ["shankLength"],
      message: "Shank length must be shorter than overall mandrel length",
    })
  }
}
