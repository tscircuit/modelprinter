import type { z } from "zod"

export interface DuctRegisterShape {
  faceWidth: number
  faceHeight: number
  neckWidth: number
  neckHeight: number
  depth: number
  frameThickness: number
  blades: number
  bladeWidth: number
  bladeThickness: number
  bladePitch: number
  bladeAngle: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateDuctRegisterProps(
  p: DuctRegisterShape,
  ctx: z.RefinementCtx,
): void {
  if (p.neckWidth >= p.faceWidth - 8 || p.neckHeight >= p.faceHeight - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["neckWidth"],
      message: "Register neck box leaves insufficient front faceplate margin",
    })
  }
  if ((p.blades - 1) * p.bladePitch + p.bladeThickness > p.neckHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["blades"],
      message: "Horizontal louver blade array exceeds register neck height",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.faceWidth - 2 ||
    p.pitchY + p.holeDiameter > p.faceHeight - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Mounting screw holes break through faceplate border",
    })
  }
}
