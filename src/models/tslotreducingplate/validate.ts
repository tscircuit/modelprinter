import type { z } from "zod"

export interface TSlotReducingPlateShape {
  width: number
  height: number
  thickness: number
  stepDepth: number
  smallHolePitch: number
  largeHolePitch: number
  holeDiameter: number
}

export function validateTSlotReducingPlateProps(
  p: TSlotReducingPlateShape,
  ctx: z.RefinementCtx,
): void {
  if (p.stepDepth >= p.thickness - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["stepDepth"],
      message: "Adapter step depth leaves insufficient reduced web thickness",
    })
  }
  if (
    p.smallHolePitch >= p.largeHolePitch ||
    p.largeHolePitch + p.holeDiameter > p.width - 4
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["largeHolePitch"],
      message: "Small and large extrusion hole pitches invalid for plate width",
    })
  }
}
