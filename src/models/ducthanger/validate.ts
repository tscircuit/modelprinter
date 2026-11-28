import type { z } from "zod"

export interface DuctHangerShape {
  ductOuterDiameter: number
  bandWidth: number
  bandThickness: number
  dropLength: number
  tabWidth: number
  tabThickness: number
  holeDiameter: number
  wrapAngle: number
}

export function validateDuctHangerProps(
  p: DuctHangerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holeDiameter >= p.tabWidth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Hanger rod hole breaks through upper suspension tab width",
    })
  }
  if (p.bandThickness >= p.ductOuterDiameter / 10) {
    ctx.addIssue({
      code: "custom",
      path: ["bandThickness"],
      message: "Strap band thickness exceeds round duct curvature proportion",
    })
  }
}
