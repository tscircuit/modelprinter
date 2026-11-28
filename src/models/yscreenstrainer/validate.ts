import type { z } from "zod"

export interface YScreenStrainerShape {
  nominalPipeSize: number
  faceToFaceLength: number
  ends: ["female" | "flanged", "female" | "flanged"]
  pocketBranchAngle: number
  screenPocketOuterDiameter: number
  screenPocketLength: number
  cleanoutCapStyle: "hex" | "bolted" | "plugged"
  cleanoutHexAcrossFlats: number
  threadStandard: "asmeb1.20.1" | "iso7" | "bspp"
}

export function validateYScreenStrainerProps(
  p: YScreenStrainerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.screenPocketOuterDiameter <= p.nominalPipeSize + 4) {
    ctx.addIssue({
      code: "custom",
      path: ["screenPocketOuterDiameter"],
      message: "Strainer screen pocket diameter must exceed nominal pipe bore",
    })
  }
}
