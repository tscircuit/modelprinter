import type { z } from "zod"

export interface HoseBarbWyeShape {
  hoseInnerDiameter: number
  includedBranchAngle: number
  overallAxialSpan: number
  ends: ["barb" | "beaded", "barb" | "beaded", "barb" | "beaded"]
  wyeTopology: "symmetryy" | "truewye" | "lateral"
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  throughBoreDiameter: number
}

export function validateHoseBarbWyeProps(
  p: HoseBarbWyeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.hoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore severs wye hose barb stem wall",
    })
  }
}
