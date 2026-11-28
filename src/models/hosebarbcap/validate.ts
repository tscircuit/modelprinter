import type { z } from "zod"

export interface HoseBarbCapShape {
  hoseInnerDiameter: number
  overallLength: number
  endStyle: "barb" | "beaded"
  barbs: number
  barbPitch: number
  barbOuterDiameter: number
  headOuterDiameter: number
  coreProfile: "solid" | "hollow"
}

export function validateHoseBarbCapProps(
  p: HoseBarbCapShape,
  ctx: z.RefinementCtx,
): void {
  if (p.headOuterDiameter <= p.barbOuterDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["headOuterDiameter"],
      message: "Stopper shoulder head must exceed barb crest diameter",
    })
  }
  if (p.barbs * p.barbPitch >= p.overallLength - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["barbPitch"],
      message: "Barb array span exceeds overall hose plug length",
    })
  }
}
