import type { z } from "zod"

export interface HoistCeilingClevisShape {
  flangeWidth: number
  flangeDepth: number
  flangeThickness: number
  overallDropHeight: number
  clevisJawGap: number
  cheekThickness: number
  clevisPinDiameter: number
  pinDropZ: number
  holes: number
  mountHoleDiameter: number
  holePitchX: number
  holePitchY: number
}

export function validateHoistCeilingClevisProps(
  p: HoistCeilingClevisShape,
  ctx: z.RefinementCtx,
): void {
  if (p.pinDropZ + p.clevisPinDiameter / 2 >= p.overallDropHeight - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["pinDropZ"],
      message:
        "Clevis load pin breaks out through lower cheek tear-out ligament",
    })
  }
  if (p.clevisJawGap + 2 * p.cheekThickness >= p.flangeWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["clevisJawGap"],
      message: "Clevis cheeks overhang overhead mounting flange width",
    })
  }
  if (p.holePitchX + p.mountHoleDiameter >= p.flangeWidth - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitchX"],
      message: "Ceiling anchor bolt pitch breaks through flange edge",
    })
  }
}
