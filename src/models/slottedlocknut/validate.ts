import type { z } from "zod"

export interface SlottedLockNutShape {
  threadDiameter: number
  acrossFlats: number
  height: number
  slots: number
  slotWidth: number
  slotDepth: number
  topInnerDiameter: number
  taperedCrown: boolean
}

export function validateSlottedLockNutProps(
  p: SlottedLockNutShape,
  ctx: z.RefinementCtx,
): void {
  if (p.topInnerDiameter >= p.threadDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["topInnerDiameter"],
      message:
        "Prevailing-torque constricted crown bore must be smaller than nominal thread diameter",
    })
  }
  if (p.acrossFlats <= p.threadDiameter + 2 || p.slotDepth >= p.height - 1.5) {
    ctx.addIssue({
      code: "custom",
      path: ["slotDepth"],
      message:
        "Crown slots or across-flats leave insufficient hex wrenching base",
    })
  }
}
