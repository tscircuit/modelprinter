import type { z } from "zod"

export interface BevelGearShape {
  teeth: number
  module: number
  boreDiameter: number
  coneAngle: number
  faceWidth: number
  pressureAngle: number
  toothHand: "straight" | "left" | "right"
  mountStyle: "keyway" | "plain" | "setscrew"
  keywayWidth: number
}

export function validateBevelGearProps(
  p: BevelGearShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter + p.keywayWidth >= p.teeth * p.module - 2.5 * p.module) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Keyed shaft bore intersects bevel gear tooth root cone",
    })
  }
  if (p.keywayWidth >= p.boreDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["keywayWidth"],
      message: "Keyway slot width cannot exceed shaft bore diameter",
    })
  }
}
