import type { z } from "zod"

export interface PressureGaugeShape {
  dialOuterDiameter: number
  stemPipeSize: number
  caseDepth: number
  mountLocation: "bottomstem" | "backstem" | "panel"
  caseShape: "round" | "square"
  bezelOuterDiameter: number
  stemGender: "male" | "female"
  dialFaceStyle: "plain" | "graduated" | "liquidfilled"
  stemLength: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validatePressureGaugeProps(
  p: PressureGaugeShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bezelOuterDiameter < p.dialOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["bezelOuterDiameter"],
      message:
        "Gauge bezel outer diameter cannot be smaller than dial case diameter",
    })
  }
  if (p.stemPipeSize >= p.caseDepth - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["stemPipeSize"],
      message: "Process connection stem diameter exceeds gauge case depth",
    })
  }
}
