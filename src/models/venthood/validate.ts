import type { z } from "zod"

export interface VentHoodShape {
  faceWidth: number
  faceHeight: number
  hoodDepth: number
  wallThickness: number
  neckOuterDiameter: number
  neckLength: number
  roofAngle: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateVentHoodProps(
  p: VentHoodShape,
  ctx: z.RefinementCtx,
): void {
  if (p.neckOuterDiameter >= Math.min(p.faceWidth, p.faceHeight) - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["neckOuterDiameter"],
      message: "Rear round duct spigot breaks into wall mounting flange",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.faceWidth - 2 ||
    p.pitchY + p.holeDiameter > p.faceHeight - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Wall mounting holes break through faceplate edge",
    })
  }
}
