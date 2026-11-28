import type { z } from "zod"

export interface WeldonToolholderShape {
  shankDiameter: number
  shankLength: number
  bodyDiameter: number
  length: number
  boreDiameter: number
  boreDepth: number
  sideHoles: number
  sideThreadDiameter: number
  sideHoleZ: number
}

export function validateWeldonToolholderProps(
  p: WeldonToolholderShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.bodyDiameter - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "End-mill bore leaves insufficient side-lock wall thickness",
    })
  }
  if (p.sideHoleZ + p.sideThreadDiameter / 2 >= p.boreDepth) {
    ctx.addIssue({
      code: "custom",
      path: ["sideHoleZ"],
      message: "Radial set-screw position misses axial tool bore depth",
    })
  }
  if (p.shankLength >= p.length - 20) {
    ctx.addIssue({
      code: "custom",
      path: ["shankLength"],
      message: "Rear shank length leaves insufficient nose body length",
    })
  }
}
