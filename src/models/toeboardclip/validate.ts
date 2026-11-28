import type { z } from "zod"

export interface ToeboardClipShape {
  postOuterDiameter: number
  boardThickness: number
  height: number
  width: number
  stripThickness: number
  pocketDepth: number
  pocketLength: number
  clampThreadDiameter: number
}

export function validateToeboardClipProps(
  p: ToeboardClipShape,
  ctx: z.RefinementCtx,
): void {
  if (p.postOuterDiameter + 2 * p.stripThickness > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["postOuterDiameter"],
      message: "Post saddle outer diameter exceeds clip envelope width",
    })
  }
  if (p.pocketDepth >= p.height - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["pocketDepth"],
      message: "Toeboard pocket depth exceeds clip height",
    })
  }
}
