import type { z } from "zod"

export interface PneumaticFootValveShape {
  portBore: number
  length: number
  width: number
  height: number
  mountHoles: number
  holePitchX: number
  holePitchY: number
  mountHoleDiameter: number
  singleHingedPedal: boolean
  rearPortRow: boolean
}

export function validatePneumaticFootValveProps(
  p: PneumaticFootValveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holePitchX + p.mountHoleDiameter >= p.length - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitchX"],
      message:
        "Longitudinal mounting hole pitch exceeds foot-valve base length",
    })
  }
  if (p.holePitchY + p.mountHoleDiameter >= p.width - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitchY"],
      message: "Transverse mounting hole pitch exceeds foot-valve base width",
    })
  }
  if (p.portBore >= p.height - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["portBore"],
      message: "Rear pneumatic port bore exceeds manifold block height",
    })
  }
}
