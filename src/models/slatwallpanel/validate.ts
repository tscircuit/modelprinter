import type { z } from "zod"

export interface SlatwallPanelShape {
  width: number
  height: number
  thickness: number
  slotPitch: number
  slots: number
  slotMouthHeight: number
  slotCavityHeight: number
  slotDepth: number
  firstSlotOffset: number
}

export function validateSlatwallPanelProps(
  p: SlatwallPanelShape,
  ctx: z.RefinementCtx,
): void {
  if (p.slotDepth >= p.thickness - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["slotDepth"],
      message: "Undercut T-slot depth breaks through rear panel wall",
    })
  }
  if (
    p.slotCavityHeight <= p.slotMouthHeight ||
    p.firstSlotOffset + (p.slots - 1) * p.slotPitch + p.slotCavityHeight / 2 >
      p.height
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["slotCavityHeight"],
      message:
        "Invalid T-slot undercut cavity or slot array exceeds panel height",
    })
  }
}
