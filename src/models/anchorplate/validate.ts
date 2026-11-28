import type { z } from "zod"

export interface AnchorPlateShape {
  plateWidth: number
  plateLength: number
  plateThickness: number
  studs: number
  studDiameter: number
  studLength: number
  studPitch: number
  studHeadDiameter: number
  studHeadHeight: number
  squareLayout: boolean
}

export function validateAnchorPlateProps(
  p: AnchorPlateShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.studPitch + p.studHeadDiameter >=
    Math.min(p.plateWidth, p.plateLength) - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["studPitch"],
      message: "Headed stud pattern overhangs embedment plate perimeter",
    })
  }
  if (p.studDiameter >= p.studHeadDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["studHeadDiameter"],
      message:
        "Anchor stud head diameter provides insufficient concrete bearing shoulder",
    })
  }
  if (p.studHeadHeight >= p.studLength / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["studHeadHeight"],
      message: "Stud head thickness exceeds embedment shank length",
    })
  }
}
