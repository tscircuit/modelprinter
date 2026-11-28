import type { z } from "zod"

export interface RodEndBearingShape {
  boreDiameter: number
  threadSize: number
  housingOuterWidth: number
  threadGender: "male" | "female"
  shankLength: number
}

export function validateRodEndBearingProps(
  p: RodEndBearingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.housingOuterWidth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Spherical bore leaves insufficient rod-end eye ring wall",
    })
  }
  if (p.threadSize >= p.housingOuterWidth - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["threadSize"],
      message: "Shank thread diameter exceeds rod-end housing width",
    })
  }
}
