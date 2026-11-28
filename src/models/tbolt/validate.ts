import type { z } from "zod"

export interface TBoltShape {
  spec: "custom" | "din787"
  threadDiameter: number
  studLength: number
  threadCoverage: "full" | "partial"
  headProfile: "rectangular" | "hammer" | "rhombus"
  headWidth: number
  headLength: number
  headHeight: number
  neckWidth: number
  neckHeight: number
}

export function validateTBoltProps(p: TBoltShape, ctx: z.RefinementCtx): void {
  if (p.headWidth <= p.neckWidth + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["headWidth"],
      message: "T-bolt head width must overhang slot-guiding neck width",
    })
  }
  if (p.neckWidth < p.threadDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["neckWidth"],
      message: "Anti-rotation neck width cannot undercut thread diameter",
    })
  }
}
