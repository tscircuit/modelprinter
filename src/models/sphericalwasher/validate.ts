import type { z } from "zod"

export interface SphericalWasherShape {
  innerDiameter: number
  outerDiameter: number
  pairHeight: number
  sphereRadius: number
  parts: number
  splitHeight: number
  sphericalSeat: boolean
}

export function validateSphericalWasherProps(
  p: SphericalWasherShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerDiameter >= p.outerDiameter - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["innerDiameter"],
      message: "Washer bore exceeds outer diameter",
    })
  }
  if (
    p.sphereRadius <= p.outerDiameter / 2 ||
    p.splitHeight >= p.pairHeight - 0.5
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["sphereRadius"],
      message:
        "Spherical seat radius or split height invalid for assembled pair",
    })
  }
}
