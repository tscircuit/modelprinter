import type { z } from "zod"

export interface ShoulderBoltShape {
  spec: "custom" | "iso7379"
  threadDiameter: number
  shoulderDiameter: number
  shoulderLength: number
  threadLength: number
  headOuterDiameter: number
  headHeight: number
  driveStyle: "hexsocket" | "torx" | "slotted"
  socketAcrossFlats: number
  socketDepth: number
}

export function validateShoulderBoltProps(
  p: ShoulderBoltShape,
  ctx: z.RefinementCtx,
): void {
  if (p.threadDiameter >= p.shoulderDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["threadDiameter"],
      message:
        "Reduced thread diameter must be smaller than precision shoulder diameter",
    })
  }
  if (p.headOuterDiameter <= p.shoulderDiameter + 1) {
    ctx.addIssue({
      code: "custom",
      path: ["headOuterDiameter"],
      message: "Head outer diameter must overhang precision shoulder",
    })
  }
  if (p.socketDepth >= p.headHeight - 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["socketDepth"],
      message: "Hex socket broaching depth breaks through under-head plane",
    })
  }
}
