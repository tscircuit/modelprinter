import type { z } from "zod"

export interface SpiralRingShape {
  innerDiameter: number
  outerDiameter: number
  stripThickness: number
  turns: number
  axialPitch: number
  endTaperLength: number
  freeState: boolean
}

export function validateSpiralRingProps(
  p: SpiralRingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerDiameter >= p.outerDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Inner diameter leaves insufficient radial strip section",
    })
  }
  if (p.stripThickness > p.axialPitch + 0.2) {
    ctx.addIssue({
      code: "custom",
      path: ["stripThickness"],
      message: "Strip thickness overlaps adjacent spiral turn pitch",
    })
  }
}
