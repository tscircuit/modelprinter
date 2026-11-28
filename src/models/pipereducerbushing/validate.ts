import type { z } from "zod"

export interface PipeReducerBushingShape {
  outerNominalPipeSize: number
  innerNominalPipeSize: number
  outerEndGender: "male" | "female"
  innerEndGender: "female" | "male"
  bodyProfile: "hex" | "round"
  hexAcrossFlats: number
  overallHeight: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validatePipeReducerBushingProps(
  p: PipeReducerBushingShape,
  ctx: z.RefinementCtx,
): void {
  if (p.innerNominalPipeSize >= p.outerNominalPipeSize) {
    ctx.addIssue({
      code: "custom",
      path: ["innerNominalPipeSize"],
      message: "Inner reduced pipe size must be smaller than outer pipe size",
    })
  }
  if (p.hexAcrossFlats <= p.outerNominalPipeSize + 2) {
    ctx.addIssue({
      code: "custom",
      path: ["hexAcrossFlats"],
      message: "Hex wrench flats must clear outer pipe thread diameter",
    })
  }
}
