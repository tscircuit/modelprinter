import type { z } from "zod"

export interface TSlotParallelJoinerShape {
  width: number
  height: number
  depth: number
  saddles: number
  saddleWidth: number
  saddleGap: number
  holes: number
  holeDiameter: number
}

export function validateTSlotParallelJoinerProps(
  p: TSlotParallelJoinerShape,
  ctx: z.RefinementCtx,
): void {
  if (
    Math.abs(
      p.saddles * p.saddleWidth + (p.saddles - 1) * p.saddleGap - p.width,
    ) > 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["width"],
      message:
        "Saddle widths plus separating gaps must match overall bridge width",
    })
  }
  if (p.holeDiameter >= Math.min(p.saddleWidth, p.depth) - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Fastener hole breaks through saddle pad",
    })
  }
}
