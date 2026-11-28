import type { z } from "zod"

export interface ShieldAnchorShape {
  threadDiameter: number
  outerDiameter: number
  overallLength: number
  segments: number
  shellWall: number
  threadDepth: number
  coneOuterDiameter: number
  coneLength: number
  unset: boolean
}

export function validateShieldAnchorProps(
  p: ShieldAnchorShape,
  ctx: z.RefinementCtx,
): void {
  if (p.coneOuterDiameter >= p.outerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["coneOuterDiameter"],
      message:
        "Unset expansion cone diameter exceeds outer masonry shield diameter",
    })
  }
  if (p.threadDiameter >= p.coneOuterDiameter - 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["threadDiameter"],
      message:
        "Internal bolt thread diameter leaves insufficient wedge cone wall",
    })
  }
  if (p.coneLength >= p.overallLength - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["coneLength"],
      message: "Expansion cone length exceeds split shield sleeve length",
    })
  }
}
