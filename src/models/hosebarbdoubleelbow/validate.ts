import type { z } from "zod"

export interface HoseBarbDoubleElbowShape {
  hoseInnerDiameter: number
  bendCenterRadius: number
  ends: ["barb" | "beaded", "barb" | "beaded"]
  bendAngle: number
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  throughBoreDiameter: number
}

export function validateHoseBarbDoubleElbowProps(
  p: HoseBarbDoubleElbowShape,
  ctx: z.RefinementCtx,
): void {
  if (p.throughBoreDiameter >= p.hoseInnerDiameter - 0.6) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore severs barbed elbow stem wall",
    })
  }
  if (p.bendCenterRadius <= p.barbOuterDiameter / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["bendCenterRadius"],
      message: "Bend radius self-intersects barbed hose tail",
    })
  }
}
