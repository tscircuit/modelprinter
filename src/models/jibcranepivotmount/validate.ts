import type { z } from "zod"

export interface JibCranePivotMountShape {
  plateWidth: number
  plateHeight: number
  pivotReach: number
  wallThickness: number
  pivotBores: number
  pivotBoreDiameter: number
  pivotBorePitch: number
  mounts: number
  mountHoleDiameter: number
  mountPitchX: number
  mountPitchZ: number
}

export function validateJibCranePivotMountProps(
  p: JibCranePivotMountShape,
  ctx: z.RefinementCtx,
): void {
  if (p.pivotBorePitch + p.pivotBoreDiameter >= p.plateHeight - 8) {
    ctx.addIssue({
      code: "custom",
      path: ["pivotBorePitch"],
      message: "Pivot lug spacing and bore exceed column bracket height",
    })
  }
  if (p.mountPitchX + p.mountHoleDiameter >= p.plateWidth - 4) {
    ctx.addIssue({
      code: "custom",
      path: ["mountPitchX"],
      message: "Horizontal anchor bolt pitch breaks through backplate side",
    })
  }
  if (p.pivotBoreDiameter / 2 + p.wallThickness >= p.pivotReach) {
    ctx.addIssue({
      code: "custom",
      path: ["pivotReach"],
      message:
        "Pivot reach leaves no clearance between column backplate and kingpin bore",
    })
  }
}
