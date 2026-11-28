import type { z } from "zod"

export interface HoseQuickCouplerShape {
  hoseInnerDiameter: number
  sleeveOuterDiameter: number
  overallLength: number
  latchMechanism: "customballlock" | "iso7241" | "industrial"
  tailEndStyle: "barb" | "pushlock" | "ferrule"
  matingPlugOuterDiameter: number
  ballLockGrooveWidth: number
  barbCrestOuterDiameter: number
  releaseSleeveLength: number
}

export function validateHoseQuickCouplerProps(
  p: HoseQuickCouplerShape,
  ctx: z.RefinementCtx,
): void {
  if (p.matingPlugOuterDiameter >= p.sleeveOuterDiameter - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["matingPlugOuterDiameter"],
      message:
        "Plug receptacle bore leaves no wall for ball-lock sleeve mechanism",
    })
  }
  if (p.barbCrestOuterDiameter <= p.hoseInnerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["barbCrestOuterDiameter"],
      message:
        "Hose barb crest diameter must exceed nominal hose ID for retention",
    })
  }
  if (p.releaseSleeveLength >= p.overallLength - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["releaseSleeveLength"],
      message: "Release sleeve length leaves no room for barbed hose tailpiece",
    })
  }
}
