import type { z } from "zod"

export interface CompressionUnionShape {
  tubeOuterDiameter: number
  overallLength: number
  ends: ["twinferrule" | "singleferrule", "twinferrule" | "singleferrule"]
  ferruleSeatConeAngle: number
  nutThreadDiameter: number
  nutThreadPitch: number
  nutAcrossFlats: number
  throughBoreDiameter: number
}

export function validateCompressionUnionProps(
  p: CompressionUnionShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.tubeOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore eliminates internal tube abutment shoulder",
    })
  }
  if (p.nutThreadDiameter <= p.tubeOuterDiameter + 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["nutThreadDiameter"],
      message:
        "Compression nut thread diameter cannot clear ferrule cone around tube",
    })
  }
  if (p.nutAcrossFlats <= p.nutThreadDiameter + 0.8) {
    ctx.addIssue({
      code: "custom",
      path: ["nutAcrossFlats"],
      message: "Compression nut wrench flats leave insufficient nut wall",
    })
  }
}
