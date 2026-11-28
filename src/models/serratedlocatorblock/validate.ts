import type { z } from "zod"

export interface SerratedLocatorBlockShape {
  length: number
  width: number
  height: number
  rackPitch: number
  rackDepth: number
  rackAngle: number
  slotWidth: number
  slotLength: number
  stepHeight: number
  stepDepth: number
}

export function validateSerratedLocatorBlockProps(
  p: SerratedLocatorBlockShape,
  ctx: z.RefinementCtx,
): void {
  if (p.slotLength >= p.length - 6 || p.slotWidth >= p.width - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["slotLength"],
      message: "Clamping slot breaks through locator block walls",
    })
  }
  if (p.stepHeight + p.rackDepth >= p.height - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["stepHeight"],
      message:
        "Top stop step and underside rack collide through block thickness",
    })
  }
}
