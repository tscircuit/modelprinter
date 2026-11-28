import type { z } from "zod"

export interface DuctDamperShape {
  outerDiameter: number
  length: number
  wallThickness: number
  bladeDiameter: number
  bladeThickness: number
  shaftDiameter: number
  shaftZ: number
  handleLength: number
  handleWidth: number
  openAngle: number
}

export function validateDuctDamperProps(
  p: DuctDamperShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bladeDiameter >= p.outerDiameter - 2 * p.wallThickness) {
    ctx.addIssue({
      code: "custom",
      path: ["bladeDiameter"],
      message: "Butterfly damper blade binds inside round duct bore",
    })
  }
  if (p.shaftZ <= p.shaftDiameter || p.shaftZ >= p.length - p.shaftDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["shaftZ"],
      message: "Damper pivot shaft breaks outside sleeve ends",
    })
  }
}
