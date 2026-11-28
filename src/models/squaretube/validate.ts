import type { z } from "zod"

export interface SquareTubeShape {
  outerWidth: number
  wallThickness: number
  length: number
  outerCornerRadius: number
  innerCornerRadius: number
}

export function validateSquareTubeProps(
  p: SquareTubeShape,
  ctx: z.RefinementCtx,
): void {
  if (2 * p.wallThickness >= p.outerWidth - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["wallThickness"],
      message: "Wall thickness closes off hollow square tube bore",
    })
  }
  if (2 * p.outerCornerRadius >= p.outerWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["outerCornerRadius"],
      message: "Outer corner radius exceeds half of square tube width",
    })
  }
  if (p.innerCornerRadius > p.outerCornerRadius) {
    ctx.addIssue({
      code: "custom",
      path: ["innerCornerRadius"],
      message: "Inner corner radius cannot exceed outer corner radius",
    })
  }
}
