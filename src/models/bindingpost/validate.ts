import type { z } from "zod"

export interface BindingPostShape {
  capOuterDiameter: number
  abovePanelHeight: number
  shaftDiameter: number
  crossWireHole: number
  panelStudDiameter: number
  insulatorDiameter: number
  panelMount: boolean
  knurledCap: boolean
}

export function validateBindingPostProps(
  p: BindingPostShape,
  ctx: z.RefinementCtx,
): void {
  if (p.crossWireHole >= p.shaftDiameter - 0.8) {
    ctx.addIssue({
      code: "custom",
      path: ["crossWireHole"],
      message: "Transverse wire hole severs central clamping shaft",
    })
  }
  if (p.shaftDiameter >= p.insulatorDiameter - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["shaftDiameter"],
      message: "Conductive shaft diameter exceeds panel insulator collar",
    })
  }
}
