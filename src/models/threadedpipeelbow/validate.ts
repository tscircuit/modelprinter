import type { z } from "zod"

export interface ThreadedPipeElbowShape {
  nominalPipeSize: number
  bendAngle: number
  ends: ["female" | "male", "female" | "male"]
  bodyOuterDiameter: number
  centerToEndLength: number
  flowBoreDiameter: number
  exteriorProfile: "round" | "banded" | "forgedsquare"
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateThreadedPipeElbowProps(
  p: ThreadedPipeElbowShape,
  ctx: z.RefinementCtx,
): void {
  if (p.flowBoreDiameter >= p.bodyOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["flowBoreDiameter"],
      message: "Internal pipe bore leaves insufficient elbow wall",
    })
  }
}
