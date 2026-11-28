import type { z } from "zod"

export interface ToolholderPullStudShape {
  threadDiameter: number
  threadLength: number
  length: number
  headDiameter: number
  headHeight: number
  headAngle: number
  neckDiameter: number
  neckLength: number
  shoulderDiameter: number
}

export function validateToolholderPullStudProps(
  p: ToolholderPullStudShape,
  ctx: z.RefinementCtx,
): void {
  if (p.neckDiameter >= p.headDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["neckDiameter"],
      message: "Gripper neck diameter must undercut conical pull-head diameter",
    })
  }
  if (p.threadLength + p.neckLength + p.headHeight >= p.length) {
    ctx.addIssue({
      code: "custom",
      path: ["length"],
      message: "Thread, neck, and head heights exceed total pull-stud length",
    })
  }
}
