import type { z } from "zod"

export interface JAnchorBoltShape {
  rodDiameter: number
  straightLength: number
  threadLength: number
  hookCenterRadius: number
  hookAngle: number
  flatTip: boolean
}

export function validateJAnchorBoltProps(
  p: JAnchorBoltShape,
  ctx: z.RefinementCtx,
): void {
  if (p.hookCenterRadius <= p.rodDiameter / 2 + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["hookCenterRadius"],
      message:
        "J-hook centerline bend radius causes inner bar self-intersection",
    })
  }
  if (p.threadLength >= p.straightLength - p.hookCenterRadius) {
    ctx.addIssue({
      code: "custom",
      path: ["threadLength"],
      message: "Upper thread length encroaches on lower concrete hook bend",
    })
  }
}
