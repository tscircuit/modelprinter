import type { z } from "zod"

export interface FixtureLocatingKeyShape {
  length: number
  width: number
  height: number
  stepHeight: number
  stepWidth: number
  holes: number
  holeDiameter: number
  holePitch: number
  counterboreDiameter: number
  counterboreDepth: number
}

export function validateFixtureLocatingKeyProps(
  p: FixtureLocatingKeyShape,
  ctx: z.RefinementCtx,
): void {
  if (p.stepWidth >= p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["stepWidth"],
      message: "Reduced step tenon width must be narrower than main key width",
    })
  }
  if (
    p.counterboreDiameter <= p.holeDiameter ||
    p.holePitch + p.counterboreDiameter > p.length - 2
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["counterboreDiameter"],
      message: "Counterbores overlap screw hole or break through key ends",
    })
  }
}
