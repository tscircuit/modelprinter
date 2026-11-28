import type { z } from "zod"

export interface HoseBarbUnionShape {
  hoseInnerDiameter: number
  overallLength: number
  ends: ["barb" | "beaded", "barb" | "beaded"]
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  throughBoreDiameter: number
  centerCollarOuterDiameter: number
}

export function validateHoseBarbUnionProps(
  p: HoseBarbUnionShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.hoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Fluid bore severs barbed hose tail wall",
    })
  }
  if (p.centerCollarOuterDiameter <= p.barbOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["centerCollarOuterDiameter"],
      message: "Center stop collar must exceed barb crest diameter",
    })
  }
}
