import type { z } from "zod"

export interface RotaryTableShape {
  tableDiameter: number
  height: number
  tableThickness: number
  radialSlots: number
  slotWidth: number
  slotRadiusStart: number
  slotRadiusEnd: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
  baseWidth: number
  baseLength: number
}

export function validateRotaryTableProps(
  p: RotaryTableShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.slotRadiusStart >= p.slotRadiusEnd ||
    p.slotRadiusEnd > p.tableDiameter / 2 - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["slotRadiusEnd"],
      message: "Radial T-slot span invalid for platter radius",
    })
  }
  if (p.tableThickness >= p.height - 15) {
    ctx.addIssue({
      code: "custom",
      path: ["tableThickness"],
      message: "Platter thickness leaves insufficient worm-gear housing height",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.baseWidth - 4 ||
    p.pitchY + p.holeDiameter > p.baseLength - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Base mounting holes break through rotary table casting",
    })
  }
}
