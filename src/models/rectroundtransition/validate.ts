import type { z } from "zod"

export interface RectRoundTransitionShape {
  inletWidth: number
  inletHeight: number
  outletOuterDiameter: number
  length: number
  wallThickness: number
  offsetX: number
  offsetY: number
  flangeWidth: number
  holes: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateRectRoundTransitionProps(
  p: RectRoundTransitionShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.pitchX <= p.inletWidth ||
    p.pitchX + p.holeDiameter > p.inletWidth + 2 * p.flangeWidth
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Rectangular flange X-pitch misses flange frame",
    })
  }
  if (
    p.pitchY <= p.inletHeight ||
    p.pitchY + p.holeDiameter > p.inletHeight + 2 * p.flangeWidth
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchY"],
      message: "Rectangular flange Y-pitch misses flange frame",
    })
  }
  if (p.wallThickness >= p.outletOuterDiameter / 10) {
    ctx.addIssue({
      code: "custom",
      path: ["wallThickness"],
      message: "Sheet wall thickness exceeds round collar",
    })
  }
}
