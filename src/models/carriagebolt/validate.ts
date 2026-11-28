import type { z } from "zod"

export interface CarriageBoltShape {
  spec: "custom" | "din603" | "iso8677"
  threadDiameter: number
  overallShankLength: number
  threadLength: number
  headStyle: "round" | "flat"
  headOuterDiameter: number
  headHeight: number
  neckProfile: "square" | "ribbed" | "finned"
  neckAcrossFlats: number
  neckLength: number
  tipStyle: "chamfer" | "flat" | "dog"
}

export function validateCarriageBoltProps(
  p: CarriageBoltShape,
  ctx: z.RefinementCtx,
): void {
  if (p.neckLength + p.threadLength > p.overallShankLength) {
    ctx.addIssue({
      code: "custom",
      path: ["threadLength"],
      message: "Square neck and threaded end exceed carriage bolt shank length",
    })
  }
  if (p.headOuterDiameter <= p.neckAcrossFlats * Math.SQRT2) {
    ctx.addIssue({
      code: "custom",
      path: ["headOuterDiameter"],
      message: "Domed carriage head must overhang square neck corners",
    })
  }
}
