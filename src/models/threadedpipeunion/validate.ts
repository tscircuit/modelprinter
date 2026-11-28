import type { z } from "zod"

export interface ThreadedPipeUnionShape {
  nominalPipeSize: number
  overallLength: number
  ends: ["female" | "male", "female" | "male"]
  couplingProfile: "hexnut" | "octnut" | "lugnut"
  unionNutAcrossFlats: number
  unionNutLength: number
  tailpieceOuterDiameter: number
  flowBoreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateThreadedPipeUnionProps(
  p: ThreadedPipeUnionShape,
  ctx: z.RefinementCtx,
): void {
  if (p.unionNutAcrossFlats <= p.tailpieceOuterDiameter + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["unionNutAcrossFlats"],
      message:
        "Central coupling nut across-flats must overhang union tailpiece collars",
    })
  }
  if (p.flowBoreDiameter >= p.tailpieceOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["flowBoreDiameter"],
      message: "Internal bore leaves insufficient union tailpiece wall",
    })
  }
}
