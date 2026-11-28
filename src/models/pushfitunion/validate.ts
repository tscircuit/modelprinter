import type { z } from "zod"

export interface PushFitUnionShape {
  tubeOuterDiameter: number
  overallLength: number
  ends: ["collet", "collet"]
  colletStyle: "sleeved" | "flush" | "metal"
  releaseRingOuterDiameter: number
  bodyOuterDiameter: number
  throughBoreDiameter: number
}

export function validatePushFitUnionProps(
  p: PushFitUnionShape,
  ctx: z.RefinementCtx,
): void {
  if (p.bodyOuterDiameter <= p.releaseRingOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["bodyOuterDiameter"],
      message: "Union cartridge body must exceed release sleeve outer diameter",
    })
  }
  if (p.throughBoreDiameter >= p.tubeOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["throughBoreDiameter"],
      message: "Through-bore eliminates internal tube seating stop",
    })
  }
}
