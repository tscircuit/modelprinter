import type { z } from "zod"

export interface CurtainTrackCeilingClipShape {
  trackWidth: number
  trackHeight: number
  clipWidth: number
  clipLength: number
  thickness: number
  returnLipWidth: number
  tabHeight: number
  holeDiameter: number
}

export function validateCurtainTrackCeilingClipProps(
  p: CurtainTrackCeilingClipShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.returnLipWidth >= p.trackWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["returnLipWidth"],
      message: "Inward return lips close roller-trolley throat opening",
    })
  }
  if (
    p.clipWidth <= p.trackWidth + 2 * p.thickness ||
    p.holeDiameter >= p.clipLength - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["clipWidth"],
      message:
        "Clip envelope too narrow for track or ceiling bolt breaks through clip length",
    })
  }
}
