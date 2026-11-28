import type { z } from "zod"

export interface FoldedFinHeatsinkShape {
  width: number
  length: number
  baseThickness: number
  height: number
  finThickness: number
  foldPitch: number
  folds: number
  holes: number
  holeDiameter: number
  holePitch: number
  finLength: number
}

export function validateFoldedFinHeatsinkProps(
  p: FoldedFinHeatsinkShape,
  ctx: z.RefinementCtx,
): void {
  if (p.baseThickness >= p.height - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["baseThickness"],
      message: "Spreader base thickness leaves no vertical fin height",
    })
  }
  if (p.finLength > p.length || p.holePitch + p.holeDiameter > p.length - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["finLength"],
      message:
        "Fin pack length or mounting hole pitch exceeds baseplate length",
    })
  }
  if (p.finThickness >= p.foldPitch / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["finThickness"],
      message: "Folded sheet thickness chokes accordion fin pitch",
    })
  }
}
