import type { z } from "zod"

export interface HoseBarbTeeShape {
  hoseInnerDiameter: number
  runEndToEndSpan: number
  ends: ["barb" | "beaded", "barb" | "beaded", "barb" | "beaded"]
  branchAngle: number
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  throughBoreDiameter: number
}

export function validateHoseBarbTeeProps(
  p: HoseBarbTeeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.hoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore severs barbed tee stem wall",
    })
  }
  if (2 * p.barbs * p.barbPitch >= p.runEndToEndSpan - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["barbPitch"],
      message: "Opposed barb arrays collide at tee branch junction",
    })
  }
}
