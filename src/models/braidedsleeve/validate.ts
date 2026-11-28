import type { z } from "zod"

export interface BraidedSleeveShape {
  outerDiameter: number
  innerDiameter: number
  length: number
  strands: number
  wireDiameter: number
  braidAngle: number
}

export function validateBraidedSleeveProps(
  p: BraidedSleeveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerDiameter >= p.outerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Sleeve inner diameter must be smaller than outer diameter",
    })
  }
  if (p.wireDiameter > p.outerDiameter - p.innerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["wireDiameter"],
      message: "Filament wire diameter exceeds radial braid wall",
    })
  }
}
