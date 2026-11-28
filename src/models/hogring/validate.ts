import type { z } from "zod"

export interface HogRingShape {
  wireDiameter: number
  width: number
  height: number
  entryGap: number
  cForm: boolean
  pointedTips: boolean
  openState: boolean
}

export function validateHogRingProps(
  p: HogRingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.entryGap >= p.width - 2 * p.wireDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["entryGap"],
      message: "Jaw entry gap exceeds interior wire span",
    })
  }
  if (2 * p.wireDiameter >= p.height - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["wireDiameter"],
      message: "Wire diameter closes hog-ring throat height",
    })
  }
}
