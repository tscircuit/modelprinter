import type { z } from "zod"

export interface PalletSupportChannelShape {
  length: number
  width: number
  height: number
  thickness: number
  saddleWidth: number
  saddleDepth: number
  saddleLength: number
  holes: number
  holeDiameter: number
  endHoleOffset: number
}

export function validatePalletSupportChannelProps(
  p: PalletSupportChannelShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.saddleLength >= p.length - 50) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleLength"],
      message: "End beam saddles overlap across transverse support span",
    })
  }
  if (p.saddleDepth >= p.height) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleDepth"],
      message: "End saddle step depth exceeds channel web height",
    })
  }
}
