import type { z } from "zod"

export interface PipeThreadoletShape {
  runPipeOuterDiameter: number
  outletBore: number
  height: number
  baseWidth: number
  baseLength: number
  saddleBoss: boolean
  femaleOutlet: boolean
}

export function validatePipeThreadoletProps(
  p: PipeThreadoletShape,
  ctx: z.RefinementCtx,
): void {
  if (p.outletBore >= p.baseWidth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["outletBore"],
      message: "Outlet socket bore leaves insufficient boss wall thickness",
    })
  }
  if (p.baseWidth > p.runPipeOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["baseWidth"],
      message: "Saddle boss width exceeds header pipe outer diameter",
    })
  }
}
