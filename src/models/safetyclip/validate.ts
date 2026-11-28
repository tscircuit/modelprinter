import type { z } from "zod"

export interface SafetyClipShape {
  width: number
  length: number
  stripThickness: number
  jawGap: number
  slotWidth: number
  slotLength: number
  uForm: boolean
  hookedEnds: boolean
}

export function validateSafetyClipProps(
  p: SafetyClipShape,
  ctx: z.RefinementCtx,
): void {
  if (p.slotWidth >= p.width - 2 * p.stripThickness) {
    ctx.addIssue({
      code: "custom",
      path: ["slotWidth"],
      message: "Pin slot width leaves insufficient spring-arm rail width",
    })
  }
  if (p.slotLength >= p.length - 3 * p.stripThickness) {
    ctx.addIssue({
      code: "custom",
      path: ["slotLength"],
      message: "Pin slot length exceeds clip leg envelope",
    })
  }
}
