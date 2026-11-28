import type { z } from "zod"

export interface WedgeLockWasherShape {
  innerDiameter: number
  outerDiameter: number
  pairHeight: number
  parts: number
  cams: number
  camRise: number
  serrations: number
  serrationDepth: number
}

export function validateWedgeLockWasherProps(
  p: WedgeLockWasherShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerDiameter >= p.outerDiameter - 2.5) {
    ctx.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Washer bore leaves insufficient cam ramp annulus",
    })
  }
  if (p.camRise + 2 * p.serrationDepth >= p.pairHeight - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["camRise"],
      message:
        "Cam rise and serration depth exceed paired washer web thickness",
    })
  }
}
