import type { z } from "zod"

export interface HoseBarbElbowShape {
  hoseInnerDiameter: number
  nominalPipeSize: number
  bendCenterRadius: number
  ends: ["barb" | "male" | "female", "barb" | "male" | "female"]
  bendAngle: number
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  hexAcrossFlats: number
  throughBoreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateHoseBarbElbowProps(
  p: HoseBarbElbowShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.hoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Fluid passage bore severs hose barb stem wall",
    })
  }
  if (p.bendCenterRadius <= p.barbOuterDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["bendCenterRadius"],
      message: "Elbow centerline bend radius self-intersects barb body",
    })
  }
}
