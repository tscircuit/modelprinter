import type { z } from "zod"

export interface ThreadedPipeCapShape {
  nominalPipeSize: number
  overallHeight: number
  endGender: "female"
  bodyProfile: "hex" | "round" | "octagon"
  hexAcrossFlats: number
  closedEndThickness: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateThreadedPipeCapProps(
  p: ThreadedPipeCapShape,
  ctx: z.RefinementCtx,
): void {
  if (p.closedEndThickness >= p.overallHeight - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["closedEndThickness"],
      message:
        "Closed crown wall eliminates internal female thread engagement depth",
    })
  }
  if (p.hexAcrossFlats <= p.nominalPipeSize + 3) {
    ctx.addIssue({
      code: "custom",
      path: ["hexAcrossFlats"],
      message:
        "Hex across-flats width leaves insufficient socket wall thickness",
    })
  }
}
