import type { z } from "zod"

export interface DuctWyeShape {
  mainOuterDiameter: number
  branchOuterDiameter: number
  mainLength: number
  branchLength: number
  branchPosition: number
  wallThickness: number
  branchAngle: number
  crimpLength: number
}

export function validateDuctWyeProps(
  p: DuctWyeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.branchOuterDiameter > p.mainOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["branchOuterDiameter"],
      message:
        "Lateral wye branch diameter cannot exceed main duct trunk diameter",
    })
  }
  if (
    p.branchPosition <= p.crimpLength ||
    p.branchPosition >= p.mainLength - p.crimpLength
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["branchPosition"],
      message: "Branch intersection must stay clear of end slip crimps",
    })
  }
}
