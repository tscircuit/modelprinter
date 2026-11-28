import type { z } from "zod"

export interface DrumGripShape {
  span: number
  height: number
  jawWidth: number
  jawThickness: number
  jawLipDepth: number
  pivotDiameter: number
  upperHoleDiameter: number
  armThickness: number
}

export function validateDrumGripProps(
  p: DrumGripShape,
  ctx: z.RefinementCtx,
): void {
  if (p.height <= p.upperHoleDiameter * 2 || 2 * p.jawLipDepth >= p.span / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["height"],
      message: "Drum grip linkage height or jaw lip geometry is invalid",
    })
  }
}
