import type { z } from "zod"

export interface RackPunchDeckShape {
  width: number
  depth: number
  sheetThickness: number
  overallHeight: number
  punchHoleDiameter: number
  holePitchX: number
  holePitchY: number
  edgeMargin: number
  ribs: number
  ribHeight: number
  ribWidth: number
  ribPitch: number
  waterfallLip: number
}

export function validateRackPunchDeckProps(
  p: RackPunchDeckShape,
  ctx: z.RefinementCtx,
): void {
  if (p.punchHoleDiameter >= Math.min(p.holePitchX, p.holePitchY) - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["punchHoleDiameter"],
      message:
        "Perforation hole diameter severs sheet-metal web between pitches",
    })
  }
  if (p.ribHeight > p.overallHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["ribHeight"],
      message:
        "Underside stiffener rib height exceeds overall deck profile height",
    })
  }
  if ((p.ribs - 1) * p.ribPitch + p.ribWidth >= p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["ribPitch"],
      message: "Stiffener rib array exceeds rack deck width",
    })
  }
}
