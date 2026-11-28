import type { z } from "zod"

export interface ZeroPointClampShape {
  outerDiameter: number
  height: number
  socketDiameter: number
  socketDepth: number
  flangeDiameter: number
  flangeThickness: number
  mounts: number
  holeDiameter: number
  boltCircleDiameter: number
  portThreadDiameter: number
  portZ: number
  ballPockets: number
  ballDiameter: number
  ballCircleDiameter: number
}

export function validateZeroPointClampProps(
  p: ZeroPointClampShape,
  ctx: z.RefinementCtx,
): void {
  if (p.flangeDiameter <= p.outerDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["flangeDiameter"],
      message: "Mounting flange diameter must exceed pot body outer diameter",
    })
  }
  if (p.boltCircleDiameter + p.holeDiameter > p.flangeDiameter - 2) {
    ctx.addIssue({
      code: "custom",
      path: ["boltCircleDiameter"],
      message: "Flange mounting holes break through outer flange rim",
    })
  }
  if (p.socketDepth >= p.height - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["socketDepth"],
      message: "Pull-stud socket breaks through clamping pot floor",
    })
  }
}
