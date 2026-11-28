import type { z } from "zod"

export interface RotarySelectorShape {
  panelCutoutDiameter: number
  bezelOuterDiameter: number
  overallLength: number
  positions: number
  throwAngle: number
  pointerKnob: boolean
  threadNutMount: boolean
}

export function validateRotarySelectorProps(
  p: RotarySelectorShape,
  ctx: z.RefinementCtx,
): void {
  if (p.panelCutoutDiameter >= p.bezelOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["panelCutoutDiameter"],
      message:
        "Panel cutout diameter leaves insufficient front bezel seating lip",
    })
  }
  if ((p.positions - 1) * p.throwAngle > 330) {
    ctx.addIssue({
      code: "custom",
      path: ["throwAngle"],
      message: "Cumulative selector angular sweep wraps past full rotation",
    })
  }
}
