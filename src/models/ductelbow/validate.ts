import type { z } from "zod"

export interface DuctElbowShape {
  outerDiameter: number
  centerlineRadius: number
  bendAngle: number
  wallThickness: number
  segments: number
  seamHeight: number
  seamWidth: number
  crimpLength: number
  crimpOuterDiameter: number
}

export function validateDuctElbowProps(
  p: DuctElbowShape,
  ctx: z.RefinementCtx,
): void {
  if (p.centerlineRadius <= p.outerDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["centerlineRadius"],
      message:
        "Elbow centerline bend radius self-intersects round duct inner throat",
    })
  }
  if (p.crimpOuterDiameter >= p.outerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["crimpOuterDiameter"],
      message:
        "Male slip-fit crimp outer diameter must be smaller than main duct outer diameter",
    })
  }
  if (p.wallThickness >= p.outerDiameter / 10) {
    ctx.addIssue({
      code: "custom",
      path: ["wallThickness"],
      message: "Sheet-metal wall thickness exceeds round duct shell",
    })
  }
}
