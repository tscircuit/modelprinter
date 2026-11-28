import type { z } from "zod"

export interface HoseBarbAdapterShape {
  hoseInnerDiameter: number
  nominalPipeSize: number
  overallLength: number
  ends: ["barb" | "male" | "female", "barb" | "male" | "female"]
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  hexAcrossFlats: number
  throughBoreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateHoseBarbAdapterProps(
  p: HoseBarbAdapterShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.hoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore diameter severs hose barb core stem",
    })
  }
  if (p.barbOuterDiameter <= p.hoseInnerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["barbOuterDiameter"],
      message: "Barb crest diameter must exceed nominal hose ID",
    })
  }
}
