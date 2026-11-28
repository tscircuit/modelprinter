import type { z } from "zod"

export interface MixingNozzleHolderShape {
  seatEntryDiameter: number
  seatExitDiameter: number
  seatLength: number
  overallLength: number
  splitSlotWidth: number
  baseWidth: number
  baseLength: number
  baseThickness: number
  mountSlots: number
  slotWidth: number
  slotLength: number
  slotPitch: number
}

export function validateMixingNozzleHolderProps(
  p: MixingNozzleHolderShape,
  ctx: z.RefinementCtx,
): void {
  if (p.seatExitDiameter >= p.seatEntryDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["seatExitDiameter"],
      message: "Conical nozzle exit bore must be narrower than entry seat bore",
    })
  }
  if (
    p.slotLength >= p.baseLength - 6 ||
    p.slotPitch + p.slotWidth > p.baseWidth - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["slotLength"],
      message: "Adjustment mounting slots break through baseplate edges",
    })
  }
}
