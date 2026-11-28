import type { z } from "zod"

export interface MasterLinkShape {
  outerLength: number
  outerWidth: number
  stockDiameter: number
  racetrack: boolean
}

export function validateMasterLinkProps(
  p: MasterLinkShape,
  ctx: z.RefinementCtx,
): void {
  if (p.outerWidth <= 2 * p.stockDiameter + 4) {
    ctx.addIssue({
      code: "custom",
      path: ["stockDiameter"],
      message: "Bar stock diameter closes master link interior eye",
    })
  }
  if (p.outerLength <= p.outerWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["outerLength"],
      message: "Oblong master link outer length must exceed outer width",
    })
  }
}
