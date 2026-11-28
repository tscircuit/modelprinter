import type { z } from "zod"

export interface BeamCarriageShape {
  beamFlangeWidth: number
  beamFlangeThickness: number
  carriageWidth: number
  carriageHeight: number
  wheels: number
  wheelDiameter: number
  wheelWidth: number
  axleDiameter: number
  wheelPitch: number
  loadEyeDiameter: number
}

export function validateBeamCarriageProps(
  p: BeamCarriageShape,
  ctx: z.RefinementCtx,
): void {
  if (p.axleDiameter >= p.wheelDiameter - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["axleDiameter"],
      message: "Roller axle diameter exceeds trolley wheel hub capacity",
    })
  }
  if (p.beamFlangeWidth + 2 * p.wheelWidth >= p.carriageWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["carriageWidth"],
      message: "Carriage frame width cannot span beam flange and side rollers",
    })
  }
  if (p.wheelDiameter >= p.wheelPitch - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["wheelPitch"],
      message:
        "Longitudinal wheel pitch causes adjacent trolley wheels to collide",
    })
  }
}
