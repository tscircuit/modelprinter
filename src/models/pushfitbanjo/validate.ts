import type { z } from "zod"

export interface PushFitBanjoShape {
  tubeOuterDiameter: number
  boltThreadDiameter: number
  threadPitch: number
  boltHeight: number
  releaseRingDiameter: number
  banjoEyeOuterDiameter: number
  banjoEyeThickness: number
  sleevedCollet: boolean
}

export function validatePushFitBanjoProps(
  p: PushFitBanjoShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boltThreadDiameter >= p.banjoEyeOuterDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["boltThreadDiameter"],
      message:
        "Hollow banjo bolt diameter leaves insufficient annular ring wall",
    })
  }
  if (p.tubeOuterDiameter >= p.releaseRingDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["tubeOuterDiameter"],
      message: "Tube OD exceeds sleeved collet release ring",
    })
  }
  if (p.banjoEyeThickness >= p.boltHeight - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["banjoEyeThickness"],
      message: "Banjo ring thickness exceeds bolt shank engagement height",
    })
  }
}
