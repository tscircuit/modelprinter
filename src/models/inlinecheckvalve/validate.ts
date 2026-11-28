import type { z } from "zod"

export interface InlineCheckValveShape {
  nominalPipeSize: number
  overallLength: number
  ends: ["female" | "male", "female" | "male"]
  internalMechanism: "axialspringpoppet" | "ballcheck" | "duckbill"
  bodyOuterDiameter: number
  seatBoreDiameter: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateInlineCheckValveProps(
  p: InlineCheckValveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.seatBoreDiameter >= p.bodyOuterDiameter - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["seatBoreDiameter"],
      message: "Poppet seat bore leaves insufficient check-valve housing wall",
    })
  }
}
