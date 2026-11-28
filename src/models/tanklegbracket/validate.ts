import type { z } from "zod"

export interface TankLegBracketShape {
  tankOuterDiameter: number
  padWidth: number
  padHeight: number
  padThickness: number
  socketEntryWidth: number
  socketBottomWidth: number
  socketDepth: number
  socketWall: number
  crossBoltDiameter: number
  crossBoltElevation: number
}

export function validateTankLegBracketProps(
  p: TankLegBracketShape,
  ctx: z.RefinementCtx,
): void {
  if (p.socketBottomWidth > p.socketEntryWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["socketBottomWidth"],
      message: "Socket top stop width cannot exceed lower leg entry mouth",
    })
  }
  if (p.socketEntryWidth + 2 * p.socketWall >= p.padWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["socketEntryWidth"],
      message: "Outer leg socket width overhangs vessel saddle pad width",
    })
  }
  if (p.crossBoltElevation + p.crossBoltDiameter / 2 >= p.socketDepth) {
    ctx.addIssue({
      code: "custom",
      path: ["crossBoltElevation"],
      message: "Transverse locking bolt elevation exceeds leg socket depth",
    })
  }
}
