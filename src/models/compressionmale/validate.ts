import type { z } from "zod"

export interface CompressionMaleShape {
  tubeOuterDiameter: number
  nominalPipeSize: number
  overallLength: number
  ends: [
    "twinferrule" | "singleferrule" | "male" | "female",
    "twinferrule" | "singleferrule" | "male" | "female",
  ]
  ferruleSeatConeAngle: number
  nutThreadDiameter: number
  nutThreadPitch: number
  nutAcrossFlats: number
  bodyHexAcrossFlats: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateCompressionMaleProps(
  p: CompressionMaleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.nutThreadDiameter <= p.tubeOuterDiameter + 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["nutThreadDiameter"],
      message: "Compression nut thread must clear tube and twin ferrules",
    })
  }
  if (p.nutAcrossFlats <= p.nutThreadDiameter + 0.8) {
    ctx.addIssue({
      code: "custom",
      path: ["nutAcrossFlats"],
      message: "Compression nut across-flats leaves insufficient thread wall",
    })
  }
}
