import type { z } from "zod"

export interface PushFitMaleShape {
  tubeOuterDiameter: number
  nominalPipeSize: number
  overallLength: number
  ends: ["collet" | "male" | "female", "collet" | "male" | "female"]
  colletStyle: "sleeved" | "flush" | "metal"
  releaseRingOuterDiameter: number
  bodyOuterDiameter: number
  hexAcrossFlats: number
  throughBoreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validatePushFitMaleProps(
  p: PushFitMaleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.releaseRingOuterDiameter <= p.tubeOuterDiameter + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["releaseRingOuterDiameter"],
      message: "Collet release ring must surround pneumatic tubing OD",
    })
  }
  if (p.throughBoreDiameter >= p.tubeOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Internal air passage bore eliminates tubing stop shoulder",
    })
  }
}
