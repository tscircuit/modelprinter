import type { z } from "zod"

export interface PinchValveShape {
  hoseOuterDiameter: number
  length: number
  width: number
  bodyHeight: number
  tubeChannelDiameter: number
  mountHoles: number
  holePitch: number
  mountHoleDiameter: number
  knobOuterDiameter: number
  screwPlunger: boolean
}

export function validatePinchValveProps(
  p: PinchValveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.hoseOuterDiameter >= p.tubeChannelDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["hoseOuterDiameter"],
      message:
        "Flexible hose outer diameter exceeds uncompressed pinch channel bore",
    })
  }
  if (p.tubeChannelDiameter >= p.width - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["tubeChannelDiameter"],
      message: "Tube channel bore leaves insufficient frame side uprights",
    })
  }
  if (p.holePitch + p.mountHoleDiameter >= p.length - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Base mounting hole pitch breaks through frame ends",
    })
  }
}
