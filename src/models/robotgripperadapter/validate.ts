import type { z } from "zod"

export interface RobotGripperAdapterShape {
  width: number
  height: number
  baseDiameter: number
  baseThickness: number
  basePilotDiameter: number
  pilotHeight: number
  baseBoltCircleDiameter: number
  baseHoles: number
  baseHoleDiameter: number
  forkGap: number
  earThickness: number
  earHoles: number
  earBoreDiameter: number
  earHolePitch: number
}

export function validateRobotGripperAdapterProps(
  p: RobotGripperAdapterShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.baseBoltCircleDiameter - p.baseHoleDiameter < p.basePilotDiameter ||
    p.baseBoltCircleDiameter + p.baseHoleDiameter > p.baseDiameter - 3
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["baseBoltCircleDiameter"],
      message:
        "Wrist flange bolt circle collides with male pilot or outer flange rim",
    })
  }
  if (p.forkGap + 2 * p.earThickness > p.width) {
    ctx.addIssue({
      code: "custom",
      path: ["forkGap"],
      message: "Forked gripper ears exceed adapter width",
    })
  }
}
