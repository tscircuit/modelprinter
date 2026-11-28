import type { z } from "zod"

export interface HandrailWallBracketShape {
  railOuterDiameter: number
  saddleRadius: number
  saddleAngle: number
  saddleWidth: number
  wallReach: number
  armDiameter: number
  baseDiameter: number
  baseThickness: number
  holes: number
  holeDiameter: number
  boltCircleDiameter: number
  clockAngle: number
}

export function validateHandrailWallBracketProps(
  p: HandrailWallBracketShape,
  ctx: z.RefinementCtx,
): void {
  if (Math.abs(2 * p.saddleRadius - p.railOuterDiameter) > 4) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleRadius"],
      message: "Cradle saddle diameter must match handrail outer diameter",
    })
  }
  if (
    p.boltCircleDiameter + p.holeDiameter > p.baseDiameter - 4 ||
    p.boltCircleDiameter - p.holeDiameter < p.armDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Wall rosette bolt circle collides with stem or outer rim",
    })
  }
  if (p.wallReach <= p.baseThickness + p.railOuterDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["wallReach"],
      message: "Wall standoff reach collides handrail with wall mounting plate",
    })
  }
}
