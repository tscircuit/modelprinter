import type { z } from "zod"

export interface DuctSaddleShape {
  ductOuterDiameter: number
  contactAngle: number
  cradleWidth: number
  thickness: number
  baseLength: number
  baseWidth: number
  holes: number
  holeDiameter: number
  holePitch: number
}

export function validateDuctSaddleProps(
  p: DuctSaddleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holePitch + p.holeDiameter > p.baseLength - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Anchor bolt pitch breaks through saddle base length",
    })
  }
  if (p.holeDiameter >= p.baseWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Anchor bolt hole exceeds saddle base width",
    })
  }
}
