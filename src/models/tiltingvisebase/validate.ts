import type { z } from "zod"

export interface TiltingViseBaseShape {
  width: number
  length: number
  height: number
  baseThickness: number
  rockerRadius: number
  rockerThickness: number
  sideGap: number
  arcSlotWidth: number
  arcSlotRadius: number
  arcSweepAngle: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateTiltingViseBaseProps(
  p: TiltingViseBaseShape,
  ctx: z.RefinementCtx,
): void {
  if (p.arcSlotRadius + p.arcSlotWidth / 2 >= p.rockerRadius - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["arcSlotRadius"],
      message: "Clamping arc slot breaks through semicircular rocker rim",
    })
  }
  if (p.sideGap + 2 * p.rockerThickness > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["sideGap"],
      message: "Rocker cheeks exceed tilting base overall width",
    })
  }
}
