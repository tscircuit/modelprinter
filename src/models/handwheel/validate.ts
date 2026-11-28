import type { z } from "zod"

export interface HandwheelShape {
  outerDiameter: number
  boreDiameter: number
  spokes: number
  handleGripDiameter: number
  hubMountStyle: "keyway" | "plain" | "squarebore"
  keywayWidth: number
  handleRadialOffset: number
  handleAttachment: "threaded" | "foldable" | "fixed"
}

export function validateHandwheelProps(
  p: HandwheelShape,
  ctx: z.RefinementCtx,
): void {
  if (p.handleRadialOffset >= p.outerDiameter / 2 - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["handleRadialOffset"],
      message: "Crank handle boss radial offset overhangs handwheel rim",
    })
  }
  if (p.boreDiameter + p.keywayWidth >= p.handleRadialOffset) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Keyed shaft bore collides with crank handle mounting radius",
    })
  }
}
