import type { z } from "zod"

export interface BenchDogShape {
  stemDiameter: number
  stemLength: number
  headWidth: number
  headThickness: number
  headHeight: number
  flatDepth: number
}

export function validateBenchDogProps(
  p: BenchDogShape,
  ctx: z.RefinementCtx,
): void {
  if (p.headWidth <= p.stemDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["headWidth"],
      message: "Head width must overhang dog-hole stem diameter",
    })
  }
  if (p.flatDepth >= p.headThickness - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["flatDepth"],
      message: "Milled clamping face flat depth removes entire head thickness",
    })
  }
}
