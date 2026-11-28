import type { z } from "zod"

export interface TapChuckShape {
  shankDiameter: number
  shankLength: number
  bodyDiameter: number
  overallLength: number
  axialFloat: number
  socketBore: number
  socketDepth: number
  driveKeyWidth: number
  driveKeyDepth: number
  collarDiameter: number
  collarHeight: number
}

export function validateTapChuckProps(
  p: TapChuckShape,
  ctx: z.RefinementCtx,
): void {
  if (p.socketBore + 2 * p.driveKeyDepth >= p.bodyDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["socketBore"],
      message: "Tap socket and drive keys breach chuck body wall",
    })
  }
  if (p.shankLength + p.socketDepth + p.axialFloat >= p.overallLength) {
    ctx.addIssue({
      code: "custom",
      path: ["overallLength"],
      message:
        "Shank, socket depth, and float travel exceed overall chuck length",
    })
  }
  if (p.collarDiameter <= p.bodyDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["collarDiameter"],
      message: "Clamping collar outer diameter must exceed chuck body diameter",
    })
  }
}
