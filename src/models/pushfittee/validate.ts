import type { z } from "zod"

export interface PushFitTeeShape {
  tubeOuterDiameter: number
  runSpan: number
  ends: ["collet", "collet", "collet"]
  branchAngle: number
  colletStyle: "sleeved" | "flush" | "metal"
  releaseRingOuterDiameter: number
  bodyOuterDiameter: number
}

export function validatePushFitTeeProps(
  p: PushFitTeeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bodyOuterDiameter <= p.releaseRingOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["bodyOuterDiameter"],
      message: "Tee housing body must exceed collet release sleeve diameter",
    })
  }
  if (p.releaseRingOuterDiameter <= p.tubeOuterDiameter + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["releaseRingOuterDiameter"],
      message: "Collet release sleeve must surround inserted tube OD",
    })
  }
}
