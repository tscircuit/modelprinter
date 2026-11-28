import type { z } from "zod"

export interface ShelfCrossBraceShape {
  bayWidth: number
  bayHeight: number
  strapWidth: number
  strapThickness: number
  pivotHoleDiameter: number
  hooks: number
  hookWidth: number
  hookDepth: number
  hookThroat: number
}

export function validateShelfCrossBraceProps(
  p: ShelfCrossBraceShape,
  ctx: z.RefinementCtx,
): void {
  if (p.pivotHoleDiameter >= p.strapWidth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["pivotHoleDiameter"],
      message: "Central pivot hole severs diagonal brace strap",
    })
  }
  if (p.hookWidth > p.strapWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["hookWidth"],
      message: "End hook tab width exceeds diagonal strap width",
    })
  }
}
