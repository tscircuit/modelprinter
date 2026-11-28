import type { z } from "zod"

export interface CableFlagShape {
  flagWidth: number
  flagHeight: number
  thickness: number
  clipInnerDiameter: number
  clipArcAngle: number
  neckOffset: number
}

export function validateCableFlagProps(
  p: CableFlagShape,
  ctx: z.RefinementCtx,
): void {
  if (p.thickness >= p.flagHeight / 3 || p.clipArcAngle <= 180) {
    ctx.addIssue({
      code: "custom",
      path: ["thickness"],
      message:
        "Flag wall thickness too thick or C-clip wrap arc lacks snap retention (>180deg)",
    })
  }
}
