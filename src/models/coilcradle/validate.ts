import type { z } from "zod"

export interface CoilCradleShape {
  width: number
  length: number
  height: number
  rails: number
  railWidth: number
  railHeight: number
  wedgeAngle: number
  wedgeThickness: number
  mounts: number
  mountHoleDiameter: number
  mountPitchX: number
  mountPitchY: number
}

export function validateCoilCradleProps(
  p: CoilCradleShape,
  ctx: z.RefinementCtx,
): void {
  if (p.mountPitchX + p.mountHoleDiameter >= p.length - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchX"],
      message: "Longitudinal bolt pitch breaks through coil cradle end",
    })
  }
  if (p.mountPitchY + p.mountHoleDiameter >= p.width - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchY"],
      message: "Transverse bolt pitch breaks through coil cradle side",
    })
  }
  if (p.railHeight >= p.height - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["railHeight"],
      message: "Base rail height leaves insufficient sloped coil wedge height",
    })
  }
}
