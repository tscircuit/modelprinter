import type { z } from "zod"

export interface DuctCouplerShape {
  outerDiameter: number
  length: number
  wallThickness: number
  stopBeadDepth: number
  stopBeadWidth: number
  stopBeadZ: number
}

export function validateDuctCouplerProps(
  p: DuctCouplerShape,
  ctx: z.RefinementCtx,
): void {
  if (
    p.stopBeadZ - p.stopBeadWidth / 2 <= 5 ||
    p.stopBeadZ + p.stopBeadWidth / 2 >= p.length - 5
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["stopBeadZ"],
      message: "Center stop bead leaves insufficient duct insertion depth",
    })
  }
  if (p.wallThickness + p.stopBeadDepth >= p.outerDiameter / 4) {
    ctx.addIssue({
      code: "custom",
      path: ["stopBeadDepth"],
      message: "Wall and bead depth obstruct coupler airflow bore",
    })
  }
}
