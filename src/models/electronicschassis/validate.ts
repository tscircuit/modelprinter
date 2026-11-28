import type { z } from "zod"

export interface ElectronicsChassisShape {
  width: number
  depth: number
  height: number
  sheetThickness: number
  chassisShape: "ubottom" | "clamshell" | "ltray"
  insideBendRadius: number
  topReturnFlangeWidth: number
  holes: number
  holePitch: [number, number]
}

export function validateElectronicsChassisProps(
  p: ElectronicsChassisShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.holePitch[0] >=
    p.width - 2 * p.sheetThickness - 2 * p.insideBendRadius
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Base mounting hole X-pitch encroaches into side-wall bend zone",
    })
  }
  if (p.holePitch[1] >= p.depth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Base mounting hole Y-pitch overhangs open chassis depth",
    })
  }
  if (2 * p.topReturnFlangeWidth >= p.width - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["topReturnFlangeWidth"],
      message: "Opposed inward top lips close off chassis top opening",
    })
  }
}
