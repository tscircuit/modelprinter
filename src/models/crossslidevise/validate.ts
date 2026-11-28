import type { z } from "zod"

export interface CrossSlideViseShape {
  jawWidth: number
  jawHeight: number
  maxOpening: number
  length: number
  width: number
  height: number
  travelX: number
  travelY: number
  mountSlots: number
  slotWidth: number
  slotLength: number
  pitchX: number
  pitchY: number
}

export function validateCrossSlideViseProps(
  p: CrossSlideViseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.jawWidth > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["jawWidth"],
      message: "Upper vise jaw width cannot exceed cross-slide assembly width",
    })
  }
  if (p.jawHeight >= p.height / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["jawHeight"],
      message:
        "Jaw height leaves insufficient stacked XY dovetail slide height",
    })
  }
  if (p.pitchX + p.slotLength > p.length || p.pitchY + p.slotWidth > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Base mounting slots break through lower saddle footprint",
    })
  }
}
