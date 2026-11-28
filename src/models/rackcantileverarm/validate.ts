import type { z } from "zod"

export interface RackCantileverArmShape {
  length: number
  rootWidth: number
  rootHeight: number
  tipHeight: number
  wallThickness: number
  tipStopHeight: number
  socketWidth: number
  socketDepth: number
  socketHeight: number
  holes: number
  holeDiameter: number
  holePitch: number
}

export function validateRackCantileverArmProps(
  p: RackCantileverArmShape,
  ctx: z.RefinementCtx,
): void {
  if (p.tipHeight >= p.rootHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["tipHeight"],
      message: "Cantilever arm tip height must taper below root section height",
    })
  }
  if (p.holePitch + p.holeDiameter > p.socketHeight - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Column pin holes break through root socket height",
    })
  }
}
