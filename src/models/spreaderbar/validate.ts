import type { z } from "zod"

export interface SpreaderBarShape {
  span: number
  outerDiameter: number
  wallThickness: number
  endPlateThickness: number
  upperHoleDiameter: number
  lowerHoleDiameter: number
  lugWidth: number
  lugHeight: number
  holePitch: number
}

export function validateSpreaderBarProps(
  p: SpreaderBarShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.wallThickness >= p.outerDiameter - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["wallThickness"],
      message: "Pipe wall thickness closes tubular spreader bore",
    })
  }
  if (Math.max(p.upperHoleDiameter, p.lowerHoleDiameter) >= p.lugWidth - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["upperHoleDiameter"],
      message: "Shackle pin bore breaks through rigging lug edge",
    })
  }
}
