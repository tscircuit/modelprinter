import type { z } from "zod"

export interface ThreadedPipeTeeShape {
  nominalPipeSize: number
  runSpan: number
  ends: ["female" | "male", "female" | "male", "female" | "male"]
  branchAngle: number
  bodyOuterDiameter: number
  flowBoreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateThreadedPipeTeeProps(
  p: ThreadedPipeTeeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.flowBoreDiameter >= p.bodyOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["flowBoreDiameter"],
      message: "Flow bore eliminates threaded tee wall thickness",
    })
  }
  if (p.runSpan <= p.bodyOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["runSpan"],
      message: "Tee run span must exceed branch outer diameter",
    })
  }
}
