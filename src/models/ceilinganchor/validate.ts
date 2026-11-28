import type { z } from "zod"

export interface CeilingAnchorShape {
  shankDiameter: number
  shankLength: number
  eyeInnerDiameter: number
  eyeWireDiameter: number
  clipOuterDiameter: number
  clipLength: number
  coneOuterDiameter: number
  coneLength: number
  unset: boolean
}

export function validateCeilingAnchorProps(
  p: CeilingAnchorShape,
  ctx: z.RefinementCtx,
): void {
  if (p.shankDiameter >= p.clipOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["clipOuterDiameter"],
      message:
        "Expansion clip outer diameter must exceed anchor shank diameter",
    })
  }
  if (p.shankDiameter >= p.coneOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["coneOuterDiameter"],
      message: "Rear expansion cone diameter must exceed anchor shank diameter",
    })
  }
  if (p.clipLength + p.coneLength >= p.shankLength - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["shankLength"],
      message: "Expansion clip and cone exceed embedment shank length",
    })
  }
}
