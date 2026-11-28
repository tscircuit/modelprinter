import type { z } from "zod"

export interface ShelfDividerShape {
  height: number
  depth: number
  wireDiameter: number
  crossbars: number
  crossbarPitch: number
  hooks: number
  hookGap: number
  hookInnerDiameter: number
  hookReturnLength: number
}

export function validateShelfDividerProps(
  p: ShelfDividerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.hookGap >= p.depth - 2 * p.wireDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["hookGap"],
      message: "Lower shelf hook span exceeds divider frame depth",
    })
  }
  if ((p.crossbars - 1) * p.crossbarPitch >= p.height - 2 * p.wireDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["crossbarPitch"],
      message: "Horizontal crossbar stack exceeds upright frame height",
    })
  }
}
