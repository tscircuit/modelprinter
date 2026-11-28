import type { z } from "zod"

export interface PcbConnectorBraceShape {
  width: number
  depth: number
  height: number
  wallThickness: number
  saddleDiameter: number
  holes: number
  mountHoleDiameter: number
  holePitch: number
}

export function validatePcbConnectorBraceProps(
  p: PcbConnectorBraceShape,
  ctx: z.RefinementCtx,
): void {
  if (p.holePitch + p.mountHoleDiameter >= p.width - 1) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Base mounting hole pitch breaks through bracket side edge",
    })
  }
  if (p.saddleDiameter >= p.width - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["saddleDiameter"],
      message: "Semicircular connector saddle exceeds bracket width",
    })
  }
}
