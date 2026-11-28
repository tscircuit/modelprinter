import type { z } from "zod"

export interface HoseBarbReducerShape {
  primaryHoseInnerDiameter: number
  reducedHoseInnerDiameter: number
  overallLength: number
  ends: ["barb" | "beaded", "barb" | "beaded"]
  barbs: number
  barbPitch: number
  primaryBarbOuterDiameter: number
  reducedBarbOuterDiameter: number
  throughBoreDiameter: number
}

export function validateHoseBarbReducerProps(
  p: HoseBarbReducerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.reducedHoseInnerDiameter >= p.primaryHoseInnerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["reducedHoseInnerDiameter"],
      message: "Reduced hose ID must be smaller than primary hose ID",
    })
  }
  if (p.throughBoreDiameter >= p.reducedHoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore severs smaller hose barb core wall",
    })
  }
}
