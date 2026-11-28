import type { z } from "zod"

export interface QuickChangeToolPostShape {
  baseWidth: number
  baseDepth: number
  height: number
  centerBoreDiameter: number
  dovetailWidth: number
  dovetailHeight: number
  dovetailAngle: number
  holderWidth: number
  holderHeight: number
  holderLength: number
}

export function validateQuickChangeToolPostProps(
  p: QuickChangeToolPostShape,
  ctx: z.RefinementCtx,
): void {
  if (p.centerBoreDiameter >= Math.min(p.baseWidth, p.baseDepth) - 16) {
    ctx.addIssue({
      code: "custom",
      path: ["centerBoreDiameter"],
      message:
        "Central T-stud bore leaves insufficient tool-post wall thickness",
    })
  }
  if (p.dovetailWidth >= p.baseWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["dovetailWidth"],
      message: "Male dovetail way exceeds tool-post face width",
    })
  }
}
