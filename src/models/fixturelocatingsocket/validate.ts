import type { z } from "zod"

export interface FixtureLocatingSocketShape {
  baseWidth: number
  baseLength: number
  height: number
  entryDiameter: number
  socketDepth: number
  includedAngle: number
  holes: number
  holeDiameter: number
  holePitch: number
}

export function validateFixtureLocatingSocketProps(
  p: FixtureLocatingSocketShape,
  ctx: z.RefinementCtx,
): void {
  if (p.socketDepth >= p.height - 3) {
    ctx.addIssue({
      code: "custom",
      path: ["socketDepth"],
      message: "Conical locating socket breaks through receiver floor",
    })
  }
  if (p.entryDiameter >= Math.min(p.baseWidth, p.baseLength) - 6) {
    ctx.addIssue({
      code: "custom",
      path: ["entryDiameter"],
      message: "Conical entry rim exceeds receiver block footprint",
    })
  }
  if (p.holePitch + p.holeDiameter > Math.max(p.baseWidth, p.baseLength) - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["holePitch"],
      message: "Mounting bolt holes break through receiver block edge",
    })
  }
}
