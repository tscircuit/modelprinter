import type { z } from "zod"

export interface FlangeHydraulicAdapterShape {
  boreDiameter: number
  overallLength: number
  mountHoles: number
  flangeWidth: number
  flangeHeight: number
  flangeThickness: number
  holePitchX: number
  holePitchY: number
  mountHoleDiameter: number
  flatFace: boolean
}

export function validateFlangeHydraulicAdapterProps(
  p: FlangeHydraulicAdapterShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holePitchX + p.mountHoleDiameter >= p.flangeWidth - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitchX"],
      message: "Horizontal bolt pitch breaks through rectangular flange edge",
    })
  }
  if (p.holePitchY + p.mountHoleDiameter >= p.flangeHeight - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitchY"],
      message: "Vertical bolt pitch breaks through rectangular flange edge",
    })
  }
  if (
    p.boreDiameter >=
    Math.min(p.holePitchX, p.holePitchY) - p.mountHoleDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Central hydraulic bore encroaches on corner bolt pattern",
    })
  }
}
