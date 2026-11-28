import type { z } from "zod"

export interface FlatWasherShape {
  standard: "iso7089" | "iso7090" | "iso7093" | "custom"
  nominalSize: number
  innerDiameter: number
  outerDiameter: number
  thickness: number
}

export function validateFlatWasherProps(
  p: FlatWasherShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerDiameter >= p.outerDiameter - 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Inner clearance bore exceeds washer outer diameter",
    })
  }
  if (p.nominalSize > p.innerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["nominalSize"],
      message: "Nominal fastener size cannot exceed washer clearance bore",
    })
  }
}
