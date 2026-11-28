import type { z } from "zod"

export interface DuctTeeShape {
  mainOuterDiameter: number
  branchOuterDiameter: number
  mainLength: number
  branchLength: number
  branchPosition: number
  wallThickness: number
  branchAngle: number
  crimpLength: number
}

export function validateDuctTeeProps(
  p: DuctTeeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.branchOuterDiameter > p.mainOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["branchOuterDiameter"],
      message: "Branch takeoff diameter cannot exceed main trunk diameter",
    })
  }
  if (
    p.branchPosition - p.branchOuterDiameter / 2 < p.crimpLength ||
    p.branchPosition + p.branchOuterDiameter / 2 > p.mainLength - p.crimpLength
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["branchPosition"],
      message: "Branch collar encroaches on end slip crimp zones",
    })
  }
}
