import type { z } from "zod"

export interface ViseQuickChangeReceiverShape {
  length: number
  width: number
  height: number
  dovetailHeadWidth: number
  dovetailNeckWidth: number
  dovetailDepth: number
  dovetailAngle: number
  lockWedgeAngle: number
  lockThreadDiameter: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateViseQuickChangeReceiverProps(
  p: ViseQuickChangeReceiverShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.dovetailNeckWidth >= p.dovetailHeadWidth ||
    p.dovetailHeadWidth >= p.width - 10
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["dovetailNeckWidth"],
      message:
        "Dovetail pocket lacks undercut or breaks through receiver width",
    })
  }
  if (p.dovetailDepth >= p.height - 5) {
    ctx.addIssue({
      code: "custom",
      path: ["dovetailDepth"],
      message: "Dovetail pocket breaks through receiver floor",
    })
  }
}
