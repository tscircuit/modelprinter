import type { z } from "zod"

export interface PipeNippleShape {
  nominalPipeSize: number
  overallLength: number
  ends: ["male" | "grooved", "male" | "grooved"]
  outerDiameter: number
  innerDiameter: number
  barrelProfile: "straight" | "hexcenter" | "close"
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validatePipeNippleProps(
  p: PipeNippleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerDiameter >= p.outerDiameter - 1.2) {
    ctx.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Inner pipe bore leaves insufficient wall for male thread roots",
    })
  }
}
