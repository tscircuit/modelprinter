import type { z } from "zod"

export interface CurtainTrackSpliceShape {
  insideWidth: number
  insideHeight: number
  length: number
  thickness: number
  bottomSlotWidth: number
  stopWidth: number
  stopPosition: number
  setscrews: number
  setscrewThreadDiameter: number
  screwPitch: number
}

export function validateCurtainTrackSpliceProps(
  p: CurtainTrackSpliceShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bottomSlotWidth >= p.insideWidth - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["bottomSlotWidth"],
      message: "Bottom trolley slot eliminates lower retaining lips",
    })
  }
  if (p.screwPitch >= p.length - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["screwPitch"],
      message: "Locking setscrew pitch breaks through splice ends",
    })
  }
}
