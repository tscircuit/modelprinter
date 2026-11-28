import type { z } from "zod"

export interface WireThimbleShape {
  length: number
  width: number
  sheetThickness: number
  grooveWidth: number
  grooveRadius: number
  noseRadius: number
  crownRadius: number
}

export function validateWireThimbleProps(
  p: WireThimbleShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.crownRadius >= p.width - p.sheetThickness) {
    ctx.addIssue({
      code: "custom",
      path: ["crownRadius"],
      message: "Crown inner radius exceeds thimble outer width",
    })
  }
  if (p.noseRadius >= p.crownRadius) {
    ctx.addIssue({
      code: "custom",
      path: ["noseRadius"],
      message: "Pointed nose radius must be smaller than crown radius",
    })
  }
}
