import type { z } from "zod"

export interface BoringBarHolderShape {
  length: number
  width: number
  height: number
  boreDiameter: number
  boreZ: number
  splitSlotWidth: number
  clampHoles: number
  clampThreadDiameter: number
  clampPitch: number
  mounts: number
  mountBoreDiameter: number
  mountPitch: number
}

export function validateBoringBarHolderProps(
  p: BoringBarHolderShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= Math.min(p.width, p.height) - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Boring-bar bore exceeds split-block cross-section",
    })
  }
  if (
    p.boreZ - p.boreDiameter / 2 <= 4 ||
    p.boreZ + p.boreDiameter / 2 >= p.height - 3
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boreZ"],
      message: "Boring-bar axis breaks through top or bottom block face",
    })
  }
  if (p.mountPitch + p.mountBoreDiameter > p.length - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitch"],
      message: "Base mounting holes break through block length",
    })
  }
}
