import type { z } from "zod"

export interface ClampBridgeShape {
  span: number
  width: number
  height: number
  webThickness: number
  footLength: number
  footHeight: number
  boreDiameter: number
  borePosition: number
}

export function validateClampBridgeProps(
  p: ClampBridgeShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.footLength >= p.span - 10) {
    ctx.addIssue({
      code: "custom",
      path: ["footLength"],
      message: "Seating feet overlap and close underside arch span",
    })
  }
  if (p.boreDiameter >= p.width - 4 || p.borePosition <= p.footLength) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Tie-bolt bore exceeds strap width or intersects end foot",
    })
  }
}
