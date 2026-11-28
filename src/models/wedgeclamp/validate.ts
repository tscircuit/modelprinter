import type { z } from "zod"

export interface WedgeClampShape {
  length: number
  width: number
  height: number
  jawTravel: number
  wedgeAngle: number
  jawWidth: number
  jawHeight: number
  driveThreadDiameter: number
  mounts: number
  holeDiameter: number
  mountPitch: number
}

export function validateWedgeClampProps(
  p: WedgeClampShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.jawWidth >= p.length - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["jawWidth"],
      message:
        "Opposing sliding jaws leave insufficient central wedge pocket length",
    })
  }
  if (p.mountPitch + p.holeDiameter > p.length - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitch"],
      message: "Mounting holes break through clamp body length",
    })
  }
}
