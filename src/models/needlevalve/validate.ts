import type { z } from "zod"

export interface NeedleValveShape {
  nominalPipeSize: number
  endToEndLength: number
  knobOuterDiameter: number
  ends: ["female" | "male" | "twinferrule", "female" | "male" | "twinferrule"]
  bonnetStyle: "straightbonnet" | "anglebonnet" | "integral"
  bodyWidth: number
  bodyHeight: number
  bonnetProjectionLength: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
  stemAxisOrientation: "vertical" | "angled"
}

export function validateNeedleValveProps(
  p: NeedleValveShape,
  ctx: z.RefinementCtx,
): void {
  if (Math.min(p.bodyWidth, p.bodyHeight) <= p.nominalPipeSize + 4) {
    ctx.addIssue({
      code: "custom",
      path: ["bodyWidth"],
      message:
        "Valve bar-stock block cross-section cannot contain female NPT sockets",
    })
  }
}
