import type { z } from "zod"

export interface DiamondLocatingPinShape {
  shankDiameter: number
  shankLength: number
  overallHeight: number
  tipOuterDiameter: number
  tipLength: number
  flatAcrossFlats: number
  threadDiameter: number
  threadLength: number
  shoulderDiameter: number
}

export function validateDiamondLocatingPinProps(
  p: DiamondLocatingPinShape,
  ctx: z.RefinementCtx,
): void {
  if (p.flatAcrossFlats >= p.tipOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["flatAcrossFlats"],
      message:
        "Diamond relief across-flats must be smaller than locating tip OD",
    })
  }
  if (p.shoulderDiameter <= p.shankDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["shoulderDiameter"],
      message: "Seating shoulder diameter must exceed press shank diameter",
    })
  }
}
