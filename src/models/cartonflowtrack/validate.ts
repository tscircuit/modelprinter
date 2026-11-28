import type { z } from "zod"

export interface CartonFlowTrackShape {
  length: number
  width: number
  height: number
  wallThickness: number
  rollerDiameter: number
  rollerWidth: number
  axleDiameter: number
  rollerPitch: number
  rollers: number
  endTabs: number
  tabWidth: number
  holeDiameter: number
}

export function validateCartonFlowTrackProps(
  p: CartonFlowTrackShape,
  ctx: z.RefinementCtx,
): void {
  if (p.rollerWidth >= p.width - 2 * p.wallThickness) {
    ctx.addIssue({
      code: "custom",
      path: ["rollerWidth"],
      message: "Roller width binds against channel sidewalls",
    })
  }
  if (p.rollerDiameter >= p.rollerPitch || p.axleDiameter >= p.rollerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["rollerDiameter"],
      message: "Adjacent rollers interfere or axle exceeds roller OD",
    })
  }
}
