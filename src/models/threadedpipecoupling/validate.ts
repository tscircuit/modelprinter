import type { z } from "zod"

export interface ThreadedPipeCouplingShape {
  nominalPipeSize: number
  overallLength: number
  ends: ["female", "female"]
  exteriorProfile: "round" | "hex" | "banded"
  outerDiameter: number
  boreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateThreadedPipeCouplingProps(
  p: ThreadedPipeCouplingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.outerDiameter - 2.5) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Internal thread bore leaves insufficient coupling sleeve wall",
    })
  }
}
