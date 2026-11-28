import type { z } from "zod"

export interface StemGlideShape {
  padOuterDiameter: number
  padHeight: number
  stemOuterDiameter: number
  stemLength: number
  barbs: number
  barbOuterDiameter: number
}

export function validateStemGlideProps(
  p: StemGlideShape,
  ctx: z.RefinementCtx,
): void {
  if (p.barbOuterDiameter <= p.stemOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["barbOuterDiameter"],
      message: "Annular retention barb OD must exceed smooth stem shank OD",
    })
  }
  if (p.barbOuterDiameter >= p.padOuterDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["barbOuterDiameter"],
      message: "Stem barb diameter exceeds support pad diameter",
    })
  }
}
