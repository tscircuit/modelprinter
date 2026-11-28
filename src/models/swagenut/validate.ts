import type { z } from "zod"

export interface SwageNutShape {
  threadDiameter: number
  bodyOuterDiameter: number
  bodyHeight: number
  neckOuterDiameter: number
  neckLength: number
  neckInnerDiameter: number
  flangeOuterDiameter: number
  flangeHeight: number
  unset: boolean
}

export function validateSwageNutProps(
  p: SwageNutShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.flangeOuterDiameter < p.bodyOuterDiameter ||
    p.neckOuterDiameter >= p.bodyOuterDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["flangeOuterDiameter"],
      message: "Swage neck must step down from body and flange diameters",
    })
  }
  if (
    p.neckInnerDiameter >= p.neckOuterDiameter - 0.3 ||
    p.threadDiameter >= p.neckInnerDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["neckInnerDiameter"],
      message:
        "Swaging collar bore must clear thread and retain wall thickness",
    })
  }
}
