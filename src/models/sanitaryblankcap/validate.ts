import type { z } from "zod"

export interface SanitaryBlankCapShape {
  flangeOuterDiameter: number
  plateThickness: number
  rimAngle: number
  gasketSeatDiameter: number
  beveledPlate: boolean
}

export function validateSanitaryBlankCapProps(
  p: SanitaryBlankCapShape,
  ctx: z.RefinementCtx,
): void {
  if (p.gasketSeatDiameter >= p.flangeOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["gasketSeatDiameter"],
      message: "Gasket bead diameter exceeds sanitary clamp bevel rim",
    })
  }
  if (p.plateThickness >= p.flangeOuterDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["plateThickness"],
      message: "Blank cap thickness exceeds sanitary clamp jaw span",
    })
  }
}
