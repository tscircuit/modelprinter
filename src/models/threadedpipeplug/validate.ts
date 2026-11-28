import type { z } from "zod"

export interface ThreadedPipePlugShape {
  nominalPipeSize: number
  overallHeight: number
  endGender: "male"
  headProfile: "hexhead" | "squarehead" | "hexsocket"
  hexAcrossFlats: number
  headHeight: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateThreadedPipePlugProps(
  p: ThreadedPipePlugShape,
  ctx: z.RefinementCtx,
): void {
  if (p.headHeight >= p.overallHeight - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["headHeight"],
      message: "Wrench head height leaves insufficient male pipe thread length",
    })
  }
  if (p.hexAcrossFlats <= p.nominalPipeSize + 2) {
    ctx.addIssue({
      code: "custom",
      path: ["hexAcrossFlats"],
      message: "Hex head across-flats must exceed nominal pipe thread size",
    })
  }
}
