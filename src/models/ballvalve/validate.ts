import type { z } from "zod"

export interface BallValveShape {
  nominalPipeSize: number
  bodyEndToEndLength: number
  handleLeverLength: number
  ends: ["female" | "male", "female" | "male"]
  bodyConstruction: "1piece" | "2piece" | "3piece"
  portRating: "full" | "reduced" | "standard"
  flowBoreDiameter: number
  bodyOuterDiameter: number
  handleWidth: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateBallValveProps(
  p: BallValveShape,
  ctx: z.RefinementCtx,
): void {
  if (p.flowBoreDiameter >= p.bodyOuterDiameter - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["flowBoreDiameter"],
      message:
        "Valve ball bore leaves insufficient pressure-retaining body wall",
    })
  }
}
