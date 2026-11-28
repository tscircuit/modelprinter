import type { z } from "zod"

export interface FrictionDiscBrakeShape {
  discDiameter: number
  thickness: number
  caliperWidth: number
  holePitch: number
  holeDiameter: number
  rotorBoltPcd: number
  rotorHoles: number
  caliperMount: boolean
}

export function validateFrictionDiscBrakeProps(
  p: FrictionDiscBrakeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.rotorBoltPcd + p.holeDiameter >= p.discDiameter - 16) {
    ctx.addIssue({
      code: "custom",
      path: ["rotorBoltPcd"],
      message: "Hub bolt circle encroaches on outer friction braking track",
    })
  }
  if (p.holePitch + p.holeDiameter > p.caliperWidth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Caliper mounting bolt pitch breaks through caliper housing",
    })
  }
}
