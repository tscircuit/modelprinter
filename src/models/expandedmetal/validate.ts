import type { z } from "zod"

export interface ExpandedMetalShape {
  length: number
  width: number
  sheetThickness: number
  longDiagonal: number
  shortDiagonal: number
  strandWidth: number
  raisedOffset: number
}

export function validateExpandedMetalProps(
  p: ExpandedMetalShape,
  ctx: z.RefinementCtx,
): void {
  if (p.shortDiagonal >= p.longDiagonal) {
    ctx.addIssue({
      code: "custom",
      path: ["shortDiagonal"],
      message: "Short diamond diagonal must remain smaller than long diagonal",
    })
  }
  if (2 * p.strandWidth >= p.shortDiagonal - 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["strandWidth"],
      message: "Strand width closes off diamond mesh aperture",
    })
  }
}
