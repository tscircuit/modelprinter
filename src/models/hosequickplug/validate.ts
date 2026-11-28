import type { z } from "zod"

export interface HoseQuickPlugShape {
  hoseInnerDiameter: number
  plugOuterDiameter: number
  overallLength: number
  latchProfile: "customballlock" | "iso7241" | "industrial"
  tailEndStyle: "barb" | "pushlock"
  lockingGrooveWidth: number
  lockingGrooveRootDiameter: number
  barbCrestOuterDiameter: number
}

export function validateHoseQuickPlugProps(
  p: HoseQuickPlugShape,
  ctx: z.RefinementCtx,
): void {
  if (p.lockingGrooveRootDiameter >= p.plugOuterDiameter - 0.5) {
    ctx.addIssue({
      code: "custom",
      path: ["lockingGrooveRootDiameter"],
      message: "Ball-detent groove root must undercut plug outer diameter",
    })
  }
  if (p.barbCrestOuterDiameter <= p.hoseInnerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["barbCrestOuterDiameter"],
      message: "Barb crest outer diameter must exceed nominal hose ID",
    })
  }
}
