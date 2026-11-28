import type { z } from "zod"

export interface PushFitCrossShape {
  tubeOuterDiameter: number
  armSpan: number
  branchAngle: number
  releaseRingDiameter: number
  bodyOuterDiameter: number
  sleevedCollet: boolean
}

export function validatePushFitCrossProps(
  p: PushFitCrossShape,
  ctx: z.RefinementCtx,
): void {
  if (p.releaseRingDiameter >= p.bodyOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["releaseRingDiameter"],
      message:
        "Collet release ring diameter exceeds socket housing outer diameter",
    })
  }
  if (p.tubeOuterDiameter >= p.releaseRingDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["tubeOuterDiameter"],
      message: "Tube OD exceeds release sleeve annular clearance",
    })
  }
  if (p.armSpan <= 2 * p.bodyOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["armSpan"],
      message: "Opposed collet span is shorter than central cross body",
    })
  }
}
