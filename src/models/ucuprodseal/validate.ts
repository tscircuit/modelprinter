import type { z } from "zod"

export interface UCupRodSealShape {
  innerDiameter: number
  outerDiameter: number
  height: number
  grooveDepth: number
  lipThickness: number
  inwardLip: boolean
}

export function validateUCupRodSealProps(
  p: UCupRodSealShape,
  ctx: z.RefinementCtx,
): void {
  if (p.outerDiameter - p.innerDiameter <= 4 * p.lipThickness + 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["lipThickness"],
      message:
        "Radial cross-section cannot accommodate inner and outer U-cup lips",
    })
  }
  if (p.grooveDepth >= p.height - 0.8) {
    ctx.addIssue({
      code: "custom",
      path: ["grooveDepth"],
      message: "Axial pressure groove leaves insufficient heel base thickness",
    })
  }
}
