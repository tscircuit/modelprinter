import type { z } from "zod"

export interface SClipShape {
  wireDiameter: number
  overallLength: number
  overallWidth: number
  endHookRadius: number
  bridgeLength: number
  tipEntryGap: number
  sForm: boolean
  flatPlane: boolean
}

export function validateSClipProps(p: SClipShape, ctx: z.RefinementCtx): void {
  if (2 * p.endHookRadius > p.overallWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["endHookRadius"],
      message: "Opposed hook centerline diameter exceeds overall clip width",
    })
  }
  if (p.tipEntryGap >= 2 * p.endHookRadius - p.wireDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["tipEntryGap"],
      message: "Tip entry gap eliminates S-hook retention return",
    })
  }
  if (p.bridgeLength >= p.overallLength - 2 * p.endHookRadius) {
    ctx.addIssue({
      code: "custom",
      path: ["bridgeLength"],
      message: "Central bridge length exceeds S-clip overall length",
    })
  }
}
