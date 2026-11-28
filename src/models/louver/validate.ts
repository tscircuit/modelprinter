import type { z } from "zod"

export interface LouverShape {
  faceWidth: number
  faceHeight: number
  neckWidth: number
  neckHeight: number
  depth: number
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

export function validateLouverProps(
  p: LouverShape,
  ctx: z.RefinementCtx,
): void {
  if (p.neckWidth >= p.faceWidth - 8 || p.neckHeight >= p.faceHeight - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["neckWidth"],
      message: "Louver neck opening leaves insufficient perimeter flange",
    })
  }
  if ((p.blades - 1) * p.bladePitch + p.bladeThickness > p.neckHeight) {
    ctx.addIssue({
      code: "custom",
      path: ["blades"],
      message: "Weather blade stack exceeds louver neck height",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.faceWidth - 2 ||
    p.pitchY + p.holeDiameter > p.faceHeight - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Bezel mounting holes break through outer frame",
    })
  }
}
