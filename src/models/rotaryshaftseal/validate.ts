import type { z } from "zod"

export interface RotaryShaftSealShape {
  innerDiameter: number
  outerDiameter: number
  height: number
  caseThickness: number
  lipOuterDiameter: number
  garterSpring: boolean
}

export function validateRotaryShaftSealProps(
  p: RotaryShaftSealShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.lipOuterDiameter <= p.innerDiameter + 1 ||
    p.lipOuterDiameter >= p.outerDiameter - 2 * p.caseThickness - 1
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["lipOuterDiameter"],
      message:
        "Sealing lip outer diameter must fit between shaft bore and metal shell",
    })
  }
  if (p.caseThickness >= p.height / 3) {
    ctx.addIssue({
      code: "custom",
      path: ["caseThickness"],
      message: "Stamped metal case thickness exceeds seal axial width",
    })
  }
}
