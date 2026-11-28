import type { z } from "zod"

export interface UBoltShape {
  spec: "custom" | "din3570"
  rodThreadDiameter: number
  legCenterSpan: number
  overallHeight: number
  crownBendRadius: number
  threadedLegLength: number
  legEndSymmetry: "equal" | "unequal"
  crownProfile: "semicircle" | "square"
}

export function validateUBoltProps(p: UBoltShape, ctx: z.RefinementCtx): void {
  if (p.legCenterSpan <= p.rodThreadDiameter + 2) {
    ctx.addIssue({
      code: "custom",
      path: ["legCenterSpan"],
      message: "Parallel U-bolt legs collide across centerline",
    })
  }
  if (
    Math.abs(2 * p.crownBendRadius - p.legCenterSpan) > 1e-6 &&
    p.crownProfile === "semicircle"
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["crownBendRadius"],
      message:
        "Semicircular U-bolt crown bend radius must equal half of leg center span",
    })
  }
  if (p.threadedLegLength >= p.overallHeight - p.crownBendRadius) {
    ctx.addIssue({
      code: "custom",
      path: ["threadedLegLength"],
      message: "Threaded leg length encroaches into curved U-bolt crown",
    })
  }
}
