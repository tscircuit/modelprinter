import type { z } from "zod"

export interface WeldTorchHolderShape {
  saddleSpan: number
  vGrooveAngle: number
  vGrooveDepth: number
  saddles: number
  saddleWidth: number
  baseSize: number
  baseThickness: number
  pivotPinDiameter: number
  tiltAngle: number
  mounts: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateWeldTorchHolderProps(
  p: WeldTorchHolderShape,
  ctx: z.RefinementCtx,
): void {
  if (p.saddleSpan <= p.saddleWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleSpan"],
      message: "Twin V-saddle center span must exceed individual saddle width",
    })
  }
  if (
    p.pitchX + p.holeDiameter > p.baseSize - 3 ||
    p.pitchY + p.holeDiameter > p.baseSize - 3
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Base mounting holes break through bracket footprint",
    })
  }
}
