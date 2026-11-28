import type { z } from "zod"

export interface PushFitElbowShape {
  tubeOuterDiameter: number
  nominalPipeSize: number
  legReachRadius: number
  ends: ["collet" | "male" | "female", "collet" | "male" | "female"]
  colletStyle: "sleeved" | "flush" | "metal"
  elbowAngle: number
  releaseRingOuterDiameter: number
  bodyOuterDiameter: number
  hexAcrossFlats: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validatePushFitElbowProps(
  p: PushFitElbowShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bodyOuterDiameter <= p.releaseRingOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["bodyOuterDiameter"],
      message: "Elbow socket housing must exceed release collet ring diameter",
    })
  }
  if (p.releaseRingOuterDiameter <= p.tubeOuterDiameter + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["releaseRingOuterDiameter"],
      message: "Release collet ring must surround inserted tube diameter",
    })
  }
}
