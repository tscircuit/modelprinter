import type { z } from "zod"

export interface MachineViseShape {
  jawWidth: number
  jawHeight: number
  jawOpening: number
  bodyLength: number
  bodyWidth: number
  overallHeight: number
  mountSlots: number
  slotWidth: number
  slotLength: number
  mountPitchX: number
  mountPitchY: number
}

export function validateMachineViseProps(
  p: MachineViseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.mountPitchX + p.slotLength >= p.bodyLength) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchX"],
      message: "Longitudinal hold-down slot pitch overhangs vise bed length",
    })
  }
  if (p.jawHeight >= p.overallHeight - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["jawHeight"],
      message: "Jaw plate height leaves insufficient vise bed rail thickness",
    })
  }
}
