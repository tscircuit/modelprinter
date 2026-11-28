import type { z } from "zod"

export interface PullSolenoidShape {
  width: number
  height: number
  length: number
  plungerDiameter: number
  stroke: number
  holePitch: number
  threadDiameter: number
  eyeBoreDiameter: number
  sideHoles: number
}

export function validatePullSolenoidProps(
  p: PullSolenoidShape,
  ctx: z.RefinementCtx,
): void {
  if (p.plungerDiameter >= Math.min(p.width, p.height) - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["plungerDiameter"],
      message:
        "Plunger diameter leaves insufficient coil bobbin space inside frame",
    })
  }
  if (p.eyeBoreDiameter >= p.plungerDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["eyeBoreDiameter"],
      message: "Plunger attachment eye bore breaks through plunger wall",
    })
  }
  if (p.holePitch + p.threadDiameter > p.length - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Side mounting hole pitch exceeds solenoid frame length",
    })
  }
}
