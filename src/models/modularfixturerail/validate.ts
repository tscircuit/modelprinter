import type { z } from "zod"

export interface ModularFixtureRailShape {
  length: number
  width: number
  height: number
  toothPitch: number
  toothDepth: number
  toothAngle: number
  holes: number
  holeDiameter: number
  holePitch: number
  endMargin: number
}

export function validateModularFixtureRailProps(
  p: ModularFixtureRailShape,
  ctx: z.RefinementCtx,
): void {
  if (p.toothDepth >= p.height - 5) {
    ctx.addIssue({
      code: "custom",
      path: ["toothDepth"],
      message: "Locating tooth depth leaves insufficient rail root thickness",
    })
  }
  if ((p.holes - 1) * p.holePitch + 2 * p.endMargin > p.length + 1e-6) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Mounting hole span plus end margins exceeds rail length",
    })
  }
}
