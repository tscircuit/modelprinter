import type { z } from "zod"

export interface RectDuctElbowShape {
  width: number
  height: number
  centerRadius: number
  bendAngle: number
  wallThickness: number
  flangeWidth: number
  holes: number
  holeDiameter: number
  pitchX: number
  pitchY: number
}

export function validateRectDuctElbowProps(
  p: RectDuctElbowShape,
  ctx: z.RefinementCtx,
): void {
  if (p.centerRadius <= p.width / 2 + 5) {
    ctx.addIssue({
      code: "custom",
      path: ["centerRadius"],
      message: "Centerline sweep radius self-intersects inner duct cheek",
    })
  }
  if (
    p.pitchX > p.width + 2 * p.flangeWidth - p.holeDiameter ||
    p.pitchY > p.height + 2 * p.flangeWidth - p.holeDiameter
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["pitchX"],
      message: "Flange bolt pitch exceeds outer companion flange frame",
    })
  }
}
