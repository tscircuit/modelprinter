import type { z } from "zod"

export interface FestoonEndClampShape {
  trackWidth: number
  trackHeight: number
  clipWallThickness: number
  overallWidth: number
  overallHeight: number
  cableWindowWidth: number
  saddleRadius: number
  clamps: number
  clampThreadDiameter: number
  clampPitch: number
  mountThreadDiameter: number
}

export function validateFestoonEndClampProps(
  p: FestoonEndClampShape,
  ctx: z.RefinementCtx,
): void {
  if (p.cableWindowWidth >= p.overallWidth - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["cableWindowWidth"],
      message: "Cable saddle window breaks through clamp bracket side cheeks",
    })
  }
  if (p.overallHeight <= p.trackHeight + 2 * p.clipWallThickness) {
    ctx.addIssue({
      code: "custom",
      path: ["overallHeight"],
      message:
        "Overall festoon clamp height leaves no room for lower cable saddle",
    })
  }
}
