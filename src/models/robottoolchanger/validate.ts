import type { z } from "zod"

export interface RobotToolChangerShape {
  outerDiameter: number
  height: number
  pilotDiameter: number
  pilotLength: number
  baseHoles: number
  holeDiameter: number
  boltCircleDiameter: number
  ballPockets: number
  ballDiameter: number
  ballCircleDiameter: number
  socketDepth: number
  lockStroke: number
  ballClockAngle: number
  mountClockAngle: number
}

export function validateRobotToolChangerProps(
  p: RobotToolChangerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boltCircleDiameter + p.holeDiameter > p.outerDiameter - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Wrist mounting bolt circle breaks through changer housing OD",
    })
  }
  if (
    p.ballCircleDiameter <= p.pilotDiameter ||
    p.ballCircleDiameter + p.ballDiameter >= p.outerDiameter - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["ballCircleDiameter"],
      message: "Locking ball circle conflicts with pilot boss or outer shell",
    })
  }
}
