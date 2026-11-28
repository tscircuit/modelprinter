import type { z } from "zod"

export interface UCupPistonSealShape {
  innerDiameter: number
  outerDiameter: number
  height: number
  grooveDepth: number
  lipThickness: number
  outwardLip: boolean
}

export function validateUCupPistonSealProps(
  p: UCupPistonSealShape,
  ctx: z.RefinementCtx,
): void {
  if (p.outerDiameter - p.innerDiameter <= 4 * p.lipThickness + 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["lipThickness"],
      message:
        "Radial section cannot accommodate piston U-cup lips and energizer groove",
    })
  }
  if (p.grooveDepth >= p.height - 0.8) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveDepth"],
      message: "U-cup groove depth leaves insufficient heel web",
    })
  }
}
