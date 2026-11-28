import type { z } from "zod"

export interface KeySwitchShape {
  panelCutoutDiameter: number
  bezelOuterDiameter: number
  overallLength: number
  positions: number
  turnAngle: number
  straightKeySlot: boolean
  threadNutMount: boolean
  rearContacts: boolean
}

export function validateKeySwitchProps(
  p: KeySwitchShape,
  ctx: z.RefinementCtx,
): void {
  if (p.panelCutoutDiameter >= p.bezelOuterDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["panelCutoutDiameter"],
      message:
        "Panel cutout diameter leaves insufficient front bezel retention lip",
    })
  }
  if ((p.positions - 1) * p.turnAngle > 270) {
    ctx.addIssue({
      code: "custom",
      path: ["turnAngle"],
      message: "Cumulative key rotation exceeds lock cylinder travel",
    })
  }
}
