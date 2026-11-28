import type { z } from "zod"

export interface PushFitBulkheadShape {
  tubeOuterDiameter: number
  panelThickness: number
  overallLength: number
  ends: ["collet", "collet"]
  colletStyle: "sleeved" | "flush" | "metal"
  releaseRingOuterDiameter: number
  panelThreadDiameter: number
  panelThreadPitch: number
  locknutAcrossFlats: number
  throughBoreDiameter: number
}

export function validatePushFitBulkheadProps(
  p: PushFitBulkheadShape,
  ctx: z.RefinementCtx,
): void {
  if (p.panelThreadDiameter <= p.releaseRingOuterDiameter + 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["panelThreadDiameter"],
      message: "Bulkhead mounting thread must surround push-in collet sleeve",
    })
  }
  if (p.locknutAcrossFlats <= p.panelThreadDiameter + 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["locknutAcrossFlats"],
      message: "Panel locknut across-flats must overhang bulkhead thread",
    })
  }
}
