import type { z } from "zod"

export interface RivnutShape {
  spec: "custom" | "flathead"
  threadDiameter: number
  bodyOuterDiameter: number
  overallLength: number
  flangeOuterDiameter: number
  flangeHeight: number
  gripWallThickness: number
  threadLength: number
  bodyProfile: "round" | "hex" | "splined"
  endStyle: "open" | "closed"
  installedState: "unset" | "set"
}

export function validateRivnutProps(
  p: RivnutShape,
  ctx: z.RefinementCtx,
): void {
  if (p.flangeOuterDiameter <= p.bodyOuterDiameter + 0.4) {
    ctx.addIssue({
      code: "custom",
      path: ["flangeOuterDiameter"],
      message:
        "Flange outer diameter must exceed rivet-nut body outer diameter",
    })
  }
  if (p.threadDiameter + 2 * p.gripWallThickness > p.bodyOuterDiameter + 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["gripWallThickness"],
      message:
        "Thread bore and wall thickness exceed rivet-nut body outer diameter",
    })
  }
  if (p.flangeHeight + p.threadLength >= p.overallLength) {
    ctx.addIssue({
      code: "custom",
      path: ["threadLength"],
      message: "Flange and threaded section leave no collapsible grip zone",
    })
  }
}
