import type { z } from "zod"

export interface BeamClampShape {
  beamWidth: number
  beamFlangeThickness: number
  bodyWidth: number
  height: number
  jawThickness: number
  hookDepth: number
  adjusterDiameter: number
  eyeDiameter: number
}

export function validateBeamClampProps(
  p: BeamClampShape,
  ctx: z.RefinementCtx,
): void {
  if (p.eyeDiameter >= p.bodyWidth - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["eyeDiameter"],
      message: "Hoist shackle eye diameter exceeds lower hanger web width",
    })
  }
  if (p.beamFlangeThickness >= p.height / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["beamFlangeThickness"],
      message: "Clamped flange thickness exceeds jaw throat height",
    })
  }
}
