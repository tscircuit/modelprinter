import type { z } from "zod"

export interface BananaJackShape {
  boreDiameter: number
  headOuterDiameter: number
  overallLength: number
  mountThreadDiameter: number
  threadPitch: number
  panelMount: boolean
  solderLug: boolean
  axialEntry: boolean
}

export function validateBananaJackProps(
  p: BananaJackShape,
  ctx: z.RefinementCtx,
): void {
  if (p.boreDiameter >= p.mountThreadDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["boreDiameter"],
      message: "Plug bore leaves insufficient threaded barrel wall",
    })
  }
  if (p.boreDiameter >= p.headOuterDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["headOuterDiameter"],
      message: "Bezel head outer diameter must exceed axial plug bore",
    })
  }
  if (p.threadPitch >= p.overallLength / 4) {
    ctx.addIssue({
      code: "custom",
      path: ["threadPitch"],
      message: "Thread pitch exceeds mounting barrel engagement length",
    })
  }
}
