import type { z } from "zod"

export interface WeldonLiftingTrunnionShape {
  pinDiameter: number
  pinLength: number
  capDiameter: number
  capThickness: number
  saddleWidth: number
  saddleHeight: number
  saddleThickness: number
  saddleRadius: number
}

export function validateWeldonLiftingTrunnionProps(
  p: WeldonLiftingTrunnionShape,
  ctx: z.RefinementCtx,
): void {
  if (p.capDiameter <= p.pinDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["capDiameter"],
      message: "End retention cap diameter must exceed trunnion pin diameter",
    })
  }
  if (
    p.pinDiameter >= Math.min(p.saddleWidth, p.saddleHeight) - 10 ||
    p.saddleWidth >= 2 * p.saddleRadius
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pinDiameter"],
      message:
        "Trunnion pin exceeds weld saddle footprint or saddle chord exceeds shell diameter",
    })
  }
}
